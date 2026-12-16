# Check My Ad Guy — Free Remote MCP Server & OpenAPI Diagnostic API

[![mcptry](https://mcptry.com/badge/io.github.seba-cody/checkmyadguy-mcp)](https://mcptry.com/servers/io.github.seba-cody/checkmyadguy-mcp)

**Zero-key, zero-login remote Model Context Protocol (MCP) server (12 read-only tools) and OpenAPI 3.1 API for auditing local service-business Google Ads, Google Business Profiles (Storefronts & SABs), AI Visibility (Gemini + ChatGPT + Claude), Mobile PageSpeed, Live Local Search Rankings, and Google Ads CSV exports.**

- **Live MCP Endpoint (Streamable HTTP JSON-RPC 2.0):** `https://checkmyadguy.com/mcp`
- **SEP-2127 MCP Server Discovery Card:** `https://checkmyadguy.com/.well-known/mcp/server-card.json`
- **OpenAPI 3.1 Spec (ChatGPT Custom GPT Actions Ready):** `https://checkmyadguy.com/openapi.json`
- **AI Crawler Index (`llms.txt` / `llms-full.txt`):** `https://checkmyadguy.com/llms.txt`
- **Web App & Interactive Docs:** [checkmyadguy.com](https://checkmyadguy.com/) · [API & MCP Hub](https://checkmyadguy.com/api/)
- **Open-Source Read-Only Google Ads Audit Script:** [`google-ads-audit-script.js`](https://checkmyadguy.com/assets/google-ads-audit-script.js)

Built by **Cody Peterson** (Owner, [City Seamless](https://checkmyadguy.com/case-study/) · Southern Nevada contractor). Every tool is **100% read-only** (`readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`), requires **no API key**, and returns **strictly live verified evidence** — never invented traffic estimates, guessed review counts, or fabricated grades.

---

## Quick Connect (Zero API Key Required)

### Claude Code (CLI)
```bash
claude mcp add --transport http checkmyadguy https://checkmyadguy.com/mcp
```

### Claude Desktop / Claude.ai Custom Connectors
1. Open **Settings → Connectors** (or **Integrations**)
2. Add remote MCP server URL: `https://checkmyadguy.com/mcp`
3. No authentication required — all 12 tools declare `readOnlyHint: true` and `destructiveHint: false`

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
      "type": "http",
      "url": "https://checkmyadguy.com/mcp"
    }
  }
}
```

### ChatGPT Connectors (Remote MCP) & OpenAPI 3.1
- **ChatGPT Remote MCP Connector:** In ChatGPT, open **Settings → Connectors → Add Connector**, set URL to `https://checkmyadguy.com/mcp` and Authentication to **None**.
- **OpenAPI 3.1 Spec (Direct Tool Calling / Agents):** `https://checkmyadguy.com/openapi.json` — zero API key; all 17 read-only operations declare `"x-openai-isConsequential": false`, while only `/api/teardown` (emailing a human) is marked consequential. See [`examples/chatgpt-custom-gpt.md`](./examples/chatgpt-custom-gpt.md) for ready-to-paste system prompt instructions.

---

## All 12 Read-Only MCP Tools

| # | Tool Name | What It Audits Live | Required Inputs |
|---|-----------|---------------------|-----------------|
| 1 | `audit_business_ad_readiness` | Live v4 website X-Ray: Google Ads (`AW-`) tags & conversion events, CallRail/`sms:` traps, CRM stack, Bing UET, CMS/DNS hosting lock-in, subpage funnel, SPF/DMARC/DKIM (RFC 7505 aware), JSON-LD schema validator, RFC `robots.txt` search vs. training split, pricing/video signals, and optional head-to-head rival comparison | `websiteUrl` OR `businessName` (+ optional `cityState`, `trade`, `competitorUrl`) |
| 2 | `audit_gbp_deep` | **10-Check Live Deep Google Business Profile Forensic X-Ray** — works on both Storefronts AND hidden-address **Service-Area Businesses (SABs)** with zero OAuth wall: claimed/SAB status, live unpersonalized Google Maps Top 10 rank, missing secondary categories used by Top 3 leaders, 90-day review velocity & owner reply %, GBP Posts freshness, jobsite photo gap vs. Top 3, Q&A leaks, UTM tracking tags, completeness & competitor Map Spam radar | `cityState`, `websiteUrl` OR `businessName` (+ optional `trade`, `keyword`) |
| 3 | `check_pagespeed_mobile` | Authenticated live Google PageSpeed Insights mobile Lighthouse score (`0–100`), LCP, CLS, TBT, FCP, and top speed bottlenecks | `url` |
| 4 | `check_search_rankings` | Live unpersonalized Google Organic (Top 20), Google Local Map Pack (Top 3), Bing Organic (Top 20), and DuckDuckGo rank positions | `cityState` (+ `websiteUrl`, `businessName`, `trade`, `keyword`) |
| 5 | `check_multi_model_ai_visibility` | Parallel live web-search check across **Google Gemini**, **ChatGPT (OpenAI)**, and **Claude (Anthropic)** with 5-state ranked outcomes (`recommended`, `mentioned_negative`, `cited_only`, `absent`, `inconclusive`) and optional `customPrompt` | `cityState` (+ `websiteUrl`, `businessName`, `trade`, `customPrompt`) |
| 6 | `audit_trust_directories_and_keywords` | Cross-database NAP & directory audit (GBP, Yelp, BBB, State Contractor License Board, Facebook/Nextdoor), 3-intent AI Citation Matrix, and 8-keyword local money-keyword radar | `websiteUrl`, `cityState` (+ `businessName`, `trade`) |
| 7 | `benchmark_industry_vs_apex` | Compares a local trade website and up to 10 local trade rivals against up to 6 local high-CPC apex firms (`personal injury attorney`, `cosmetic dentist`, or `medspa`) | `websiteUrl`, `cityState`, `trade` (+ `apexCategory`) |
| 8 | `suggest_local_competitors` | Discovers up to 8 real independent local trade competitors (excluding Yelp, Angi, Thumbtack, BBB, Facebook aggregators and your own domain) | `cityState` (+ `trade`, `businessName`, `websiteUrl`) |
| 9 | `probe_ai_citations_and_local_market` | Unbiased live Google-grounded AI citation probe + 5-competitor parallel local market gap matrix | `websiteUrl`, `cityState` (+ `businessName`, `trade`) |
| 10 | `analyze_search_terms_csv` | Auto-detecting forensic audit for all **6 Google Ads CSV/TSV report types** (Search Terms, Campaigns, Locations/Geo, Ad Schedule, Conversion Actions, Devices) with wasted-spend totals and ready-to-import Google Ads Editor negative keywords | `csvText` (+ optional `cityState`) |
| 11 | `analyze_google_ads_script_output` | Grades raw JSON or Preview logs from Check My Ad Guy's 100% read-only open-source [Google Ads Audit Script](https://checkmyadguy.com/assets/google-ads-audit-script.js) | `scriptOutput` |
| 12 | `get_contractor_red_flags` | Structured 8-point contractor agency red-flag checklist plus Cody Peterson's audited 2026 turnaround benchmark | None |

---

## Try Asking Your AI Assistant

Once connected, paste any of these into Claude, Cursor, Windsurf, or ChatGPT:

- *"Run a full website ad-readiness X-Ray and 10-check Deep GBP forensic audit on `https://example-roofing.com` in Phoenix, AZ. Show me what's missing vs. the Top 3 Google Maps leaders and give me 5 plain-English questions for their ad agency."*
- *"Check whether Google Gemini, ChatGPT, and Claude recommend `Summit Plumbing` in `Denver, CO` for emergency water heater replacement."*
- *"Analyze this Google Ads Search Terms CSV export for `Dallas, TX` and give me exact wasted dollars plus a Google Ads Editor negative keyword list."*
- *"Benchmark `https://example-hvac.com` in `Austin, TX` against local HVAC competitors and local personal injury attorneys."*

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
- **No login walls, no stored OAuth tokens:** All 12 MCP tools are read-only and stateless.
- **Edge caching & fair-use rate limits:** Cached hits are never rate-limited. Uncached live external checks enforce fair per-IP edge limits (`5/hr` on `/api/gbp-deep` and `/api/serp-rank`, `10/10m` on `/api/ai-models-check`, `12/10m` on `/api/industry-benchmark`, `15/10m` on `/api/pagespeed`, `/api/trust-intel`, and `/api/market-ai-probe`, `20/10m` on `/api/suggest-competitors`), returning clean HTTP `429` with `Retry-After`.
- **Privacy & Terms:** [checkmyadguy.com/privacy/](https://checkmyadguy.com/privacy/) · [checkmyadguy.com/terms/](https://checkmyadguy.com/terms/)

---

## Open Playbook

Everything here is genuinely free with zero strings attached. If you ever want to go deeper on marketing consulting, Google Ads management, or AI visibility for a local service business, we do work with a few select clients — no sales pitch, just reach out at `cody@checkmyadguy.com` or `(877) 360-1668`.

## License

MIT © 2026 Cody Peterson / Check My Ad Guy
