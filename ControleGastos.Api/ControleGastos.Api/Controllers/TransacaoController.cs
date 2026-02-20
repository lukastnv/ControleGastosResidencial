using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ControleGastos.Api.Data;
using ControleGastos.Api.Models;
using ControleGastos.Api.Dtos;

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
        public async Task<ActionResult<IEnumerable<TransacaoReadDto>>> Get()
        {
            var transacoes = await _context.Transacoes
                .Include(t => t.Pessoa)
                .Include(t => t.Categoria)
                .Select(t => new TransacaoReadDto
                {
                    Id = t.Id,
                    Descricao = t.Descricao,
                    Valor = t.Valor,
                    Tipo = t.Tipo.ToString(),
                    Pessoa = t.Pessoa.Nome,
                    Categoria = t.Categoria.Descricao
                })
                .ToListAsync();

            return Ok(transacoes);
        }

        // POST: api/transacao
        [HttpPost]
        public async Task<ActionResult<TransacaoReadDto>> Post(TransacaoCreateDto dto)
        {
            var pessoa = await _context.Pessoas.FindAsync(dto.PessoaId);
            if (pessoa == null)
                return BadRequest("Pessoa não encontrada.");

            var categoria = await _context.Categorias.FindAsync(dto.CategoriaId);
            if (categoria == null)
                return BadRequest("Categoria não encontrada.");

            // REGRA 1: menor de idade só pode despesa
            if (pessoa.Idade < 18 && dto.Tipo == TipoTransacao.Receita)
                return BadRequest("Menor de idade só pode registrar despesas.");

            // REGRA 2: validar finalidade da categoria
            if (categoria.Finalidade == FinalidadeCategoria.Despesa && dto.Tipo == TipoTransacao.Receita)
                return BadRequest("Categoria não permite receitas.");

            if (categoria.Finalidade == FinalidadeCategoria.Receita && dto.Tipo == TipoTransacao.Despesa)
                return BadRequest("Categoria não permite despesas.");

            var transacao = new Transacao
            {
                Descricao = dto.Descricao,
                Valor = dto.Valor,
                Tipo = dto.Tipo,
                PessoaId = dto.PessoaId,
                CategoriaId = dto.CategoriaId
            };

            _context.Transacoes.Add(transacao);
            await _context.SaveChangesAsync();

            var result = new TransacaoReadDto
            {
                Id = transacao.Id,
                Descricao = transacao.Descricao,
                Valor = transacao.Valor,
                Tipo = transacao.Tipo.ToString(),
                Pessoa = pessoa.Nome,
                Categoria = categoria.Descricao
            };

            return CreatedAtAction(nameof(Get), new { id = transacao.Id }, result);
        }
    }
}
