using System.ComponentModel.DataAnnotations;

namespace ControleGastos.Api.Models
{
    public enum FinalidadeCategoria
    {
        Despesa,
        Receita,
        Ambas
    }

    public class Categoria
    {
        public int Id { get; set; }

        [Required]
        [MaxLength(400)]
        public string Descricao { get; set; }

        public FinalidadeCategoria Finalidade { get; set; }
    }
}
