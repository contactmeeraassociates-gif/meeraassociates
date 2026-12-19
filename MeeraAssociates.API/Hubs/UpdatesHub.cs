using MeeraAssociates.API.DTOs;
using Microsoft.AspNetCore.SignalR;

namespace MeeraAssociates.API.Hubs
{
    public class UpdatesHub : Hub
    {
        public async Task JoinUserGroup(string userId, string role, string? dealerId)
        {
            await Groups.AddToGroupAsync(Context.ConnectionId, "role_" + role.ToLower());
            if (!string.IsNullOrEmpty(dealerId))
            {
                await Groups.AddToGroupAsync(Context.ConnectionId, "dealer_" + dealerId);
            }
            await Groups.AddToGroupAsync(Context.ConnectionId, "user_" + userId);
        }

        public async Task LeaveUserGroup(string userId, string role, string? dealerId)
        {
            await Groups.RemoveFromGroupAsync(Context.ConnectionId, "role_" + role.ToLower());
            if (!string.IsNullOrEmpty(dealerId))
            {
                await Groups.RemoveFromGroupAsync(Context.ConnectionId, "dealer_" + dealerId);
            }
            await Groups.RemoveFromGroupAsync(Context.ConnectionId, "user_" + userId);
        }
    }
}
