using System.ComponentModel.DataAnnotations;

namespace ControleGastos.Api.Models
{
    public class Pessoa
    {
        public int Id { get; set; }

        [Required]
        [MaxLength(200)]
        public string Nome { get; set; }

        [Range(0, 120)]
        public int Idade { get; set; }

        // Relacionamento
        // Inicializada para evitar erro de validação automática do ASP.NET
        public List<Transacao> Transacoes { get; set; } = new List<Transacao>();
    }
}
