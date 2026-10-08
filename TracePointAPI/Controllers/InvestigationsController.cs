using Dapper;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.Sqlite;
using TracePointAPI.Data;
using TracePointAPI.Models;

namespace TracePointAPI.Controllers;

[ApiController]
[Route("api/investigations")]
public class InvestigationsController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly IConfiguration _config;

    public InvestigationsController(AppDbContext db, IConfiguration config)
    {
        _db = db;
        _config = config;
    }

    // EF Core: save a new investigation
    [HttpPost]
    public async Task<ActionResult<Investigation>> Create(CreateInvestigationDto dto)
    {
        if (await _db.Cases.FindAsync(dto.CaseID) is null)
            return BadRequest(new { error = "Case does not exist." });
        if (await _db.Suspects.FindAsync(dto.SuspectID) is null)
            return BadRequest(new { error = "Suspect does not exist." });

        var inv = new Investigation
        {
            CaseID = dto.CaseID,
            SuspectID = dto.SuspectID,
            Conclusion = dto.Conclusion.Trim(),
            DateStarted = DateTime.UtcNow
        };

        _db.Investigations.Add(inv);
        await _db.SaveChangesAsync();
        return Created($"/api/investigations/details", inv);
    }

    // Dapper: investigations joined with the suspect name
    [HttpGet("details")]
    public async Task<ActionResult<IEnumerable<InvestigationDetailDto>>> GetDetails()
    {
        const string sql = @"
            SELECT i.InvestigationID, s.Name AS SuspectName, i.Conclusion, i.DateStarted
            FROM Investigations i
            INNER JOIN Suspects s ON s.SuspectID = i.SuspectID
            ORDER BY i.DateStarted DESC";

        using var conn = new SqliteConnection(_config.GetConnectionString("Default"));
        var rows = await conn.QueryAsync<InvestigationDetailDto>(sql);
        return Ok(rows);
    }
}