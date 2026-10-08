# TracePoint Investigations: Operation Digital Detective

**Student:** Natasha Motsi
**Student number:** 202506442
**Course:** NWED622 Web Development II

## Description
A full-stack investigation system for the fictional company TracePoint Investigations. An investigator views the case "The Missing Prototype", reviews the suspects and evidence, examines individual evidence, selects a suspect, writes a conclusion and submits the investigation, which is stored in the database.

## Technologies
- ASP.NET Core 10 Web API (controllers, attribute routing)
- Entity Framework Core 10 with SQLite
- Dapper (one query: investigations joined with the suspect name)
- React (Vite) with React Router
- xUnit and WebApplicationFactory (integration tests)
- Vitest and React Testing Library (unit tests)

## API endpoints
| Method | Route | Purpose |
|---|---|---|
| GET | /api/cases | List cases |
| GET | /api/cases/{id:int} | Get one case |
| GET | /api/suspects | List suspects |
| GET | /api/suspects/{id:int} | Get one suspect |
| GET | /api/evidence | List evidence |
| GET | /api/evidence/{id:int} | Get one piece of evidence (routing constraint) |
| POST | /api/investigations | Save an investigation (EF Core) |
| GET | /api/investigations/details | Investigations with suspect name (Dapper) |

## Database setup
SQLite is used. The database is created and seeded automatically when the API starts (EF Core migrations plus seed data).
To create it manually: `cd TracePointAPI` then `dotnet ef database update`.
A ready-made copy is in `Database/tracepoint.db` and the SQL script is in `Database/schema.sql`.

## Running the API
```
cd TracePointAPI
dotnet run --urls http://localhost:5080
```

## Running React
```
cd TracePointClient
npm install
npm run dev
```
Open http://localhost:5173 (the API must be running on port 5080).

## Testing
- React unit tests: `cd TracePointClient` then `npm test`
- API integration tests: `cd TracePointAPI.Tests` then `dotnet test` (stop the API first)