# Check My Ad Guy — Free Remote MCP Server & OpenAPI 3.1 Diagnostic Platform

[![mcptry](https://mcptry.com/badge/io.github.seba-cody/checkmyadguy-mcp)](https://mcptry.com/servers/io.github.seba-cody/checkmyadguy-mcp)
[![SealKeeper Owner Verified](https://img.shields.io/badge/SealKeeper-Owner%20Verified%20%C2%B7%2015%20Tools-111111)](https://sealkeeper.run/agents/checkmyadguy.com/checkmyadguy-com)
[![MCP Version](https://img.shields.io/badge/MCP-v2.5.0%20%C2%B7%20Zero%20Key-0e4d92)](https://checkmyadguy.com/api/)
[![License: MIT](https://img.shields.io/badge/License-MIT-0b6b3a)](./LICENSE)

**Zero-key, zero-login remote Model Context Protocol (MCP) server (`v2.5.0` · 15 read-only tools) and OpenAPI 3.1 API for forensic local service-business marketing audits: Paid Ads & Rival Ad Vault, Local Maps GPS Geo-Grid, 10-Check Deep GBP (Storefronts & SABs), 5-Prompt Multi-Model AI Visibility (Gemini + ChatGPT + Claude), Real-User Chrome CrUX & Paid Landing-Page Speed, and 8-Report Google Ads CSV Forensics.**

- **Live MCP Endpoint (Streamable HTTP JSON-RPC 2.0):** `https://checkmyadguy.com/mcp`
- **SEP-2127 MCP Server Discovery Card:** `https://checkmyadguy.com/.well-known/mcp/server-card.json`
- **OpenAPI 3.1 Spec (ChatGPT Connectors & Agent Tool Calling):** `https://checkmyadguy.com/openapi.json`
- **AI Crawler Index (`llms.txt` / `llms-full.txt`):** `https://checkmyadguy.com/llms.txt`
- **Live Web App & 4 Deep Audit Reports:** [checkmyadguy.com](https://checkmyadguy.com/) · [01 Paid Ads](https://checkmyadguy.com/paid-ads-audit/) · [02 AI Visibility](https://checkmyadguy.com/ai-visibility/) · [03 Maps & GBP](https://checkmyadguy.com/maps-grid/) · [04 Speed & CrUX](https://checkmyadguy.com/speed-audit/) · [API & MCP Hub](https://checkmyadguy.com/api/)
- **Open-Source Read-Only Google Ads Audit Script:** [`google-ads-audit-script.js`](https://checkmyadguy.com/assets/google-ads-audit-script.js)

Built by **Cody Peterson** (Owner, [City Seamless](https://checkmyadguy.com/case-study/) · Southern Nevada contractor). Every MCP tool is **100% read-only** (`readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`), requires **no API key**, and enforces **zero-sycophancy live evidence** — never invented traffic estimates, guessed review counts, or fabricated grades.

---

## Highlights (v2.5.0)

- **15 Read-Only MCP Tools (`https://checkmyadguy.com/mcp`):** Covers the full 4-chapter under-the-hood diagnostic stack headlessly — Website X-Ray, Paid Competition & 30-Day Rival Google/Meta Ads Vault, 3×3 / 5×5 Local Maps GPS Geo-Grid, 10-Check Deep GBP (with Google Places v1 pure-SAB recovery), 5-Prompt Multi-Model AI Citation Scoreboard, Chrome CrUX + Paid Landing-Page Speed, and 8-Report Google Ads CSV / Read-Only Script Forensics.
- **Zero-Sycophancy Calibration:** Outside checks never hand out fake `100/100` scores before Deep Labs verify real rankings and ad spend; live GBP NAP mismatches, review gaps, and `0% SoLV` Maps grids surface bluntly, while dedicated call-tracking setups (CallRail, CTM, Invoca, WhatConverts) are recognized cleanly without false NAP penalties.
- **ChatGPT Business Hub (`openai-business-profile`) $0 DNS Detection:** Instant DNS verification check on every website X-Ray showing whether a business has claimed its official ChatGPT Business Hub profile to view rolling 28-day OpenAI mentions and clicks.
- **Google-Verified Read-Only OAuth + Browser-Only CSV Engine:** Web app supports Google-verified read-only Google Ads OAuth (`.../auth/adwords`), 8-report browser-only CSV forensics (including Auction Insights & Keyword Quality Score CPC tax), copy-ready negative keywords, and a 3-way **Light / Dim / Dark** Swiss Audit Ledger UI with black-on-white PDF print hygiene.

---

## Quick Connect (Zero API Key Required)

### Claude Code (CLI)
```bash
claude mcp add --transport http checkmyadguy https://checkmyadguy.com/mcp
```

### Claude Desktop / Claude.ai Custom Connectors
1. Open **Settings → Connectors** (or **Integrations**)
2. Add remote MCP server URL: `https://checkmyadguy.com/mcp`
3. No authentication required — all 15 tools declare `readOnlyHint: true` and `destructiveHint: false`

### Cursor (`.cursor/mcp.json`)
```json
{
  "mcpServers": {
    "checkmyadguy": {
      "url": "https://checkmyadguy.com/mcp"
    }
  }
}
```

### VS Code / GitHub Copilot (`.vscode/mcp.json`)
```json
{
  "servers": {
    "checkmyadguy": {
      "type": "http",
      "url": "https://checkmyadguy.com/mcp"
    }
  }
}
```

### Windsurf / Antigravity / Generic Streamable HTTP MCP Client
```json
{
  "mcpServers": {
    "checkmyadguy": {
      "url": "https://checkmyadguy.com/mcp"
    }
  }
}
```

### ChatGPT Connectors (Remote MCP) & OpenAPI 3.1
- **ChatGPT Remote MCP Connector:** In ChatGPT, open **Settings → Connectors → Add Connector**, set URL to `https://checkmyadguy.com/mcp` and Authentication to **None**.
- **OpenAPI 3.1 Spec (Direct Tool Calling / Agents):** `https://checkmyadguy.com/openapi.json` — zero API key; all 20 read-only diagnostic operations declare `"x-openai-isConsequential": false`, while only `/api/teardown` (emailing a human) is marked consequential. See [`examples/chatgpt-custom-gpt.md`](./examples/chatgpt-custom-gpt.md) for ready-to-paste agent instructions.

---

## All 15 Read-Only MCP Tools

| # | Tool Name | What It Audits Live | Required Inputs |
|---|-----------|---------------------|-----------------|
| 1 | `audit_business_ad_readiness` | Live v4 website X-Ray: Google Ads (`AW-`) tags & conversion events, CallRail/DNI detection & `sms:` trap check, CRM stack, Bing UET, CMS/DNS hosting lock-in, subpage funnel, SPF/DMARC/DKIM (RFC 7505 aware), ChatGPT Business Hub DNS (`openai-business-profile`), JSON-LD schema validator, RFC `robots.txt` search vs. training split, pricing/video signals, live GBP NAP health, and optional head-to-head rival diff | `websiteUrl` OR `businessName` (+ optional `cityState`, `trade`, `competitorUrl`) |
| 2 | `audit_paid_competition` | **Paid Ads Competition & 30-Day Rival Vault:** Google Ads Transparency 30-day active ad counts, Meta Ad Library links, live Google & Bing Paid SERP ad copy spy, Local Services Ads (Google Guaranteed), and local CPC benchmarks | `cityState` (+ `websiteUrl`, `businessName`, `trade`, `keyword`) |
| 3 | `check_local_maps_geogrid` | **Local Maps GPS Pin-Drop Geo-Grid (`3×3` / `5×5`):** Live Share of Local Voice (`SoLV %`), Average Rank (`ARP`/`ATRP`), `#1` neighborhood wins, and Metro Competitor Leaderboard across surrounding GPS coordinates | `cityState` (+ `websiteUrl`, `businessName`, `trade`, `keyword`, `gridSize`, `radiusMiles`) |
| 4 | `audit_gbp_deep` | **10-Check Live Deep Google Business Profile Forensic X-Ray** — works on both Storefronts AND hidden-address **Service-Area Businesses (SABs)** with Google Places v1 `cid:` recovery: claimed/SAB status, live unpersonalized Google Maps Top 10 rank, primary/secondary category gaps vs. Top 3 leaders, 90-day review velocity & owner reply %, GBP Posts freshness, jobsite photo gap vs. Top 3, Q&A leaks, UTM tracking tags, completeness & competitor Map Spam radar | `cityState`, `websiteUrl` OR `businessName` (+ optional `trade`, `keyword`) |
| 5 | `audit_speed_and_landing_pages` | **Real-User Chrome CrUX & Paid Landing-Page Speed Lab:** 28-day CrUX field Core Web Vitals (LCP, INP, CLS), live Mobile Lighthouse, server TTFB, and live conversion/tracking readiness across up to 4 actual paid ad landing-page URLs | `websiteUrl` (+ optional `businessName`, `cityState`, `landingUrls[]`) |
| 6 | `check_multi_model_ai_visibility` | **3-Model Live AI Recommendation Check & 5-Prompt Citation Scoreboard:** Parallel live web-search queries across **Google Gemini**, **ChatGPT (OpenAI)**, and **Claude (Anthropic)** supporting single prompts or up to 5 buyer-intent prompts (`mode: "matrix"`, `prompts[]`) with 5-state ranked outcomes (`recommended`, `mentioned_negative`, `cited_only`, `absent`, `inconclusive`) | `cityState` (+ `websiteUrl`, `businessName`, `trade`, `customPrompt`, `mode`, `prompts[]`) |
| 7 | `check_pagespeed_mobile` | Authenticated live Google PageSpeed Insights mobile Lighthouse score (`0–100`), LCP, CLS, TBT, FCP, and top slowdown opportunities | `url` |
| 8 | `check_search_rankings` | Live unpersonalized Google Organic (Top 20), Google Local Map Pack (Top 3), Bing Organic (Top 20), and DuckDuckGo rank positions | `cityState` (+ `websiteUrl`, `businessName`, `trade`, `keyword`) |
| 9 | `audit_trust_directories_and_keywords` | Cross-database NAP & directory audit (GBP, Yelp, BBB, State Contractor License Board, Facebook/Nextdoor), 3-intent AI Citation Matrix, and 8-keyword local money-keyword radar | `websiteUrl`, `cityState` (+ `businessName`, `trade`) |
| 10 | `benchmark_industry_vs_apex` | Compares a local trade website and up to 10 local trade rivals against up to 6 local high-CPC apex firms (`personal injury attorney`, `cosmetic dentist`, or `medspa`) | `websiteUrl`, `cityState`, `trade` (+ `apexCategory`) |
| 11 | `suggest_local_competitors` | Discovers up to 8 real independent local trade competitors (excluding Yelp, Angi, Thumbtack, BBB, Facebook aggregators and your own domain) | `cityState` (+ `trade`, `businessName`, `websiteUrl`) |
| 12 | `probe_ai_citations_and_local_market` | Unbiased live Google-grounded AI citation probe + 5-competitor parallel local market gap matrix | `websiteUrl`, `cityState` (+ `businessName`, `trade`) |
| 13 | `analyze_search_terms_csv` | Auto-detecting forensic audit for all **8 Google Ads CSV/TSV report types** (Search Terms, Campaigns, Locations/Geo, Ad Schedule, Conversion Actions, Devices, Auction Insights, and Keywords / Quality Score CPC tax) with wasted-spend totals and ready-to-import Google Ads Editor negative keywords | `csvText` (+ optional `cityState`) |
| 14 | `analyze_google_ads_script_output` | Grades raw JSON or Preview logs from Check My Ad Guy's 100% read-only open-source [Google Ads Audit Script](https://checkmyadguy.com/assets/google-ads-audit-script.js) (Mega-Ad assets, Primary-only conversion hygiene, closed-loop offline job uploads, Position #1 share, RSA strength, search term waste) | `scriptOutput` |
| 15 | `get_contractor_red_flags` | Structured 8-point contractor agency red-flag checklist plus Cody Peterson's audited 2026 turnaround benchmark | None |

---

## Try Asking Your AI Assistant

Once connected, paste any of these into Claude, Cursor, Windsurf, or ChatGPT:

- *"Run a full website ad-readiness X-Ray, 3×3 Maps Geo-Grid, and 10-check Deep GBP forensic audit on `https://example-roofing.com` in Phoenix, AZ. Show me what's missing vs. the Top 3 Google Maps leaders and give me 5 plain-English questions for their ad agency."*
- *"Run a 5-prompt AI Citation Matrix across Gemini, ChatGPT, and Claude for `Summit Plumbing` in `Denver, CO` and tell me which local rivals AI recommends instead."*
- *"Check who is running active Google Ads, Bing Ads, and Local Services Ads for `HVAC repair` in `Austin, TX` and give me local CPC ranges."*
- *"Audit real-user Chrome CrUX vitals and mobile conversion readiness for `https://example-hvac.com` and its top 3 paid landing pages."*
- *"Analyze this Google Ads Search Terms CSV export for `Dallas, TX` and give me exact wasted dollars plus a Google Ads Editor negative keyword list."*

---

## Verify Live in 2 Seconds

Run the zero-dependency smoke test included in this repo (Node.js 18+):

```bash
node examples/verify-mcp.mjs
```

Or check `tools/list` directly with `curl`:

```bash
curl -s -X POST https://checkmyadguy.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

---

## Honest Standards & Fair Use

- **Zero fabricated metrics:** HTTP 4xx/5xx error pages return `fetch_error` instead of a fake grade; missing/unavailable upstream providers return `unavailable` or `inconclusive` rather than pretending a business scored 0.
- **No login walls, no stored OAuth tokens:** All 15 MCP tools are read-only and stateless.
- **Edge caching & fair-use rate limits:** Cached hits are never rate-limited. Uncached live external checks enforce fair per-IP edge limits returning clean HTTP `429` with `Retry-After`.
- **Privacy & Terms:** [checkmyadguy.com/privacy/](https://checkmyadguy.com/privacy/) · [checkmyadguy.com/terms/](https://checkmyadguy.com/terms/)

---

## Open Playbook

Everything here is genuinely free with zero strings attached. If you ever want to go deeper on marketing consulting, paid ads management, or AI visibility & automation for a local service business, we do take a few select clients — no sales pitch, just reach out at `cody@checkmyadguy.com` or `(877) 360-1668`.

## License

MIT © 2026 Cody Peterson / Check My Ad Guy
