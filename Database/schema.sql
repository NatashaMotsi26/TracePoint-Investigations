CREATE TABLE IF NOT EXISTS "__EFMigrationsHistory" (
    "MigrationId" TEXT NOT NULL CONSTRAINT "PK___EFMigrationsHistory" PRIMARY KEY,
    "ProductVersion" TEXT NOT NULL
);

BEGIN TRANSACTION;
CREATE TABLE "Cases" (
    "CaseID" INTEGER NOT NULL CONSTRAINT "PK_Cases" PRIMARY KEY AUTOINCREMENT,
    "CaseName" TEXT NOT NULL,
    "Description" TEXT NOT NULL,
    "Status" TEXT NOT NULL
);

CREATE TABLE "Evidence" (
    "EvidenceID" INTEGER NOT NULL CONSTRAINT "PK_Evidence" PRIMARY KEY AUTOINCREMENT,
    "Title" TEXT NOT NULL,
    "Description" TEXT NOT NULL,
    "Location" TEXT NOT NULL
);

CREATE TABLE "Suspects" (
    "SuspectID" INTEGER NOT NULL CONSTRAINT "PK_Suspects" PRIMARY KEY AUTOINCREMENT,
    "Name" TEXT NOT NULL,
    "Occupation" TEXT NOT NULL,
    "Description" TEXT NOT NULL
);

CREATE TABLE "Investigations" (
    "InvestigationID" INTEGER NOT NULL CONSTRAINT "PK_Investigations" PRIMARY KEY AUTOINCREMENT,
    "CaseID" INTEGER NOT NULL,
    "SuspectID" INTEGER NOT NULL,
    "Conclusion" TEXT NOT NULL,
    "DateStarted" TEXT NOT NULL,
    CONSTRAINT "FK_Investigations_Cases_CaseID" FOREIGN KEY ("CaseID") REFERENCES "Cases" ("CaseID") ON DELETE CASCADE,
    CONSTRAINT "FK_Investigations_Suspects_SuspectID" FOREIGN KEY ("SuspectID") REFERENCES "Suspects" ("SuspectID") ON DELETE CASCADE
);

INSERT INTO "Cases" ("CaseID", "CaseName", "Description", "Status")
VALUES (1, 'The Missing Prototype', 'A technology company has reported that an experimental prototype disappeared from its research laboratory between 22:00 and 00:00. Only three employees had legitimate access to the area.', 'OPEN');
SELECT changes();


INSERT INTO "Evidence" ("EvidenceID", "Description", "Location", "Title")
VALUES (1, 'Jamie Smith''s access card was used to enter the research laboratory at 23:41.', 'Security Office', 'Security Access Log');
SELECT changes();

INSERT INTO "Evidence" ("EvidenceID", "Description", "Location", "Title")
VALUES (2, 'CCTV footage shows a person entering the laboratory at approximately 23:43. The person''s face cannot be clearly identified.', 'Research Laboratory', 'CCTV Report');
SELECT changes();

INSERT INTO "Evidence" ("EvidenceID", "Description", "Location", "Title")
VALUES (3, 'A partial fingerprint was found on the prototype storage cabinet. The fingerprint belongs to a person who regularly works in the laboratory.', 'Research Laboratory', 'Fingerprint Report');
SELECT changes();

INSERT INTO "Evidence" ("EvidenceID", "Description", "Location", "Title")
VALUES (4, 'An email sent shortly before the incident states: "The prototype must be moved before tomorrow''s demonstration."', 'Archive Room', 'Email Message');
SELECT changes();

INSERT INTO "Evidence" ("EvidenceID", "Description", "Location", "Title")
VALUES (5, 'A photograph taken after the incident shows that the prototype cabinet was open and the laboratory lights were switched off.', 'Research Laboratory', 'Photograph');
SELECT changes();


INSERT INTO "Suspects" ("SuspectID", "Description", "Name", "Occupation")
VALUES (1, 'Alex developed the software used by the prototype and had access to the laboratory.', 'Alex Morgan', 'Software Developer');
SELECT changes();

INSERT INTO "Suspects" ("SuspectID", "Description", "Name", "Occupation")
VALUES (2, 'Jamie was responsible for security at the building on the night of the incident.', 'Jamie Smith', 'Security Officer');
SELECT changes();

INSERT INTO "Suspects" ("SuspectID", "Description", "Name", "Occupation")
VALUES (3, 'Taylor worked with the research team and had access to the laboratory during working hours.', 'Taylor Williams', 'Research Assistant');
SELECT changes();


CREATE INDEX "IX_Investigations_CaseID" ON "Investigations" ("CaseID");

CREATE INDEX "IX_Investigations_SuspectID" ON "Investigations" ("SuspectID");

INSERT INTO "__EFMigrationsHistory" ("MigrationId", "ProductVersion")
VALUES ('20261007190325_InitialCreate', '10.0.0');

COMMIT;

