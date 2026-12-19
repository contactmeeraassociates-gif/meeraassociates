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
    public class ReportsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ReportsController(ApplicationDbContext context)
        {
            _context = context;
        }

        private string GetCurrentRole() => User.FindFirstValue(ClaimTypes.Role) ?? "";
        private string GetCurrentDealerId() => User.FindFirstValue("DealerId") ?? "";

        [HttpGet("dashboard")]
        public async Task<IActionResult> GetDashboardSummary()
        {
            var role = GetCurrentRole();
            var dealerId = GetCurrentDealerId();

            if (role == "Admin" || string.Equals(role, "admin", StringComparison.OrdinalIgnoreCase))
            {
                var totalClients = await _context.Clients.CountAsync();
                var totalDealers = await _context.Dealers.CountAsync();
                var activeDealers = await _context.Dealers.CountAsync(d => d.Status == "Active");
                var assignedClients = await _context.Clients.CountAsync(c => !string.IsNullOrEmpty(c.AssignedDealerId));
                var unassignedClients = totalClients - assignedClients;
                var pendingCases = await _context.Clients.CountAsync(c => c.Status == "Pending" || c.Status == "In Progress" || c.Status == "Assigned");
                var completedCases = await _context.Clients.CountAsync(c => c.Status == "Completed");

                var txs = await _context.Transactions.ToListAsync();
                var totalTxs = txs.Count;
                var pendingTxs = txs.Count(t => t.Status == "Pending");
                var completedTxs = txs.Count(t => t.Status == "Completed");
                var totalVal = txs.Sum(t => t.Total);
                var buyVol = txs.Where(t => t.TransactionType == "BUY").Sum(t => t.Total);
                var sellVol = txs.Where(t => t.TransactionType == "SELL").Sum(t => t.Total);

                return Ok(new DashboardSummaryDto
                {
                    TotalClients = totalClients,
                    TotalDealers = totalDealers,
                    ActiveDealers = activeDealers,
                    AssignedClients = assignedClients,
                    UnassignedClients = unassignedClients,
                    PendingCases = pendingCases,
                    CompletedCases = completedCases,
                    TotalTransactions = totalTxs,
                    PendingTransactions = pendingTxs,
                    CompletedTransactions = completedTxs,
                    TotalTransactionValue = totalVal,
                    BuyVolume = buyVol,
                    SellVolume = sellVol
                });
            }
            else
            {
                var myClients = await _context.Clients.Where(c => c.AssignedDealerId == dealerId).ToListAsync();
                var totalClients = myClients.Count;
                var pendingCases = myClients.Count(c => c.Status == "Pending" || c.Status == "In Progress" || c.Status == "Assigned");
                var completedCases = myClients.Count(c => c.Status == "Completed");

                var myTxs = await _context.Transactions.Where(t => t.DealerId == dealerId).ToListAsync();
                var totalTxs = myTxs.Count;
                var pendingTxs = myTxs.Count(t => t.Status == "Pending");
                var completedTxs = myTxs.Count(t => t.Status == "Completed");
                var totalVal = myTxs.Sum(t => t.Total);
                var buyVol = myTxs.Where(t => t.TransactionType == "BUY").Sum(t => t.Total);
                var sellVol = myTxs.Where(t => t.TransactionType == "SELL").Sum(t => t.Total);

                return Ok(new DashboardSummaryDto
                {
                    TotalClients = totalClients,
                    TotalDealers = 1,
                    ActiveDealers = 1,
                    AssignedClients = totalClients,
                    UnassignedClients = 0,
                    PendingCases = pendingCases,
                    CompletedCases = completedCases,
                    TotalTransactions = totalTxs,
                    PendingTransactions = pendingTxs,
                    CompletedTransactions = completedTxs,
                    TotalTransactionValue = totalVal,
                    BuyVolume = buyVol,
                    SellVolume = sellVol
                });
            }
        }
    }
}
