using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ControleGastos.Api.Data;
using ControleGastos.Api.Models;

namespace ControleGastos.Api.Controllers
{
    /// <summary>
    /// Controller responsável pelo gerenciamento das categorias.
    /// Permite criação, listagem e consulta de totais por categoria.
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    public class CategoriaController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CategoriaController(AppDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// Retorna todas as categorias cadastradas.
        /// </summary>
        /// <returns>Lista de categorias</returns>
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Categoria>>> Get()
        {
            return await _context.Categorias.ToListAsync();
        }

        /// <summary>
        /// Cria uma nova categoria.
        /// </summary>
        /// <param name="categoria">Objeto categoria a ser criado</param>
        /// <returns>Categoria criada</returns>
        [HttpPost]
        public async Task<ActionResult<Categoria>> Post(Categoria categoria)
        {
            _context.Categorias.Add(categoria);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(Get), categoria);
        }

        /// <summary>
        /// Consulta os totais de receitas, despesas e saldo agrupados por categoria.
        /// A agregação é realizada em memória para evitar limitações do SQLite
        /// com operações de soma em campos do tipo decimal.
        /// </summary>
        /// <returns>
        /// Lista de categorias com seus respectivos totais,
        /// além do total geral consolidado.
        /// </returns>
        [HttpGet("totais")]
        public async Task<IActionResult> GetTotais()
        {
            // Carrega todas as transações com suas respectivas categorias
            var transacoes = await _context.Transacoes
                .Include(t => t.Categoria)
                .ToListAsync();

            // Agrupa as transações por categoria
            var categorias = transacoes
                .GroupBy(t => new { t.CategoriaId, t.Categoria.Descricao })
                .Select(g => new
                {
                    categoriaId = g.Key.CategoriaId,
                    descricao = g.Key.Descricao,
                    totalReceitas = g
                        .Where(t => t.Tipo == TipoTransacao.Receita)
                        .Sum(t => t.Valor),

                    totalDespesas = g
                        .Where(t => t.Tipo == TipoTransacao.Despesa)
                        .Sum(t => t.Valor),

                    saldo = g
                        .Where(t => t.Tipo == TipoTransacao.Receita)
                        .Sum(t => t.Valor)
                        -
                        g.Where(t => t.Tipo == TipoTransacao.Despesa)
                        .Sum(t => t.Valor)
                })
                .ToList();

            // Calcula os totais gerais consolidados
            var totalGeralReceitas = categorias.Sum(c => c.totalReceitas);
            var totalGeralDespesas = categorias.Sum(c => c.totalDespesas);

            return Ok(new
            {
                categorias,
                totalGeralReceitas,
                totalGeralDespesas,
                saldoGeral = totalGeralReceitas - totalGeralDespesas
            });
        }

    }
}
