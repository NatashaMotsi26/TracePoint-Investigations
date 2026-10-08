using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TracePointAPI.Data;
using TracePointAPI.Models;

namespace TracePointAPI.Controllers;

[ApiController]
[Route("api/suspects")]
public class SuspectsController : ControllerBase
{
    private readonly AppDbContext _db;
    public SuspectsController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Suspect>>> GetAll() =>
        await _db.Suspects.AsNoTracking().ToListAsync();

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Suspect>> GetById(int id)
    {
        var s = await _db.Suspects.FindAsync(id);
        return s is null ? NotFound() : s;
    }
}