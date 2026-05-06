# Legal Operations Control Room

Static portfolio demo for Ben Ginsberg's Legal Operations Paralegal application materials. The page is intentionally low-tech: plain HTML, CSS, and vanilla JavaScript, with public brand context from the MPRBrands website and fictional operational data. It uses no logos, confidential facts, or company-specific claims.

## What the Demo Shows

The dashboard presents a lean legal operations control room for tracking intake, matter tasks, contract renewal windows, compliance calendar placeholders, IP deadline placeholders, litigation support, outside counsel spend, and repeat-request patterns across public brand/workstream labels: The Good Feet Store, Dr.'s Own, ING Source, Stretch*d, and Compression Health. It emphasizes practical legal operations discipline: making legal work visible, owned, deadline-aware, and ready for attorney review.

## Role Mapping

- Intake: captures requests with owner, source, status, urgency, and next step.
- Deadline visibility: surfaces overdue items and upcoming deadlines across workstreams.
- Matter ownership: assigns each item to a responsible owner with a clear escalation path.
- Contract and compliance tracking: keeps renewal windows and regulatory placeholders reportable without implying legal advice.
- Outside counsel coordination: summarizes invoice review and budget variance follow-up.
- Standardization: identifies recurring requests that could become checklists, templates, or playbook entries.

## Local Preview

Open `index.html` directly in a browser, or serve the directory with any static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Verification

Run the lightweight static acceptance check:

```bash
node verify-static.js
```

## GitHub Pages

This is GitHub Pages ready. The required entry point is `index.html`, and all assets are local files in the same directory.
