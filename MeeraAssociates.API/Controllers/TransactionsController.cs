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
    public class TransactionsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IHubContext<UpdatesHub> _hubContext;

        public TransactionsController(ApplicationDbContext context, IHubContext<UpdatesHub> hubContext)
        {
            _context = context;
            _hubContext = hubContext;
        }

        private string GetCurrentRole() => User.FindFirstValue(ClaimTypes.Role) ?? "";
        private string GetCurrentDealerId() => User.FindFirstValue("DealerId") ?? "";
        private string GetCurrentUserName() => User.FindFirstValue(ClaimTypes.Name) ?? "User";

        [HttpGet]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetAllTransactions()
        {
            var txs = await _context.Transactions
                .OrderByDescending(t => t.CreatedAt)
                .Select(t => MapToDto(t))
                .ToListAsync();

            return Ok(txs);
        }

        [HttpGet("my")]
        [Authorize(Roles = "Dealer")]
        public async Task<IActionResult> GetMyTransactions()
        {
            var dealerId = GetCurrentDealerId();
            if (string.IsNullOrEmpty(dealerId)) return StatusCode(403, new { message = "Forbidden." });

            var txs = await _context.Transactions
                .Where(t => t.DealerId == dealerId)
                .OrderByDescending(t => t.CreatedAt)
                .Select(t => MapToDto(t))
                .ToListAsync();

            return Ok(txs);
        }

        [HttpPost]
        public async Task<IActionResult> CreateTransaction([FromBody] CreateTransactionRequest request)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var count = await _context.Transactions.CountAsync();
            var newTxId = $"TX{(1001 + count)}";
            var now = DateTime.UtcNow;

            // Recalculate total on backend
            var calculatedTotal = request.SharePrice * request.Quantity;

            string clientId = request.ClientId ?? "CL1000";
            string clientName = "Walk-in Client";
            string dealerId = GetCurrentDealerId();
            string dealerName = GetCurrentUserName();

            if (!string.IsNullOrEmpty(request.ClientId))
            {
                var client = await _context.Clients.FirstOrDefaultAsync(c => c.ClientId == request.ClientId);
                if (client != null)
                {
                    clientName = client.ClientName;
                    if (string.IsNullOrEmpty(dealerId) && !string.IsNullOrEmpty(client.AssignedDealerId))
                    {
                        dealerId = client.AssignedDealerId;
                        dealerName = client.AssignedDealerName ?? "Dealer";
                    }
                }
            }

            if (GetCurrentRole() == "Admin" && !string.IsNullOrEmpty(request.DealerId))
            {
                var d = await _context.Dealers.FirstOrDefaultAsync(item => item.DealerId == request.DealerId);
                if (d != null)
                {
                    dealerId = d.DealerId;
                    dealerName = d.DealerName;
                }
            }

            var tx = new Transaction
            {
                TransactionId = newTxId,
                Date = now.ToString("yyyy-MM-dd"),
                ClientId = clientId,
                ClientName = clientName,
                DealerId = string.IsNullOrEmpty(dealerId) ? "dealer_demo_001" : dealerId,
                DealerName = string.IsNullOrEmpty(dealerName) ? "Admin" : dealerName,
                ScriptName = request.ScriptName.Trim(),
                TransactionType = request.TransactionType,
                SharePrice = request.SharePrice,
                Quantity = request.Quantity,
                Total = calculatedTotal,
                Status = string.IsNullOrEmpty(request.Status) ? "Completed" : request.Status,
                CreatedAt = now,
                CreatedBy = GetCurrentUserName(),
                UpdatedAt = now,
                UpdatedBy = GetCurrentUserName()
            };

            _context.Transactions.Add(tx);

            var notif = new Notification
            {
                NotificationId = "NOTIF_" + now.Ticks,
                RecipientRole = "all",
                Title = $"New {request.TransactionType} Order Executed",
                Message = $"Transaction {newTxId} logged for {request.ScriptName} ({calculatedTotal:C}).",
                RelatedClientId = clientId,
                RelatedTransactionId = newTxId,
                IsRead = false,
                CreatedAt = now
            };
            _context.Notifications.Add(notif);

            await _context.SaveChangesAsync();

            var dto = MapToDto(tx);
            await _hubContext.Clients.All.SendAsync("TransactionUpdated", dto);
            await _hubContext.Clients.All.SendAsync("NotificationCreated", notif);

            return Ok(dto);
        }

        [HttpPut("{txId}/status")]
        public async Task<IActionResult> ToggleStatus(string txId)
        {
            var tx = await _context.Transactions.FirstOrDefaultAsync(t => t.TransactionId == txId);
            if (tx == null) return NotFound(new { message = "Transaction not found." });

            var role = GetCurrentRole();
            if (role == "Dealer" && tx.DealerId != GetCurrentDealerId())
            {
                return StatusCode(403, new { message = "Forbidden." });
            }

            tx.Status = tx.Status == "Completed" ? "Pending" : "Completed";
            tx.UpdatedAt = DateTime.UtcNow;
            tx.UpdatedBy = GetCurrentUserName();

            await _context.SaveChangesAsync();

            var dto = MapToDto(tx);
            await _hubContext.Clients.All.SendAsync("TransactionUpdated", dto);

            return Ok(dto);
        }

        private static TransactionDto MapToDto(Transaction t)
        {
            return new TransactionDto
            {
                TransactionId = t.TransactionId,
                Date = t.Date,
                ClientId = t.ClientId,
                ClientName = t.ClientName,
                DealerId = t.DealerId,
                DealerName = t.DealerName,
                ScriptName = t.ScriptName,
                TransactionType = t.TransactionType,
                SharePrice = t.SharePrice,
                Quantity = t.Quantity,
                Total = t.Total,
                Status = t.Status,
                CreatedAt = t.CreatedAt,
                CreatedBy = t.CreatedBy
            };
        }
    }
}
