# jonathanziesmer-site

Single-page portfolio. Astro, Tailwind, TypeScript. Static output on the Cloudflare adapter.

The page is the portfolio brief: hero, 01 Experience, 02 Case studies, 03 Principles, closing. No contact form. No running, coaching, race directing, or USATF content.

## Resume

Link the PDF copied from the career repo `generated/resume-senior.pdf`. Until that file exists, the resume control points at the on-page TODO, not `public/resume.pdf`.

## Diagram

`src/components/ShardDiagram.astro` assembles shards, then snaps edges in last. `prefers-reduced-motion` shows the finished frame. Drop the Ritmo drawing at `public/diagrams/ritmo.png` (webp, jpg, or svg also work). Optional edges: `public/diagrams/ritmo-edges.svg`.

## Validation

`npm run build` must pass (`astro check` and `astro build`).
