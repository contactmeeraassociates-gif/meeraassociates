using System.Security.Claims;
using MeeraAssociates.API.Data;
using MeeraAssociates.API.DTOs;
using MeeraAssociates.API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace MeeraAssociates.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class SettingsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly UserManager<ApplicationUser> _userManager;

        public SettingsController(ApplicationDbContext context, UserManager<ApplicationUser> userManager)
        {
            _context = context;
            _userManager = userManager;
        }

        private string GetCurrentUserId() => User.FindFirstValue(ClaimTypes.NameIdentifier) ?? "";
        private string GetCurrentDealerId() => User.FindFirstValue("DealerId") ?? "";

        [HttpGet("/api/profile")]
        public async Task<IActionResult> GetProfile()
        {
            var user = await _userManager.FindByIdAsync(GetCurrentUserId());
            if (user == null) return NotFound();

            string mobile = "";
            if (!string.IsNullOrEmpty(user.DealerId))
            {
                var dealer = await _context.Dealers.FirstOrDefaultAsync(d => d.DealerId == user.DealerId);
                if (dealer != null) mobile = dealer.Mobile;
            }

            return Ok(new
            {
                name = user.FullName,
                email = user.Email,
                mobile = mobile,
                role = user.Role,
                dealerId = user.DealerId
            });
        }

        [HttpPut("/api/profile")]
        public async Task<IActionResult> UpdateProfile([FromBody] UpdateProfileRequest request)
        {
            var user = await _userManager.FindByIdAsync(GetCurrentUserId());
            if (user == null) return NotFound();

            user.FullName = request.Name.Trim();
            if (!string.IsNullOrEmpty(request.Email)) user.Email = request.Email.Trim();

            await _userManager.UpdateAsync(user);

            if (!string.IsNullOrEmpty(user.DealerId))
            {
                var dealer = await _context.Dealers.FirstOrDefaultAsync(d => d.DealerId == user.DealerId);
                if (dealer != null)
                {
                    dealer.DealerName = request.Name.Trim();
                    if (!string.IsNullOrEmpty(request.Email)) dealer.Email = request.Email.Trim();
                    if (!string.IsNullOrEmpty(request.Mobile)) dealer.Mobile = request.Mobile.Trim();
                    dealer.UpdatedAt = DateTime.UtcNow;
                    await _context.SaveChangesAsync();
                }
            }

            return Ok(new { message = "Profile updated successfully." });
        }
    }
}
