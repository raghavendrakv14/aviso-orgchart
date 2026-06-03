# Aviso Org Chart Agent — UI Screenshots

Design-inspiration snapshots of the prototype, captured 2026-06-02 from the Next.js 16 dev build with mock data. Shareable as-is.

**Viewport:** 1440×900 (Contact 360 pages captured at 1440×1800 so the long page is visible end-to-end).
**Stack:** Next.js 16.2.3 · React 19 · Tailwind v4 · @xyflow/react · framer-motion · dagre.

## Index

| # | File | What it shows |
|---|---|---|
| 01 | `01-dashboard.png` | Accounts dashboard — 6 tracked accounts, pending-updates banner, search + filter chips |
| 02 | `02-orgchart-nvidia.png` | NVIDIA org chart — full hierarchy, stats bar, filter bar, legend, toolbar |
| 03 | `03-orgchart-microsoft.png` | Microsoft org chart — multi-level reporting tree |
| 04 | `04-orgchart-openai.png` | OpenAI org chart |
| 05 | `05-orgchart-anthropic.png` | Anthropic org chart |
| 06 | `06-orgchart-netapp.png` | NetApp org chart |
| 07 | `07-orgchart-lenovo.png` | Lenovo org chart |
| 08 | `08-contact360-jensen-huang.png` | Contact 360 — DISC behavioral radar, sentiment trend, interaction history, LinkedIn intel, AI recommendations |
| 09 | `09-contact360-colette-kress.png` | Contact 360 (CFO variant) |
| 10 | `10-contact360-satya-nadella.png` | Contact 360 (Microsoft) |
| 11 | `11-contact360-sam-altman.png` | Contact 360 (OpenAI) |
| 12 | `12-miki-assistant.png` | MIKI AI chat — intro, suggestion chips, prompt rail |
| 13 | `13-orgchart-with-side-panel.png` | Org chart + sliding Contact Details side panel (sentiment sparkline, roles, activity, Email / Ask MIKI / View Full Profile) |
| 14 | `14-orgchart-list-view.png` | Org chart in tabular/list view — sortable columns for roles, sentiment, touches, reporting confidence |
| 15 | `15-side-panel-enriched.png` | Enriched side panel — engagement grade badge, DISC chip, interaction metrics row, seller connections, Draft Email + Contact 360 CTAs |
| 16 | `16-contact360-with-grade.png` | Contact 360 full page — engagement grade badge "for this account" added to ProfileHeader |
| 17 | `17-contact360-agent-panel.png` | Contact 360 Agent inline in side panel — 6-step progress animation mid-run, collapsible sections |
| 18 | `18-buying-committee-overlay.png` | Committee view mode — coverage grid (2/5 roles filled), org chart with purple committee badges, AI Recommendations CTA |
| 19 | `19-committee-view-mode.png` | Committee view mode (alternate capture) |
| 20 | `20-miki-draft-email.png` | MIKI Draft Email flow — DISC-tuned draft seeded from contact context, Send/Edit/View profile chips |
| 21 | `21-miki-crm-writeback.png` | MIKI CRM write-back — accept recommendation → 3-step agent run → ✅ Role updated in CRM confirmation |

## PRD v0.5 additions (screens 15–21)

- **Phase L** — Enriched side panel: engagement grade badge (A–D), DISC chip in header, interaction metrics row (5 stats), seller connections list, open deals list, 90d engagement sparkline, LinkedIn snapshot
- **Phase M** — Contact 360 Agent panel inline in side panel: 6-step animated progress, 5 collapsible sections (DISC, Sentiment, Interactions, LinkedIn, AI Recs), Refresh button
- **Phase N** — Buying committee toggle: "Committee" button in toolbar dims non-committee nodes, shows dashed boundary SVG overlay
- **Phase O** — Committee view mode (3rd tab): filtered org chart + coverage grid (5 roles × filled/missing) + AI Recommendations CTA
- **Phase P** — `RecommendationCard` with Accept / Edit-role / Reject; MIKI Draft Email (3-turn DISC-tuned flow); MIKI CRM write-back (3-step agent → ✅ Role updated in CRM)

## Notes for the team

- Color system uses CSS variables: `--color-primary` (navy `#1F3864`), `--color-bg`, `--color-border`, `--color-text-muted`. Defined in `app/globals.css`.
- Emotion colors: green (positive), amber (neutral), orange (cooling), red (negative).
- Role pill colors: Champion (green), Econ. Buyer (blue), Blocker (red), Influencer (purple), User (sky), Coach (amber).
- Reporting confidence is encoded as edge style: solid (Confirmed), dashed (Likely), dotted (Unlikely).
- DISC quadrants in Contact 360 visualize a 4-axis behavioral profile alongside a 6-point sentiment trend sparkline.
- The Contact Details side panel uses a framer-motion spring slide-in keyed by contact id, so navigating between contacts re-animates.

## Reproducing the screenshots

```bash
# 1. Run dev server on port 3001
cd aviso-orgchart && npx next dev -p 3001

# 2. From another shell, run:
node /tmp/capture_cdp.js       # main 12 screens
node /tmp/capture_extras.js    # screens 13–14 (driven via Chrome DevTools Protocol)
```

The CDP-driven script lives at `/tmp/capture_cdp.js` and uses headless Chrome + Node's built-in WebSocket (Node ≥22) — no external dependencies.
