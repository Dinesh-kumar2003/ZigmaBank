using Microsoft.EntityFrameworkCore;
using ZigmaBankingAPI.Models;

namespace ZigmaBankingAPI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Models.ZigmaBankingAPI> Users { get; set; }

    }
}

