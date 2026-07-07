"# Career Pathing & Skill Gap Analyzer — PRD

## Original Problem Statement
Premium, minimalist, modern dark-mode single-page application for a \"Career Pathing & Skill Gap Analyzer\" tool. Sleek dark palette (deep charcoal, crisp white typography, neon emerald / electric violet accents), smooth transitions, Next.js/Tailwind/Shadcn feel. Seamless 4-step stateful flow on a single elegant dashboard: (1) Hero + glassmorphism upload, (2) Current skills breakdown + matched roles with radial %, (3) Searchable dream-role selector from curated list, (4) Skill gap analysis + actionable timeline roadmap. Decoupled state/logic, clean FastAPI backend at POST `/api/v1/parse-resume` and POST `/api/v1/analyze-gap`.

## User Choices (Feb 2026)
- Resume Parsing: **Real AI (Claude Sonnet 4.5 via Emergent LLM key)**
- Skill Gap Analysis: **AI-generated (Claude Sonnet 4.5)**
- Accent color: **Designer's choice → Neon Emerald Green (#10b981)**
- Dream roles: **Curated list of 18 modern tech/business roles**

## User Persona
Mid-to-senior tech professional evaluating a career pivot — wants clarity on current market fit and a concrete, resource-backed roadmap toward a target role.

## Architecture
- **Frontend**: React 19 + Tailwind + shadcn/ui + framer-motion + lucide-react. Single-page app with a 5-state machine (upload → loading → currentRole → dreamRole → gap). Outfit font, dark-only theme.
- **Backend**: FastAPI + Motor (MongoDB). Endpoints:
  - `GET  /api/v1/roles` — curated role taxonomy (18 roles, each with 10 core skills)
  - `POST /api/v1/parse-resume` — accepts PDF/DOCX/TXT, extracts text (pypdf/python-docx), sends to Claude Sonnet 4.5 for structured skill extraction, computes role matches via set-similarity, persists to `parsed_resumes`.
  - `POST /api/v1/analyze-gap` — accepts current skills + dream_role_id, prompts Claude Sonnet 4.5 for structured JSON: missing_skills, matching_skills, overall_readiness, roadmap[]. Persists to `gap_analyses`.
- **LLM**: Anthropic Claude Sonnet 4.5 (`claude-sonnet-4-5-20250929`) via `emergentintegrations` with EMERGENT_LLM_KEY.

## Core Requirements (static)
1. Glassmorphism drag-and-drop resume zone with loading skeleton.
2. Split-view current skills (technical/soft) + top-3 matched roles with radial charts.
3. Searchable/filterable dream-role selector, 15-20 curated roles.
4. Set-difference \"Missing Pieces\" + timeline roadmap with resources, project ideas, priority, weeks.
5. Robust CORS, `/api` prefix, clean JSON payloads.

## What's Been Implemented (Feb 2026, session 1)
- Backend
  - `/api/v1/roles` returning 18 curated roles + core skills
  - `/api/v1/parse-resume` with PDF/DOCX/TXT extraction + LLM parse + role match (top 3)
  - `/api/v1/analyze-gap` with LLM-generated missing skills + readiness % + roadmap
  - MongoDB persistence for both flows
- Frontend
  - Dark luxury SaaS UI, emerald accents, Outfit font, grain + aurora background
  - Dashboard with 5-state machine, animated step indicator, framer-motion transitions
  - Upload state (drag-drop + click, hover-follow glow, corner brackets)
  - Loading state (rotating brain, shimmering skeletons, progress lines)
  - Current-role state (SVG radial match rings + progress bars, categorized skill tags)
  - Dream-role state (search input, 18 selectable role cards with filtering)
  - Gap-analysis state (readiness ring, missing-skill glowing tags, vertical timeline with priority + weeks + resources + portfolio project)

## Prioritized Backlog

### P0 (deferred — nice to have next)
- End-to-end testing via testing_agent_v3 (frontend + backend integration)
- Better OCR/scanned-PDF handling (currently falls back to text extraction only)

### P1
- Export roadmap as PDF / share link
- Save & resume analysis via user login
- Progress tracking checkbox per roadmap step (mark skills complete)

### P2
- Community leaderboard of common trajectories
- LinkedIn/GitHub import as alternative to resume upload
- Multi-role comparison mode (\"compare 2 dream roles side-by-side\")

## Next Action Items
- Run testing_agent_v3 for full E2E validation
- Consider adding \"Download Roadmap as PDF\" for shareability / virality
"