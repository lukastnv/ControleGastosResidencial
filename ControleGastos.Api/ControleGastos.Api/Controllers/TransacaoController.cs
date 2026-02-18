using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ControleGastos.Api.Data;
using ControleGastos.Api.Models;

namespace ControleGastos.Api.Controllers
{
    /// <summary>
    /// Controller responsável pelo gerenciamento das transações.
    /// Contém validações de regras de negócio conforme especificado no teste técnico.
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    public class TransacaoController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TransacaoController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/transacao
        [HttpGet]
        public async Task<ActionResult> Get()
        {
            var transacoes = await _context.Transacoes
                .Include(t => t.Pessoa)
                .Include(t => t.Categoria)
                .Select(t => new
                {
                    t.Id,
                    t.Descricao,
                    t.Valor,
                    Tipo = t.Tipo.ToString(),
                    Pessoa = t.Pessoa.Nome,
                    Categoria = t.Categoria.Descricao
                })
                .ToListAsync();

            return Ok(transacoes);
        }

        // POST: api/transacao
        [HttpPost]
        public async Task<ActionResult> Post(Transacao transacao)
        {
            var pessoa = await _context.Pessoas.FindAsync(transacao.PessoaId);
            if (pessoa == null)
                return BadRequest("Pessoa não encontrada.");

            var categoria = await _context.Categorias.FindAsync(transacao.CategoriaId);
            if (categoria == null)
                return BadRequest("Categoria não encontrada.");

            // REGRA 1: menor de idade só pode despesa
            if (pessoa.Idade < 18 && transacao.Tipo == TipoTransacao.Receita)
                return BadRequest("Menor de idade só pode registrar despesas.");

            // REGRA 2: validar finalidade da categoria
            if (categoria.Finalidade == FinalidadeCategoria.Despesa && transacao.Tipo == TipoTransacao.Receita)
                return BadRequest("Categoria não permite receitas.");

            if (categoria.Finalidade == FinalidadeCategoria.Receita && transacao.Tipo == TipoTransacao.Despesa)
                return BadRequest("Categoria não permite despesas.");

            _context.Transacoes.Add(transacao);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                transacao.Id,
                transacao.Descricao,
                transacao.Valor,
                transacao.Tipo,
                transacao.PessoaId,
                transacao.CategoriaId
            });
        }
    }
}
