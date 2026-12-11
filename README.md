# Archival Photo-to-Video Benchmark & Evaluation Suite

Free image to video AI with no daily cap: start with no sign-up, keep going on a free account. Every video comes with sound and no watermark.

An open, reproducible evaluation benchmark and validator suite for measuring facial identity preservation, vintage film-grain stability, artifact suppression, micro-expression realism, and synchronized ambient sound in historical portrait animation workflows on [Free Image to Video](https://freeimagetovideo.ai/).

## Companion Research Records

- **Elsevier Mendeley Data Archive (DOI `10.17632/hm2d7n3chr.1`)**: https://data.mendeley.com/datasets/hm2d7n3chr/1
- **Springer Nature protocols.io Reproducible Workflow**: https://www.protocols.io/view/reproducible-image-to-video-motion-prompting-and-m-kt85cwry7
- **OpenAPI 3.1.0 & MCP Discovery Contract**: https://github.com/EdwinaLucas/ai-video-mcp-openapi-spec

## Dataset Structure

- `data/archival-portrait-motion-taxonomy.csv` — 24 structured evaluation cases (`AP-001` through `AP-024`) covering 1890s daguerreotypes, cabinet cards, glass plates, 1940s monochrome prints, 1960s Kodachrome slides, 1970s Polaroids, and 1980s–1990s 35mm snapshots.
- `data/evaluation-rubric.json` — Formal 6-axis 1–5 scoring rubric (CC BY 4.0).
- `scripts/validate-dataset.mjs` — Zero-dependency CSV/JSON schema validator and coverage summary script.

## Run Locally

```bash
git clone https://github.com/EdwinaLucas/archival-photo-video-benchmark.git
cd archival-photo-video-benchmark
npm test
npm run validate
```

## Reference Workflow

Run test cases directly in the browser with [Free Image to Video](https://freeimagetovideo.ai/) (`https://freeimagetovideo.ai/video/animate-old-photos`) or discover available tools programmatically at `https://freeimagetovideo.ai/api/mcp`.
