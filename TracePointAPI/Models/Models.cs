using System.ComponentModel.DataAnnotations;

namespace TracePointAPI.Models;

public class Case
{
    public int CaseID { get; set; }
    public string CaseName { get; set; } = "";
    public string Description { get; set; } = "";
    public string Status { get; set; } = "OPEN";
}

public class Suspect
{
    public int SuspectID { get; set; }
    public string Name { get; set; } = "";
    public string Occupation { get; set; } = "";
    public string Description { get; set; } = "";
}

public class Evidence
{
    public int EvidenceID { get; set; }
    public string Title { get; set; } = "";
    public string Description { get; set; } = "";
    public string Location { get; set; } = "";
}

public class Investigation
{
    public int InvestigationID { get; set; }
    public int CaseID { get; set; }
    public int SuspectID { get; set; }
    public string Conclusion { get; set; } = "";
    public DateTime DateStarted { get; set; }
}

public class CreateInvestigationDto
{
    [Range(1, int.MaxValue)]
    public int CaseID { get; set; }

    [Range(1, int.MaxValue)]
    public int SuspectID { get; set; }

    [Required, MinLength(10), MaxLength(2000)]
    public string Conclusion { get; set; } = "";
}

public class InvestigationDetailDto
{
    public int InvestigationID { get; set; }
    public string SuspectName { get; set; } = "";
    public string Conclusion { get; set; } = "";
    public DateTime DateStarted { get; set; }
}
