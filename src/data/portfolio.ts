export const hero = {
  headline: 'Systems fail at the handoffs. I build the handoffs.',
  subline:
    'Pipelines, integrations, and delivery platforms that move data and code between systems without losing anything on the way.',
  titleLine: 'Jonathan Ziesmer · Software Engineer · Python, AWS, Data Platforms',
} as const;

export const experience = [
  {
    org: 'Point Loma Nazarene University',
    title: 'Software Engineer',
    meta: 'Jan 2026 to present · Remote',
    bullets: [
      {
        label: 'Workday integrations',
        text: 'Two daily integrations (Studio and EIB) moving 3,000+ student records per run to a State of California compliance endpoint and a 90+ field Pathify feed. Replaced manual exports; zero failed runs to date.',
      },
      {
        label: 'Delivery platform',
        text: 'Led BitBucket-to-GitHub consolidation (8 repos) and standardized deployment across 30+ org repos with one reusable GitHub Actions workflow, AWS OIDC instead of long-lived keys, and required PR and production approvals.',
      },
      {
        label: 'Release safety',
        text: 'CI-gated unit and integration tests for three previously untested services (Python, Java). Failing tests block deploys.',
      },
      {
        label: 'Team enablement',
        text: "Designed and taught the team's agentic AI workflow (spec, plan, build, review, fix) in Cursor.",
      },
    ],
  },
  {
    org: 'CampLife',
    title: 'Software Engineer',
    meta: 'Aug 2021 to Jun 2025 · Remote · multi-tenant SaaS, 600+ clients',
    bullets: [
      {
        label: 'Onboarding pipeline',
        text: 'Python ETL on AWS Lambda and Glue taking inconsistent legacy exports into production Postgres. Onboarding from 3-5 days to 4-6 hours, 99%+ accuracy across 180+ clients, 70% fewer import support tickets. Became the standard onboarding path.',
      },
      {
        label: 'Scaling the pipeline',
        text: 'Moved heavy processing from Lambda to Glue to handle 1M+ record files.',
      },
      {
        label: 'Cross-functional stability',
        text: 'Led a team resolving issues across schemas, APIs, payment integrations, and UI.',
      },
      {
        label: 'Data to decisions',
        text: 'Occupancy analysis (Python) that drove a rules-engine feature launch and industry reports presented with the CEO and COO at CampEx 2024.',
      },
    ],
  },
] as const;

export const caseStudies = [
  {
    title: 'Finish Line Photo Extractor',
    note: 'Contract build for an event company.',
    parts: [
      {
        label: 'Boundary',
        text: 'Race results and finish-line video share no clock. A frame is only useful if the pipeline can place it on the result timeline.',
      },
      {
        label: 'Constraints',
        text: 'The company was paying ~$2,000 per race for finish-line photography. The replacement had to be cheap enough to run without a photographer on site. An operator uploads the video and the results, then marks the first finish in the video. Uploads go up to ~50 GiB in the browser and ~100 GiB on the server. Workers use 200 GiB of ephemeral disk. ffmpeg at that size is the wrong fit for Lambda.',
      },
      {
        label: 'Decision',
        text: 'Operator-marked anchor plus relative time deltas. first_finish_timestamp is the mark in the video. Each result’s video time is that anchor plus (this finish minus the earliest finish). The default window is ±2 seconds. Invalid CSV rows go to summary.csv and do not abort the batch. Heavy ffmpeg work runs on Step Functions over ECS Fargate (not Lambda). Python and ffmpeg run in the container. Overlapping windows merge, a spliced reel is cut from the source, and each bib gets a short clip plus evenly spaced JPEGs (default 10, configurable up to 120). Batched Map workers default to concurrency 16, with Fargate Spot on that phase. Partial-success semantics: a failed segment can skip only the overlapping bibs, so one corrupt segment does not fail the race.',
      },
      {
        label: 'Result',
        text: '1TB+ of video, 35 races, ~70,000 photos. Per-race cost went from ~$2,000 to ~$20.',
      },
      {
        label: "What I'd change",
        text: 'The project file names the next cut: runtime toward ~20 minutes for a 100GB video. The pipeline is already in production use. Further build was limited by the client’s time and money.',
      },
    ],
  },
  {
    title: 'CampLife onboarding ETL',
    note: '',
    parts: [
      {
        label: 'Boundary',
        text: 'Legacy exports have to land in one production Postgres schema without breaking client accounts that are already live. TODO: source-system count. The project file lists paper ledgers, Newbook, RMS, and custom spreadsheets, and does not give a count.',
      },
      {
        label: 'Constraints',
        text: 'CampLife was onboarding 15+ parks a month. A manual import took 3-5 days. CSV exports disagreed on column names, date formats, duplicate people, and reservation dates (checkout before check-in). A bad load could damage an existing account.',
      },
      {
        label: 'Decision',
        text: 'Multi-stage validation with row-level error reports, plus a dry-run mode. Schema detection maps source headers (Guest Name, Customer, Renter) onto required fields. Type checks and business rules follow: date format, reservation order, site numbers that exist in that park’s inventory, required fields present. Failures go back to the onboarding team with row numbers. Dry-run previews the transform before the production write. Dedup is a fuzzy match on name, email, and phone together, using Levenshtein distance on names (John Smith, J. Smith, Smith, John). One field is not enough. Two accounts can share a phone and still be different people. Lambda ran the whole pipeline until a 1M+ record file timed out. Heavy validation and transformation moved to Glue. Lambda stayed on to start the job, monitor it, and route the result. The hardest bug looked like a dedup miss: two accounts shared a phone and differed on email, and the matcher rejected that. The emails were also corrupt. The file was ISO-8859-1, Python read the wrong encoding, and characters such as é and ñ were mangled through the dataset. Encoding detection now forces a UTF-8 conversion before dedup, and a shared phone with different emails is treated as legitimate.',
      },
      {
        label: 'Result',
        text: 'Onboarding went from 3-5 days to 4-6 hours, at 99%+ accuracy across 180+ clients. Accuracy was measured by post-import checks: sums and row counts against the source, and samples of 50-100 records checked with the onboarding team. Import support tickets fell 70%. The pipeline became the standard onboarding path.',
      },
      {
        label: "What I'd change",
        text: 'Add automated integration tests earlier. Most issues showed up in production first. A web UI for pipeline status was scoped, then tabled at the team lead’s request. Email reports covered that gap.',
      },
    ],
  },
  {
    title: 'Ritmo or Knowledge Graph',
    note: 'Open. Ritmo has no project file and no architecture diagram, so this case study does not choose it and does not describe a Ritmo design. The hero image is a placeholder. The Knowledge Graph decision is the one that exists today.',
    parts: [
      {
        label: 'Boundary',
        text: 'Source notes are not a system of record until a claim passes review. The handoff is that promotion step: draft in, curated knowledge out.',
      },
      {
        label: 'Constraints',
        text: 'The store is sized for a personal, small corpus. The same term can mean different things, and claims have to stay attributable when authors disagree. v1 is a CLI a person or an external agent can drive. Ingest is deterministic parsing into Source records. There is no in-app LLM. A web UI is outside v1.',
      },
      {
        label: 'Decision',
        text: 'Postgres + recursive CTEs + pgvector, instead of a graph DB. PostgreSQL 16 holds the graph. Recursive CTEs answer N-hop claim queries. pgvector handles semantic search and near-duplicate claims. Neo4j was the alternative, and it is deferred: extra operations, not needed until interactive multi-hop exploration is the primary interface. The other half of the decision is a draft-then-approve review gate. Claims enter as drafts. The review queue approves or rejects them before they count as curated knowledge. The code is four packages: kg-core (Pydantic domain, no I/O), kg-store (SQLAlchemy and Alembic), kg-ingest, and kg-cli (Typer). Scoped concepts keep one surface term from collapsing into a single definition.',
      },
      {
        label: 'Result',
        text: 'The v1 CLI surface is wrapping up on a local store. 4 packages, ~1,160 automated tests (526 unit, 634 integration against Docker Postgres), 24 Alembic migrations, 19 Postgres tables, 60+ CLI commands, 9 user stories, and 93 acceptance criteria.',
      },
      {
        label: "What I'd change",
        text: 'Ship the UI on the same core. Revisit a graph database only if interactive multi-hop exploration becomes the main way people use the store. Ritmo stays open until a project file exists.',
      },
    ],
  },
] as const;

export const principles = [
  {
    label: 'Check data at the door.',
    text: "Bad input caught at import costs minutes. Caught in production, it costs a support ticket and a client's trust.",
  },
  {
    label: 'Design for the bad run.',
    text: "One corrupt segment shouldn't sink a whole job. Fail small and report clearly.",
  },
  {
    label: 'Gates over heroics.',
    text: "Quality shouldn't depend on someone remembering. Tests block deploys; production needs an approval.",
  },
] as const;

export const closing = {
  line: 'Systems fail at the handoffs. I build the handoffs.',
} as const;
