using MeeraAssociates.API.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace MeeraAssociates.API.Data
{
    public class ApplicationDbContext : IdentityDbContext<ApplicationUser>
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<Dealer> Dealers { get; set; } = null!;
        public DbSet<Client> Clients { get; set; } = null!;
        public DbSet<ClientUpdateHistory> ClientUpdateHistories { get; set; } = null!;
        public DbSet<Transaction> Transactions { get; set; } = null!;
        public DbSet<Notification> Notifications { get; set; } = null!;
        public DbSet<AuditLog> AuditLogs { get; set; } = null!;
        public DbSet<SystemSetting> SystemSettings { get; set; } = null!;

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            // Indexes
            builder.Entity<Dealer>()
                .HasIndex(d => d.DealerId)
                .IsUnique();

            builder.Entity<Dealer>()
                .HasIndex(d => d.Username)
                .IsUnique();

            builder.Entity<Dealer>()
                .HasIndex(d => d.Email)
                .IsUnique();

            builder.Entity<Client>()
                .HasIndex(c => c.ClientId)
                .IsUnique();

            builder.Entity<Client>()
                .HasIndex(c => c.AssignedDealerId);

            builder.Entity<Client>()
                .HasIndex(c => c.Status);

            builder.Entity<Client>()
                .HasIndex(c => c.ScriptName);

            builder.Entity<Client>()
                .HasIndex(c => c.CreatedAt);

            builder.Entity<Transaction>()
                .HasIndex(t => t.TransactionId)
                .IsUnique();

            builder.Entity<Transaction>()
                .HasIndex(t => t.DealerId);

            builder.Entity<Transaction>()
                .HasIndex(t => t.ClientId);

            builder.Entity<Transaction>()
                .HasIndex(t => t.Status);

            builder.Entity<Notification>()
                .HasIndex(n => n.RecipientUserId);

            // Relationships
            builder.Entity<Client>()
                .HasOne(c => c.AssignedDealer)
                .WithMany(d => d.Clients)
                .HasForeignKey(c => c.AssignedDealerId)
                .OnDelete(DeleteBehavior.SetNull);

            builder.Entity<Transaction>()
                .HasOne(t => t.Dealer)
                .WithMany(d => d.Transactions)
                .HasForeignKey(t => t.DealerId)
                .OnDelete(DeleteBehavior.Restrict);

            builder.Entity<ClientUpdateHistory>()
                .HasOne(h => h.Client)
                .WithMany(c => c.Updates)
                .HasForeignKey(h => h.ClientId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}
