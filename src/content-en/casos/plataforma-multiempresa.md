---
titulo: "Multi-company platform and its earlier attempt"
# Page and preview title: with « | Matías Ariel Ormeño» it has to stay at 60 characters or fewer (same key as the Spanish file).
tituloPagina: "Multi-company platform"
resumen: "A first system to replace the management one was put on hold; then, a platform where each company sees only its own data and management sees the whole."
caminos: [tecnico]
orden: 5
estado: publicado
resultadoCorto: "First attempt on hold, never used; platform with nine modules, not yet in production."
contexto: "Private security company in San Juan, Argentina"
rol: "Design, development and verification"
autoria:
  yo: "I proposed the replacement and defined the feasibility tests and what had to be met to call them good. Then I defined with management what the platform had to solve, designed the architecture and verify each delivery with tests. I decided that isolation between companies is enforced by the database and not only by the code (PostgreSQL row-level security), and I proved it with tests that try to read another company’s data."
  verificacion: "In the first attempt, the migration passed 275 of 275 reconciliation checks and CAEs (electronic invoice authorization codes) were obtained in ARCA’s (Argentina’s tax authority) test environment. The platform has automated tests, mutation tests (rules are broken on purpose to check that some test catches it), invariants and documented architecture decisions; it is developed with fictitious data."
---

## Problem

The company manages several companies and joint ventures, each handled separately, with an old, limited and closed management system. I proposed replacing it on my own initiative: nobody asked me to. It was a big risk: if the new system did not keep the data, did not isolate each company from the others or did not issue invoices, it was useless. The work later continued on a multi-company platform, requested by general management to bring everything together in one place.

## First attempt: replacing the system (on hold)

- **First, three feasibility tests**, before writing the system: that the data migration would reconcile, that each company would be isolated from the others, and that electronic invoicing would work in ARCA's test environment (homologation). The three gave a favorable result.
- **Then, a multi-company system** with a payroll engine, data migration from the previous system, electronic invoicing and local AI to query the data. Technologies: TypeScript and PostgreSQL; Python for the migration.
- I started it in the first half of 2026 and it was put on hold without ever going into use.

## The multi-company platform (no production)

- Technologies: strict TypeScript, Node.js for the API, a web app and PostgreSQL, with Row-Level Security so that each entity can read only its own data.
- Each entity sees only its own data and management sees the whole.
- Nine modules: core, organization, accounting (general ledger), treasury, Argentine taxes, compliance, operations, sales and shared services. Plus an API and a web app.

## How it is verified

- A single command runs the whole check: secrets scan, formatting, types, automated tests, invariants (conditions that must always hold), build and dependency audit. It runs in containers, with its own PostgreSQL database.
- A dedicated set of tests checks that one entity cannot read another entity's data.
- Mutation tests: a rule is broken on purpose in a copy of the code and some test must fail. They run separately, at the close of each stage.
- The API has a written contract (OpenAPI), a versioned baseline, and tests that check that every response complies with it and that a change does not break it.
- The architecture decisions are documented: 33 so far.
- The platform is developed with fictitious data.

## Status

The first attempt is on hold and the platform is its continuation: under local development, with fictitious data. No production, no cloud and not yet used by the company.

It is described as a reference: because it is a company system, no screenshots, links or data are shown.

## What I learned

Midway through the first attempt I noticed that most of the recent decisions were technical rather than product decisions: there was no plan for what to build and when to call something finished. I put together a master plan with versions and a definition of done for each.
