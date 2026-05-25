# 🚩 YellowFlag

> *No flags on the play.*

Pre-publish YouTube demonetization scanner. Paste a URL (public or unlisted), get a timestamped report of every moment that could trigger a yellow dollar sign — before you upload.

## Stack
- Next.js · Vercel
- YouTube Data API v3 (API key only — no OAuth for public/unlisted)
- Community-maintained term list (open source)
- Stateless — no database, no accounts

## Setup
```bash
npm install
cp .env.local.example .env.local   # fill in YouTube API key
npm run dev
```

Get a YouTube API key at [console.cloud.google.com](https://console.cloud.google.com)
Enable: **YouTube Data API v3**

## Structure
```
pages/
  index.js              # URL input + results view
  api/scan.js           # Main scan route (server-side)
lib/
  youtube.js            # Video ID extraction + caption fetch
  scanner.js            # Transcript scanning engine
  termList.js           # Load + normalize term list
data/
  terms.json            # Community term list (replace placeholder)
components/
  DisclaimerModal.js    # Non-dismissible pre-scan gate
  DisclaimerFooter.js   # Permanent footer disclaimer
  ReportHeader.js       # Video summary + badge counts + export
  FlagCard.js           # Individual flag with deep-linked timestamp
styles/
  globals.css           # Navy/yellow broadcast aesthetic
```

## Risk Levels
| Level | Meaning |
|-------|---------|
| 🔴 High | Likely demonetization — direct policy violation |
| 🟡 Medium | Advertiser-unfriendly — may limit ad categories |
| 🟢 Watch | Context-dependent — flag for creator review |

## Important
YellowFlag is a community-powered tool. Results are not guaranteed.
Always review your content personally. YellowFlag LLC assumes no
responsibility for demonetization outcomes or lost revenue.

## Term List
`data/terms.json` — replace the placeholder with a real community list.
PRs welcome. Each entry: `{ term, level, category, note }`

---
Salish Code LLC
