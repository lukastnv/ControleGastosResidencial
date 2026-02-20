namespace ControleGastos.Api.Dtos
{
    public class TransacaoReadDto
    {
        public int Id { get; set; }
        public string Descricao { get; set; }
        public decimal Valor { get; set; }
        public string Tipo { get; set; }
        public string Pessoa { get; set; }
        public string Categoria { get; set; }
    }
}
