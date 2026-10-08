using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using TracePointAPI.Data;
using Xunit;

public class TestFactory : WebApplicationFactory<Program>
{
    // A throwaway database file, so tests never touch your real tracepoint.db
    private readonly string _dbPath = Path.Combine(Path.GetTempPath(), $"tracepoint_test_{Guid.NewGuid()}.db");

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.ConfigureAppConfiguration((_, config) =>
        {
            config.AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["ConnectionStrings:Default"] = $"Data Source={_dbPath}"
            });
        });
    }

    protected override void Dispose(bool disposing)
    {
        base.Dispose(disposing);
        SqliteConnection.ClearAllPools();
        if (File.Exists(_dbPath)) File.Delete(_dbPath);
    }
}

public class InvestigationApiTests : IClassFixture<TestFactory>
{
    private readonly TestFactory _factory;
    public InvestigationApiTests(TestFactory f) => _factory = f;

    [Fact]
    public async Task Post_ValidInvestigation_IsStoredInDatabase()
    {
        var client = _factory.CreateClient();
        var body = new { caseID = 1, suspectID = 2, conclusion = "Jamie's card was used at 23:41." };

        var response = await client.PostAsJsonAsync("/api/investigations", body);

        Assert.Equal(HttpStatusCode.Created, response.StatusCode);

        using var scope = _factory.Services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
        Assert.Single(db.Investigations.Where(i => i.SuspectID == 2));
    }

    [Fact]
    public async Task Post_InvalidSuspect_ReturnsBadRequest()
    {
        var client = _factory.CreateClient();
        var response = await client.PostAsJsonAsync("/api/investigations",
            new { caseID = 1, suspectID = 99, conclusion = "Some valid conclusion text." });
        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task Get_EvidenceWithNonIntegerId_Returns404()
    {
        var response = await _factory.CreateClient().GetAsync("/api/evidence/abc");
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }

    [Fact]
    public async Task Get_Details_ReturnsSuspectName_UsingDapper()
    {
        var client = _factory.CreateClient();
        await client.PostAsJsonAsync("/api/investigations",
            new { caseID = 1, suspectID = 1, conclusion = "Alex wrote the prototype software." });

        var rows = await client.GetFromJsonAsync<List<System.Text.Json.JsonElement>>("/api/investigations/details");

        Assert.NotNull(rows);
        Assert.Contains(rows!, r => r.GetProperty("suspectName").GetString() == "Alex Morgan");
    }
}