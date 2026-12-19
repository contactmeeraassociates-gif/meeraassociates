using System.Security.Claims;
using MeeraAssociates.API.Data;
using MeeraAssociates.API.DTOs;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace MeeraAssociates.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class NotificationsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public NotificationsController(ApplicationDbContext context)
        {
            _context = context;
        }

        private string GetCurrentRole() => User.FindFirstValue(ClaimTypes.Role) ?? "";
        private string GetCurrentDealerId() => User.FindFirstValue("DealerId") ?? "";
        private string GetCurrentUserId() => User.FindFirstValue(ClaimTypes.NameIdentifier) ?? "";

        [HttpGet]
        public async Task<IActionResult> GetNotifications()
        {
            var role = GetCurrentRole().ToLower();
            var dealerId = GetCurrentDealerId();
            var userId = GetCurrentUserId();

            var query = _context.Notifications.AsQueryable();

            if (role == "admin")
            {
                query = query.Where(n => n.RecipientRole == "admin" || n.RecipientRole == "all" || n.RecipientUserId == userId);
            }
            else
            {
                query = query.Where(n => n.RecipientRole == "dealer" || n.RecipientRole == "all" || n.RecipientDealerId == dealerId || n.RecipientUserId == userId);
            }

            var notifs = await query
                .OrderByDescending(n => n.CreatedAt)
                .Take(50)
                .Select(n => new NotificationDto
                {
                    NotificationId = n.NotificationId,
                    Title = n.Title,
                    Message = n.Message,
                    Type = n.Type,
                    RelatedClientId = n.RelatedClientId,
                    RelatedTransactionId = n.RelatedTransactionId,
                    IsRead = n.IsRead,
                    CreatedAt = n.CreatedAt
                })
                .ToListAsync();

            return Ok(notifs);
        }

        [HttpPut("{notifId}/read")]
        public async Task<IActionResult> MarkRead(string notifId)
        {
            var notif = await _context.Notifications.FirstOrDefaultAsync(n => n.NotificationId == notifId);
            if (notif == null) return NotFound();

            notif.IsRead = true;
            await _context.SaveChangesAsync();
            return Ok(new { message = "Marked as read." });
        }

        [HttpPut("read-all")]
        public async Task<IActionResult> MarkAllRead()
        {
            var role = GetCurrentRole().ToLower();
            var dealerId = GetCurrentDealerId();
            var userId = GetCurrentUserId();

            var query = _context.Notifications.Where(n => !n.IsRead);

            if (role == "admin")
            {
                query = query.Where(n => n.RecipientRole == "admin" || n.RecipientRole == "all" || n.RecipientUserId == userId);
            }
            else
            {
                query = query.Where(n => n.RecipientRole == "dealer" || n.RecipientRole == "all" || n.RecipientDealerId == dealerId || n.RecipientUserId == userId);
            }

            var list = await query.ToListAsync();
            foreach (var item in list) item.IsRead = true;

            await _context.SaveChangesAsync();
            return Ok(new { message = "All notifications marked as read." });
        }
    }
}
