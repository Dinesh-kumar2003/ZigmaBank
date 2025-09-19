using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ZigmaBankingAPI.Models
{
    [Table("ZigmaBankingAPI")]
    public class ZigmaBankingAPI
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public string Name { get; set; }

        [Required, EmailAddress]
        public string Email { get; set; }

        [Required]
        public string Phone { get; set; }

        [Required]
        public string Password { get; set; }

        [Required]
        public string TransactionPassword { get; set; }

        public DateTime? LastLogin { get; set; }
    }
}
