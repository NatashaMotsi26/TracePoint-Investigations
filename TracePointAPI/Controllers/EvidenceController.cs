using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TracePointAPI.Data;
using TracePointAPI.Models;

namespace TracePointAPI.Controllers;

[ApiController]
[Route("api/evidence")]
public class EvidenceController : ControllerBase
{
    private readonly AppDbContext _db;
    public EvidenceController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Evidence>>> GetAll() =>
        await _db.Evidence.AsNoTracking().ToListAsync();

    // {id:int} is the routing constraint
    [HttpGet("{id:int}")]
    public async Task<ActionResult<Evidence>> GetById(int id)
    {
        var e = await _db.Evidence.FindAsync(id);
        return e is null ? NotFound() : e;
    }
}