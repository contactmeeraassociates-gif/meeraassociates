using MeeraAssociates.API.Data;
using MeeraAssociates.API.DTOs;
using MeeraAssociates.API.Hubs;
using MeeraAssociates.API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;

namespace MeeraAssociates.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Admin")]
    public class DealersController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly IHubContext<UpdatesHub> _hubContext;

        public DealersController(
            ApplicationDbContext context,
            UserManager<ApplicationUser> userManager,
            IHubContext<UpdatesHub> hubContext)
        {
            _context = context;
            _userManager = userManager;
            _hubContext = hubContext;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllDealers()
        {
            var dealers = await _context.Dealers
                .OrderByDescending(d => d.CreatedAt)
                .Select(d => new DealerDto
                {
                    DealerId = d.DealerId,
                    DealerName = d.DealerName,
                    Email = d.Email,
                    Mobile = d.Mobile,
                    Username = d.Username,
                    Status = d.Status,
                    AssignedCasesCount = _context.Clients.Count(c => c.AssignedDealerId == d.DealerId),
                    CreatedAt = d.CreatedAt,
                    LastLoginAt = d.LastLoginAt
                })
                .ToListAsync();

            return Ok(dealers);
        }

        [HttpPost]
        public async Task<IActionResult> CreateDealer([FromBody] CreateDealerRequest request)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var usernameLower = request.Username.Trim().ToLower();
            var emailLower = request.Email.Trim().ToLower();

            // 1. Check duplicate username
            if (await _userManager.FindByNameAsync(usernameLower) != null || await _context.Dealers.AnyAsync(d => d.Username.ToLower() == usernameLower))
            {
                return Conflict(new { message = $"Username '{request.Username}' is already taken." });
            }

            // 2. Check duplicate email
            if (await _userManager.FindByEmailAsync(emailLower) != null || await _context.Dealers.AnyAsync(d => d.Email.ToLower() == emailLower))
            {
                return Conflict(new { message = $"Email '{request.Email}' is already registered." });
            }

            // 3. Generate DealerId
            var count = await _context.Dealers.CountAsync();
            var generatedDealerId = $"DLR{(1001 + count)}";

            // 4. Create Identity User
            var identityUser = new ApplicationUser
            {
                UserName = usernameLower,
                Email = emailLower,
                FullName = request.DealerName,
                Role = "Dealer",
                DealerId = generatedDealerId,
                IsActive = string.Equals(request.Status, "Active", StringComparison.OrdinalIgnoreCase),
                CreatedAt = DateTime.UtcNow
            };

            var result = await _userManager.CreateAsync(identityUser, request.Password);
            if (!result.Succeeded)
            {
                var err = result.Errors.FirstOrDefault()?.Description ?? "Failed to create dealer user account.";
                return BadRequest(new { message = err });
            }

            await _userManager.AddToRoleAsync(identityUser, "Dealer");

            // 5. Create Dealer Entity
            var dealer = new Dealer
            {
                DealerId = generatedDealerId,
                UserId = identityUser.Id,
                DealerName = request.DealerName,
                Email = request.Email,
                Mobile = request.Mobile,
                Username = request.Username,
                Status = string.Equals(request.Status, "Inactive", StringComparison.OrdinalIgnoreCase) ? "Inactive" : "Active",
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            _context.Dealers.Add(dealer);

            // Audit & Notification
            _context.AuditLogs.Add(new AuditLog
            {
                UserId = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value ?? "admin",
                Role = "Admin",
                Action = "Create Dealer",
                EntityName = "Dealer",
                EntityId = generatedDealerId,
                NewValue = $"{request.DealerName} ({generatedDealerId})",
                Timestamp = DateTime.UtcNow
            });

            var notif = new Notification
            {
                NotificationId = "NOTIF_" + DateTime.UtcNow.Ticks,
                RecipientUserId = "admin",
                RecipientRole = "admin",
                Title = "New Dealer Registered",
                Message = $"Dealer {request.DealerName} ({generatedDealerId}) registered.",
                Type = "dealer",
                IsRead = false,
                CreatedAt = DateTime.UtcNow
            };
            _context.Notifications.Add(notif);

            await _context.SaveChangesAsync();

            // Real-time broadcast
            await _hubContext.Clients.All.SendAsync("NotificationCreated", notif);

            return CreatedAtAction(nameof(GetAllDealers), new
            {
                success = true,
                message = "Dealer created successfully.",
                dealer = new DealerDto
                {
                    DealerId = dealer.DealerId,
                    DealerName = dealer.DealerName,
                    Email = dealer.Email,
                    Mobile = dealer.Mobile,
                    Username = dealer.Username,
                    Status = dealer.Status,
                    AssignedCasesCount = 0,
                    CreatedAt = dealer.CreatedAt
                }
            });
        }

        [HttpPut("{dealerId}/status")]
        public async Task<IActionResult> UpdateStatus(string dealerId, [FromBody] UpdateDealerStatusRequest request)
        {
            var dealer = await _context.Dealers.FirstOrDefaultAsync(d => d.DealerId == dealerId);
            if (dealer == null) return NotFound(new { message = "Dealer not found." });

            var oldStatus = dealer.Status;
            dealer.Status = request.Status;
            dealer.UpdatedAt = DateTime.UtcNow;

            var user = await _userManager.FindByIdAsync(dealer.UserId);
            if (user != null)
            {
                user.IsActive = string.Equals(request.Status, "Active", StringComparison.OrdinalIgnoreCase);
                await _userManager.UpdateAsync(user);
            }

            await _context.SaveChangesAsync();
            return Ok(new { message = $"Dealer {dealer.DealerName} status set to {dealer.Status}." });
        }

        [HttpPost("{dealerId}/reset-password")]
        public async Task<IActionResult> ResetPassword(string dealerId)
        {
            var dealer = await _context.Dealers.FirstOrDefaultAsync(d => d.DealerId == dealerId);
            if (dealer == null) return NotFound(new { message = "Dealer not found." });

            var user = await _userManager.FindByIdAsync(dealer.UserId);
            if (user == null) return NotFound(new { message = "Associated user account not found." });

            var token = await _userManager.GeneratePasswordResetTokenAsync(user);
            var result = await _userManager.ResetPasswordAsync(user, token, "dealer123");
            if (!result.Succeeded)
            {
                return BadRequest(new { message = "Failed to reset password." });
            }

            return Ok(new { message = $"Password for {dealer.DealerName} reset to default 'dealer123'." });
        }
    }
}
