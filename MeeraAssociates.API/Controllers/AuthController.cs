using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using MeeraAssociates.API.Data;
using MeeraAssociates.API.DTOs;
using MeeraAssociates.API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;

namespace MeeraAssociates.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly SignInManager<ApplicationUser> _signInManager;
        private readonly ApplicationDbContext _context;
        private readonly IConfiguration _configuration;

        public AuthController(
            UserManager<ApplicationUser> userManager,
            SignInManager<ApplicationUser> signInManager,
            ApplicationDbContext context,
            IConfiguration configuration)
        {
            _userManager = userManager;
            _signInManager = signInManager;
            _context = context;
            _configuration = configuration;
        }

        [HttpPost("admin-login")]
        public async Task<IActionResult> AdminLogin([FromBody] LoginRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest(new LoginResponse { Success = false, Message = "Invalid login payload." });

            var input = request.UsernameOrEmail.Trim().ToLower();

            var user = await _userManager.FindByNameAsync(input)
                       ?? await _userManager.FindByEmailAsync(input);

            if (user == null)
            {
                return Unauthorized(new LoginResponse { Success = false, Message = "Invalid username/email or password." });
            }

            if (!user.IsActive)
            {
                return StatusCode(403, new LoginResponse { Success = false, Message = "Account is inactive. Please contact administrator." });
            }

            // Role Verification
            if (string.Equals(user.Role, "Dealer", StringComparison.OrdinalIgnoreCase))
            {
                return StatusCode(403, new LoginResponse
                {
                    Success = false,
                    Message = "Access denied. Dealer accounts must use the Dealer Login."
                });
            }

            if (!string.Equals(user.Role, "Admin", StringComparison.OrdinalIgnoreCase))
            {
                return StatusCode(403, new LoginResponse
                {
                    Success = false,
                    Message = "Access denied. Admin role required."
                });
            }

            var passwordCheck = await _signInManager.CheckPasswordSignInAsync(user, request.Password, false);
            if (!passwordCheck.Succeeded)
            {
                return Unauthorized(new LoginResponse { Success = false, Message = "Invalid username/email or password." });
            }

            user.LastLoginAt = DateTime.UtcNow;
            await _userManager.UpdateAsync(user);

            var token = GenerateJwtToken(user, null);

            return Ok(new LoginResponse
            {
                Success = true,
                Message = "Admin authentication successful.",
                Token = token,
                User = new UserDto
                {
                    UserId = user.Id,
                    DealerId = null,
                    Name = user.FullName,
                    Email = user.Email ?? "",
                    Role = "Admin"
                }
            });
        }

        [HttpPost("dealer-login")]
        public async Task<IActionResult> DealerLogin([FromBody] LoginRequest request)
        {
            if (!ModelState.IsValid)
                return BadRequest(new LoginResponse { Success = false, Message = "Invalid login payload." });

            var input = request.UsernameOrEmail.Trim().ToLower();

            var user = await _userManager.FindByNameAsync(input)
                       ?? await _userManager.FindByEmailAsync(input);

            if (user == null)
            {
                return Unauthorized(new LoginResponse { Success = false, Message = "Invalid username/email or password." });
            }

            if (!user.IsActive)
            {
                return StatusCode(403, new LoginResponse { Success = false, Message = "Account is inactive. Please contact administrator." });
            }

            // Role Verification
            if (string.Equals(user.Role, "Admin", StringComparison.OrdinalIgnoreCase))
            {
                return StatusCode(403, new LoginResponse
                {
                    Success = false,
                    Message = "Access denied. Admin accounts must use the Admin Login."
                });
            }

            if (!string.Equals(user.Role, "Dealer", StringComparison.OrdinalIgnoreCase))
            {
                return StatusCode(403, new LoginResponse
                {
                    Success = false,
                    Message = "Access denied. Dealer role required."
                });
            }

            var passwordCheck = await _signInManager.CheckPasswordSignInAsync(user, request.Password, false);
            if (!passwordCheck.Succeeded)
            {
                return Unauthorized(new LoginResponse { Success = false, Message = "Invalid username/email or password." });
            }

            string? dealerId = user.DealerId;
            var dealer = await _context.Dealers.FirstOrDefaultAsync(d => d.UserId == user.Id || d.DealerId == user.DealerId);
            if (dealer != null)
            {
                if (string.Equals(dealer.Status, "Inactive", StringComparison.OrdinalIgnoreCase))
                {
                    return StatusCode(403, new LoginResponse { Success = false, Message = "Your dealer account is inactive." });
                }
                dealerId = dealer.DealerId;
                dealer.LastLoginAt = DateTime.UtcNow;
                await _context.SaveChangesAsync();
            }

            user.LastLoginAt = DateTime.UtcNow;
            await _userManager.UpdateAsync(user);

            var token = GenerateJwtToken(user, dealerId);

            return Ok(new LoginResponse
            {
                Success = true,
                Message = "Dealer authentication successful.",
                Token = token,
                User = new UserDto
                {
                    UserId = user.Id,
                    DealerId = dealerId,
                    Name = dealer?.DealerName ?? user.FullName,
                    Email = user.Email ?? "",
                    Role = "Dealer"
                }
            });
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            var input = request.UsernameOrEmail.Trim().ToLower();
            var user = await _userManager.FindByNameAsync(input)
                       ?? await _userManager.FindByEmailAsync(input);

            if (user != null && string.Equals(user.Role, "Dealer", StringComparison.OrdinalIgnoreCase))
            {
                return await DealerLogin(request);
            }
            return await AdminLogin(request);
        }

        [Authorize]
        [HttpGet("me")]
        public async Task<IActionResult> GetCurrentUser()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrEmpty(userId)) return Unauthorized();

            var user = await _userManager.FindByIdAsync(userId);
            if (user == null) return NotFound();

            return Ok(new UserDto
            {
                UserId = user.Id,
                DealerId = user.DealerId,
                Name = user.FullName,
                Email = user.Email ?? "",
                Role = user.Role
            });
        }

        [Authorize]
        [HttpPost("change-password")]
        public async Task<IActionResult> ChangePassword([FromBody] ChangePasswordRequest request)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrEmpty(userId)) return Unauthorized();

            var user = await _userManager.FindByIdAsync(userId);
            if (user == null) return NotFound();

            var result = await _userManager.ChangePasswordAsync(user, request.OldPassword, request.NewPassword);
            if (!result.Succeeded)
            {
                var firstErr = result.Errors.FirstOrDefault()?.Description ?? "Failed to change password.";
                return BadRequest(new { message = firstErr });
            }

            if (!string.IsNullOrEmpty(user.DealerId))
            {
                var dealer = await _context.Dealers.FirstOrDefaultAsync(d => d.DealerId == user.DealerId);
                if (dealer != null)
                {
                    dealer.UpdatedAt = DateTime.UtcNow;
                    await _context.SaveChangesAsync();
                }
            }

            return Ok(new { message = "Password updated successfully." });
        }

        [HttpPost("logout")]
        public IActionResult Logout()
        {
            return Ok(new { success = true, message = "Logged out successfully" });
        }

        private string GenerateJwtToken(ApplicationUser user, string? dealerId)
        {
            var jwtSettings = _configuration.GetSection("Jwt");
            var secretKey = jwtSettings["SecretKey"] ?? "MeeraAssociates_SuperSecret_Production_JWT_Key_2026!#SecureToken1234567890";
            var key = Encoding.UTF8.GetBytes(secretKey);

            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id),
                new Claim(ClaimTypes.Name, user.UserName ?? ""),
                new Claim(ClaimTypes.Email, user.Email ?? ""),
                new Claim(ClaimTypes.Role, user.Role),
                new Claim("DealerId", dealerId ?? "")
            };

            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(claims),
                Expires = DateTime.UtcNow.AddDays(7),
                Issuer = jwtSettings["Issuer"] ?? "MeeraAssociatesAPI",
                Audience = jwtSettings["Audience"] ?? "MeeraAssociatesClient",
                SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
            };

            var tokenHandler = new JwtSecurityTokenHandler();
            var token = tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);
        }
    }
}
