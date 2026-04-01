# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Next.js 15 + TypeScript web app comparing 2026 Tamil Nadu election manifestos (DMK, AIADMK, NTK). Uses shadcn/ui + Recharts for data visualization. Editorial design with Playfair Display + Outfit fonts. Package manager: bun.

## Commands

- `bun dev` — start dev server
- `bun run build` — production build
- `bun run lint` — run linter

## Code Standards

- TypeScript strict mode enabled
- Use Tailwind design system tokens (spacing, colors) — avoid arbitrary values like `p-[13px]`
- Prefer named utility classes over arbitrary values
- Use `type` over `interface` for TypeScript type definitions unless extending is needed

## Styling

- Tailwind CSS for all styling
- Playfair Display for headings (`font-heading`), Outfit for body (`font-sans`), Geist Mono for data
- Keep UI changes scoped to what was asked

## Data Structure

- Manifesto data in `data/manifestos.ts` — promises organized by party and category
- Cost estimates in `data/cost-estimates.ts` — based on TN budget Rs. 4.5L cr, GDP Rs. 25L cr
- Analyst scores in `data/scores.ts` — 5 dimensions scored 1-10
- Categories in `data/categories.ts` — party colors, category labels
- PDF source manifestos in `public/data/`

## Project Structure

- Single Next.js project (not a monorepo)
- `components/` — one file per dashboard section (analyst-scores, cost-estimation, etc.)
- `data/` — TypeScript data files with structured manifesto analysis
- Party colors: DMK=#e11d48 (red), AIADMK=#16a34a (green), NTK=#d97706 (amber)
