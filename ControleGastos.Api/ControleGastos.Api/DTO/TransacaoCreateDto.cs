using System.ComponentModel.DataAnnotations;
using ControleGastos.Api.Models;

public class TransacaoCreateDto
{
    [Required]
    [MaxLength(400)]
    public string Descricao { get; set; }

    [Range(0.01, double.MaxValue)]
    public decimal Valor { get; set; }

    public TipoTransacao Tipo { get; set; }

    public int PessoaId { get; set; }

    public int CategoriaId { get; set; }
}
