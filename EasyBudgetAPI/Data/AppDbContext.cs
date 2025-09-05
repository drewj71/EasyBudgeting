using EasyBudgetAPI.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace EasyBudgetAPI.Data
{
    public class AppDbContext : IdentityDbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<UserPlaidAccount> UserPlaidAccounts => Set<UserPlaidAccount>();
        public DbSet<PlaidAccount> PlaidAccounts => Set<PlaidAccount>();
        public DbSet<Transaction> Transactions => Set<Transaction>();
        public DbSet<TransactionCategory> TransactionCategory => Set<TransactionCategory>();
    }
}
