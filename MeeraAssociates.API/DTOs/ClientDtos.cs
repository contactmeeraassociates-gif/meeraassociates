using System.ComponentModel.DataAnnotations;

namespace MeeraAssociates.API.DTOs
{
    public class CreateClientRequest
    {
        [Required]
        public string ClientName { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;
        public string Mobile { get; set; } = string.Empty;
        public string Date { get; set; } = string.Empty;

        [Required]
        public string ScriptName { get; set; } = string.Empty;

        [Range(0.01, double.MaxValue)]
        public decimal SharePrice { get; set; }

        [Range(1, int.MaxValue)]
        public int Quantity { get; set; }

        public string? AssignedDealerId { get; set; }
        public string Status { get; set; } = "Pending";
        public string LatestUpdate { get; set; } = "New Client Case";
    }

    public class EditClientRequest
    {
        [Required]
        public string ClientName { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;
        public string Mobile { get; set; } = string.Empty;
        public string Date { get; set; } = string.Empty;

        [Required]
        public string ScriptName { get; set; } = string.Empty;

        [Range(0.01, double.MaxValue)]
        public decimal SharePrice { get; set; }

        [Range(1, int.MaxValue)]
        public int Quantity { get; set; }

        public string? AssignedDealerId { get; set; }
    }

    public class UpdateStatusRequest
    {
        [Required]
        public string Status { get; set; } = string.Empty; // Pending, In Progress, On Hold, Completed, Cancelled

        public string LatestUpdate { get; set; } = string.Empty;
    }

    public class AssignDealerRequest
    {
        [Required]
        public string DealerId { get; set; } = string.Empty;
    }

    public class ClientDto
    {
        public string ClientId { get; set; } = string.Empty;
        public string Date { get; set; } = string.Empty;
        public string ClientName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Mobile { get; set; } = string.Empty;
        public string ScriptName { get; set; } = string.Empty;
        public decimal SharePrice { get; set; }
        public int Quantity { get; set; }
        public decimal Total { get; set; }
        public string? AssignedDealerId { get; set; }
        public string? AssignedDealerName { get; set; }
        public string Status { get; set; } = string.Empty;
        public string LatestUpdate { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
        public string CreatedBy { get; set; } = string.Empty;
        public DateTime UpdatedAt { get; set; }
        public string UpdatedBy { get; set; } = string.Empty;
        public string UpdatedByRole { get; set; } = string.Empty;
        public List<ClientHistoryDto> Updates { get; set; } = new List<ClientHistoryDto>();
    }

    public class ClientHistoryDto
    {
        public int Id { get; set; }
        public string ClientId { get; set; } = string.Empty;
        public string Action { get; set; } = string.Empty;
        public string OldStatus { get; set; } = string.Empty;
        public string NewStatus { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;
        public string Notes { get; set; } = string.Empty;
        public string? FieldName { get; set; }
        public string? OldValue { get; set; }
        public string? NewValue { get; set; }
        public DateTime Timestamp { get; set; }
        public string UpdatedBy { get; set; } = string.Empty;
        public string UpdatedByRole { get; set; } = string.Empty;
    }
}
