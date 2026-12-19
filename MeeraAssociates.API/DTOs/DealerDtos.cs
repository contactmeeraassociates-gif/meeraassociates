using System.ComponentModel.DataAnnotations;

namespace MeeraAssociates.API.DTOs
{
    public class CreateDealerRequest
    {
        [Required]
        public string DealerName { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required]
        public string Mobile { get; set; } = string.Empty;

        [Required]
        public string Username { get; set; } = string.Empty;

        [Required]
        public string Password { get; set; } = string.Empty;

        public string Status { get; set; } = "Active";
    }

    public class DealerDto
    {
        public string DealerId { get; set; } = string.Empty;
        public string DealerName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Mobile { get; set; } = string.Empty;
        public string Username { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
        public int AssignedCasesCount { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? LastLoginAt { get; set; }
    }

    public class UpdateDealerStatusRequest
    {
        [Required]
        public string Status { get; set; } = "Active"; // Active / Inactive
    }
}
