using MeeraAssociates.API.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace MeeraAssociates.API.Data
{
    public static class DbInitializer
    {
        public static async Task SeedAsync(IServiceProvider serviceProvider)
        {
            using var scope = serviceProvider.CreateScope();
            var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
            var userManager = scope.ServiceProvider.GetRequiredService<UserManager<ApplicationUser>>();
            var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole>>();

            // Auto-migrate / Ensure Created
            await context.Database.EnsureCreatedAsync();

            // 1. Roles
            string[] roles = new[] { "Admin", "Dealer" };
            foreach (var role in roles)
            {
                if (!await roleManager.RoleExistsAsync(role))
                {
                    await roleManager.CreateAsync(new IdentityRole(role));
                }
            }

            // 2. Admin User
            var adminUser = await userManager.FindByNameAsync("admin");
            if (adminUser == null)
            {
                adminUser = new ApplicationUser
                {
                    UserName = "admin",
                    Email = "admin@meera.com",
                    FullName = "Admin User",
                    Role = "Admin",
                    EmailConfirmed = true,
                    IsActive = true,
                    CreatedAt = DateTime.UtcNow
                };

                var createRes = await userManager.CreateAsync(adminUser, "admin123");
                if (createRes.Succeeded)
                {
                    await userManager.AddToRoleAsync(adminUser, "Admin");
                }
            }

            // 3. Demo Dealer
            var demoDealerUser = await userManager.FindByNameAsync("dealer");
            if (demoDealerUser == null)
            {
                demoDealerUser = new ApplicationUser
                {
                    UserName = "dealer",
                    Email = "rajesh.sharma@meera.com",
                    FullName = "Rajesh Sharma",
                    Role = "Dealer",
                    DealerId = "dealer_demo_001",
                    EmailConfirmed = true,
                    IsActive = true,
                    CreatedAt = DateTime.UtcNow
                };

                var createRes = await userManager.CreateAsync(demoDealerUser, "dealer123");
                if (createRes.Succeeded)
                {
                    await userManager.AddToRoleAsync(demoDealerUser, "Dealer");

                    // Seed Dealer Entity
                    if (!await context.Dealers.AnyAsync(d => d.DealerId == "dealer_demo_001"))
                    {
                        var dealerEntity = new Dealer
                        {
                            DealerId = "dealer_demo_001",
                            UserId = demoDealerUser.Id,
                            DealerName = "Rajesh Sharma",
                            Email = "rajesh.sharma@meera.com",
                            Mobile = "+91 98765 43210",
                            Username = "dealer",
                            Status = "Active",
                            CreatedAt = DateTime.UtcNow,
                            UpdatedAt = DateTime.UtcNow
                        };
                        context.Dealers.Add(dealerEntity);
                        await context.SaveChangesAsync();
                    }
                }
            }

            // 4. Seed Initial Clients if empty
            if (!await context.Clients.AnyAsync())
            {
                var initialClients = new List<Client>
                {
                    new Client
                    {
                        ClientId = "CL1001",
                        Date = DateTime.UtcNow.ToString("yyyy-MM-dd"),
                        ClientName = "Suresh Gupta",
                        Email = "suresh.g@gmail.com",
                        Mobile = "+91 98200 11223",
                        ScriptName = "NSE",
                        SharePrice = 1250.00m,
                        Quantity = 500,
                        Total = 625000.00m, // 1250 * 500
                        AssignedDealerId = "dealer_demo_001",
                        AssignedDealerName = "Rajesh Sharma",
                        Status = "In Progress",
                        LatestUpdate = "Documents Verified",
                        CreatedAt = DateTime.UtcNow,
                        CreatedBy = "Admin"
                    },
                    new Client
                    {
                        ClientId = "CL1002",
                        Date = DateTime.UtcNow.ToString("yyyy-MM-dd"),
                        ClientName = "Ramesh Kumar",
                        Email = "ramesh.k@outlook.com",
                        Mobile = "+91 98333 44556",
                        ScriptName = "RELIANCE",
                        SharePrice = 2800.00m,
                        Quantity = 200,
                        Total = 560000.00m, // 2800 * 200
                        AssignedDealerId = "dealer_demo_001",
                        AssignedDealerName = "Rajesh Sharma",
                        Status = "Pending",
                        LatestUpdate = "Payment Awaited",
                        CreatedAt = DateTime.UtcNow,
                        CreatedBy = "Admin"
                    },
                    new Client
                    {
                        ClientId = "CL1003",
                        Date = DateTime.UtcNow.ToString("yyyy-MM-dd"),
                        ClientName = "Anita Desai",
                        Email = "anita.desai@yahoo.com",
                        Mobile = "+91 98444 55667",
                        ScriptName = "HDFC",
                        SharePrice = 1600.00m,
                        Quantity = 300,
                        Total = 480000.00m,
                        AssignedDealerId = null,
                        AssignedDealerName = null,
                        Status = "Pending",
                        LatestUpdate = "New Client Case",
                        CreatedAt = DateTime.UtcNow,
                        CreatedBy = "Admin"
                    }
                };

                context.Clients.AddRange(initialClients);
                await context.SaveChangesAsync();

                // Add Client Update History
                foreach (var c in initialClients)
                {
                    context.ClientUpdateHistories.Add(new ClientUpdateHistory
                    {
                        ClientId = c.ClientId,
                        Action = "Case Created",
                        OldStatus = "None",
                        NewStatus = c.Status,
                        Message = c.LatestUpdate,
                        Notes = "Initial database seed",
                        Timestamp = DateTime.UtcNow,
                        UpdatedBy = "Admin",
                        UpdatedByRole = "admin"
                    });
                }
                await context.SaveChangesAsync();
            }

            // 5. Seed Initial Transactions if empty
            if (!await context.Transactions.AnyAsync())
            {
                context.Transactions.Add(new Transaction
                {
                    TransactionId = "TX1001",
                    Date = DateTime.UtcNow.ToString("yyyy-MM-dd"),
                    ClientId = "CL1001",
                    ClientName = "Suresh Gupta",
                    DealerId = "dealer_demo_001",
                    DealerName = "Rajesh Sharma",
                    ScriptName = "NSE",
                    TransactionType = "BUY",
                    SharePrice = 1250.00m,
                    Quantity = 500,
                    Total = 625000.00m,
                    Status = "Completed",
                    CreatedAt = DateTime.UtcNow,
                    CreatedBy = "Admin"
                });
                await context.SaveChangesAsync();
            }
        }
    }
}
