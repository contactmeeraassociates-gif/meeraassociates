using System.Security.Claims;
using MeeraAssociates.API.Data;
using MeeraAssociates.API.DTOs;
using MeeraAssociates.API.Hubs;
using MeeraAssociates.API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;

namespace MeeraAssociates.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ClientsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IHubContext<UpdatesHub> _hubContext;

        public ClientsController(ApplicationDbContext context, IHubContext<UpdatesHub> hubContext)
        {
            _context = context;
            _hubContext = hubContext;
        }

        private string GetCurrentRole() => User.FindFirstValue(ClaimTypes.Role) ?? "";
        private string GetCurrentDealerId() => User.FindFirstValue("DealerId") ?? "";
        private string GetCurrentUserName() => User.FindFirstValue(ClaimTypes.Name) ?? "User";

        [HttpGet]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetAllClients()
        {
            var clients = await _context.Clients
                .Include(c => c.Updates)
                .OrderByDescending(c => c.CreatedAt)
                .Select(c => MapToDto(c))
                .ToListAsync();

            return Ok(clients);
        }

        [HttpGet("my")]
        [Authorize(Roles = "Dealer")]
        public async Task<IActionResult> GetMyAssignedClients()
        {
            var dealerId = GetCurrentDealerId();
            if (string.IsNullOrEmpty(dealerId))
            {
                return StatusCode(403, new { message = "No valid Dealer ID associated with authenticated session." });
            }

            var clients = await _context.Clients
                .Include(c => c.Updates)
                .Where(c => c.AssignedDealerId == dealerId)
                .OrderByDescending(c => c.CreatedAt)
                .Select(c => MapToDto(c))
                .ToListAsync();

            return Ok(clients);
        }

        [HttpGet("{clientId}")]
        public async Task<IActionResult> GetClientById(string clientId)
        {
            var client = await _context.Clients
                .Include(c => c.Updates)
                .FirstOrDefaultAsync(c => c.ClientId == clientId);

            if (client == null) return NotFound(new { message = "Client record not found." });

            var role = GetCurrentRole();
            if (role == "Dealer" && client.AssignedDealerId != GetCurrentDealerId())
            {
                return StatusCode(403, new { message = "Forbidden. You are not authorized to view this client." });
            }

            return Ok(MapToDto(client));
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> CreateClient([FromBody] CreateClientRequest request)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var count = await _context.Clients.CountAsync();
            var newClientId = $"CL{(1001 + count)}";
            var now = DateTime.UtcNow;

            // Recalculate Total on backend: SharePrice * Quantity
            var calculatedTotal = request.SharePrice * request.Quantity;

            string? assignedDealerName = null;
            if (!string.IsNullOrEmpty(request.AssignedDealerId))
            {
                var dealer = await _context.Dealers.FirstOrDefaultAsync(d => d.DealerId == request.AssignedDealerId && d.Status == "Active");
                if (dealer != null) assignedDealerName = dealer.DealerName;
            }

            var client = new Client
            {
                ClientId = newClientId,
                Date = string.IsNullOrEmpty(request.Date) ? now.ToString("yyyy-MM-dd") : request.Date,
                ClientName = request.ClientName.Trim(),
                Email = request.Email?.Trim() ?? "N/A",
                Mobile = request.Mobile?.Trim() ?? "",
                ScriptName = request.ScriptName.Trim(),
                SharePrice = request.SharePrice,
                Quantity = request.Quantity,
                Total = calculatedTotal, // Backend integrity calculation
                AssignedDealerId = request.AssignedDealerId,
                AssignedDealerName = assignedDealerName,
                Status = string.IsNullOrEmpty(request.Status) ? "Pending" : request.Status,
                LatestUpdate = string.IsNullOrEmpty(request.LatestUpdate) ? "New Client Case" : request.LatestUpdate,
                CreatedAt = now,
                CreatedBy = GetCurrentUserName(),
                UpdatedAt = now,
                UpdatedBy = GetCurrentUserName(),
                UpdatedByRole = "admin"
            };

            _context.Clients.Add(client);

            // History Log
            _context.ClientUpdateHistories.Add(new ClientUpdateHistory
            {
                ClientId = newClientId,
                Action = "Case Created",
                OldStatus = "None",
                NewStatus = client.Status,
                Message = client.LatestUpdate,
                Notes = $"Registered for {client.ScriptName}",
                Timestamp = now,
                UpdatedBy = GetCurrentUserName(),
                UpdatedByRole = "admin"
            });

            // Notification
            var notif = new Notification
            {
                NotificationId = "NOTIF_" + now.Ticks,
                RecipientRole = "all",
                Title = "New Client Case Registered",
                Message = $"Client {client.ClientName} ({newClientId}) registered for {client.ScriptName}.",
                RelatedClientId = newClientId,
                IsRead = false,
                CreatedAt = now
            };
            _context.Notifications.Add(notif);

            await _context.SaveChangesAsync();

            // Real-time broadcast
            var dto = MapToDto(client);
            await _hubContext.Clients.All.SendAsync("ClientUpdated", dto);
            await _hubContext.Clients.All.SendAsync("NotificationCreated", notif);

            return CreatedAtAction(nameof(GetClientById), new { clientId = newClientId }, dto);
        }

        [HttpPut("{clientId}")]
        public async Task<IActionResult> EditClientDetails(string clientId, [FromBody] EditClientRequest request)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var client = await _context.Clients
                .Include(c => c.Updates)
                .FirstOrDefaultAsync(c => c.ClientId == clientId);

            if (client == null) return NotFound(new { message = "Client record not found." });

            var role = GetCurrentRole();
            var dealerId = GetCurrentDealerId();

            // Dealer authorization check
            if (role == "Dealer" && client.AssignedDealerId != dealerId)
            {
                return StatusCode(403, new { message = "Forbidden. You can only edit clients assigned to your account." });
            }

            var now = DateTime.UtcNow;
            var oldPrice = client.SharePrice;
            var oldQty = client.Quantity;

            client.ClientName = request.ClientName.Trim();
            client.Email = request.Email?.Trim() ?? client.Email;
            client.Mobile = request.Mobile?.Trim() ?? client.Mobile;
            client.Date = string.IsNullOrEmpty(request.Date) ? client.Date : request.Date;
            client.ScriptName = request.ScriptName.Trim();
            client.SharePrice = request.SharePrice;
            client.Quantity = request.Quantity;

            // Recalculate Total on backend: SharePrice * Quantity
            client.Total = request.SharePrice * request.Quantity;

            // Admin can assign dealer
            if (role == "Admin" && request.AssignedDealerId != client.AssignedDealerId)
            {
                if (string.IsNullOrEmpty(request.AssignedDealerId))
                {
                    client.AssignedDealerId = null;
                    client.AssignedDealerName = null;
                }
                else
                {
                    var dealer = await _context.Dealers.FirstOrDefaultAsync(d => d.DealerId == request.AssignedDealerId && d.Status == "Active");
                    if (dealer != null)
                    {
                        client.AssignedDealerId = dealer.DealerId;
                        client.AssignedDealerName = dealer.DealerName;
                    }
                }
            }

            client.LatestUpdate = $"Client details updated by {GetCurrentUserName()}";
            client.UpdatedAt = now;
            client.UpdatedBy = GetCurrentUserName();
            client.UpdatedByRole = role.ToLower();

            _context.ClientUpdateHistories.Add(new ClientUpdateHistory
            {
                ClientId = clientId,
                Action = "Client Details Updated",
                OldStatus = client.Status,
                NewStatus = client.Status,
                Message = client.LatestUpdate,
                Notes = $"Price: {oldPrice} → {client.SharePrice}, Qty: {oldQty} → {client.Quantity}",
                Timestamp = now,
                UpdatedBy = GetCurrentUserName(),
                UpdatedByRole = role.ToLower()
            });

            await _context.SaveChangesAsync();

            var dto = MapToDto(client);
            await _hubContext.Clients.All.SendAsync("ClientUpdated", dto);

            return Ok(dto);
        }

        [HttpPut("{clientId}/status")]
        public async Task<IActionResult> ChangeStatus(string clientId, [FromBody] UpdateStatusRequest request)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var client = await _context.Clients
                .Include(c => c.Updates)
                .FirstOrDefaultAsync(c => c.ClientId == clientId);

            if (client == null) return NotFound(new { message = "Client record not found." });

            var role = GetCurrentRole();
            var dealerId = GetCurrentDealerId();

            if (role == "Dealer" && client.AssignedDealerId != dealerId)
            {
                return StatusCode(403, new { message = "Forbidden. You can only update status for clients assigned to your account." });
            }

            var now = DateTime.UtcNow;
            var oldStatus = client.Status;
            client.Status = request.Status;
            client.LatestUpdate = string.IsNullOrEmpty(request.LatestUpdate) ? $"Status changed to {request.Status}" : request.LatestUpdate;
            client.UpdatedAt = now;
            client.UpdatedBy = GetCurrentUserName();
            client.UpdatedByRole = role.ToLower();

            _context.ClientUpdateHistories.Add(new ClientUpdateHistory
            {
                ClientId = clientId,
                Action = "Status Updated",
                OldStatus = oldStatus,
                NewStatus = request.Status,
                Message = client.LatestUpdate,
                Notes = $"Updated by {GetCurrentUserName()} ({role})",
                Timestamp = now,
                UpdatedBy = GetCurrentUserName(),
                UpdatedByRole = role.ToLower()
            });

            var notif = new Notification
            {
                NotificationId = "NOTIF_" + now.Ticks,
                RecipientRole = "all",
                Title = $"Status Changed for {clientId}",
                Message = $"Client {client.ClientName} status set to {request.Status}.",
                RelatedClientId = clientId,
                IsRead = false,
                CreatedAt = now
            };
            _context.Notifications.Add(notif);

            await _context.SaveChangesAsync();

            var dto = MapToDto(client);
            await _hubContext.Clients.All.SendAsync("ClientUpdated", dto);
            await _hubContext.Clients.All.SendAsync("NotificationCreated", notif);

            return Ok(dto);
        }

        [HttpPut("{clientId}/assign-dealer")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> AssignDealer(string clientId, [FromBody] AssignDealerRequest request)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var client = await _context.Clients
                .Include(c => c.Updates)
                .FirstOrDefaultAsync(c => c.ClientId == clientId);

            if (client == null) return NotFound(new { message = "Client record not found." });

            var dealer = await _context.Dealers.FirstOrDefaultAsync(d => d.DealerId == request.DealerId && d.Status == "Active");
            if (dealer == null)
            {
                return BadRequest(new { message = "Dealer not found or account is inactive." });
            }

            var now = DateTime.UtcNow;
            client.AssignedDealerId = dealer.DealerId;
            client.AssignedDealerName = dealer.DealerName;
            client.LatestUpdate = $"Assigned to {dealer.DealerName}";
            client.UpdatedAt = now;
            client.UpdatedBy = GetCurrentUserName();
            client.UpdatedByRole = "admin";

            _context.ClientUpdateHistories.Add(new ClientUpdateHistory
            {
                ClientId = clientId,
                Action = "Assigned",
                OldStatus = client.Status,
                NewStatus = client.Status,
                Message = $"Assigned to {dealer.DealerName}",
                Notes = "Dealer assignment by Admin",
                Timestamp = now,
                UpdatedBy = GetCurrentUserName(),
                UpdatedByRole = "admin"
            });

            // Notification for Dealer and Admin
            var notif = new Notification
            {
                NotificationId = "NOTIF_" + now.Ticks,
                RecipientDealerId = dealer.DealerId,
                RecipientRole = "dealer",
                Title = "New Client Case Assigned",
                Message = $"Case {clientId} ({client.ClientName}) assigned to you.",
                RelatedClientId = clientId,
                IsRead = false,
                CreatedAt = now
            };
            _context.Notifications.Add(notif);

            await _context.SaveChangesAsync();

            var dto = MapToDto(client);
            await _hubContext.Clients.All.SendAsync("ClientUpdated", dto);
            await _hubContext.Clients.All.SendAsync("NotificationCreated", notif);

            return Ok(dto);
        }

        [HttpGet("{clientId}/history")]
        public async Task<IActionResult> GetClientHistory(string clientId)
        {
            var history = await _context.ClientUpdateHistories
                .Where(h => h.ClientId == clientId)
                .OrderByDescending(h => h.Timestamp)
                .Select(h => new ClientHistoryDto
                {
                    Id = h.Id,
                    ClientId = h.ClientId,
                    Action = h.Action,
                    OldStatus = h.OldStatus,
                    NewStatus = h.NewStatus,
                    Message = h.Message,
                    Notes = h.Notes,
                    FieldName = h.FieldName,
                    OldValue = h.OldValue,
                    NewValue = h.NewValue,
                    Timestamp = h.Timestamp,
                    UpdatedBy = h.UpdatedBy,
                    UpdatedByRole = h.UpdatedByRole
                })
                .ToListAsync();

            return Ok(history);
        }

        private static ClientDto MapToDto(Client c)
        {
            return new ClientDto
            {
                ClientId = c.ClientId,
                Date = c.Date,
                ClientName = c.ClientName,
                Email = c.Email,
                Mobile = c.Mobile,
                ScriptName = c.ScriptName,
                SharePrice = c.SharePrice,
                Quantity = c.Quantity,
                Total = c.Total,
                AssignedDealerId = c.AssignedDealerId,
                AssignedDealerName = c.AssignedDealerName,
                Status = c.Status,
                LatestUpdate = c.LatestUpdate,
                CreatedAt = c.CreatedAt,
                CreatedBy = c.CreatedBy,
                UpdatedAt = c.UpdatedAt,
                UpdatedBy = c.UpdatedBy,
                UpdatedByRole = c.UpdatedByRole,
                Updates = c.Updates != null ? c.Updates.OrderByDescending(u => u.Timestamp).Select(u => new ClientHistoryDto
                {
                    Id = u.Id,
                    ClientId = u.ClientId,
                    Action = u.Action,
                    OldStatus = u.OldStatus,
                    NewStatus = u.NewStatus,
                    Message = u.Message,
                    Notes = u.Notes,
                    Timestamp = u.Timestamp,
                    UpdatedBy = u.UpdatedBy,
                    UpdatedByRole = u.UpdatedByRole
                }).ToList() : new List<ClientHistoryDto>()
            };
        }
    }
}
