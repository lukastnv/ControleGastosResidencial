using System.ComponentModel.DataAnnotations;

namespace ControleGastos.Api.Models
{
    public enum TipoTransacao
    {
        Despesa,
        Receita
    }

    public class Transacao
    {
        public int Id { get; set; }

        [Required]
        [MaxLength(400)]
        public string Descricao { get; set; }

        [Range(0.01, double.MaxValue)]
        public decimal Valor { get; set; }

        public TipoTransacao Tipo { get; set; }

        // FK Pessoa
        public int PessoaId { get; set; }
        public Pessoa Pessoa { get; set; } = null!;

        // FK Categoria
        public int CategoriaId { get; set; }
        public Categoria Categoria { get; set; } = null!;
    }
}
