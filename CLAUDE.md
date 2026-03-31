# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Next.js + TypeScript web app for comparing 2026 Indian election manifestos. Features: side-by-side party manifesto comparison, AI-powered analysis/summarization, and data visualization of party positions.

## Commands

- `pnpm dev` — start dev server
- `pnpm build` — production build
- `pnpm lint` — run linter

## Code Standards

- TypeScript strict mode enabled
- Use Tailwind design system tokens (spacing, colors) — avoid arbitrary values like `p-[13px]`
- Prefer named utility classes over arbitrary values
- Use `type` over `interface` for TypeScript type definitions unless extending is needed

## Styling

- Tailwind CSS for all styling
- No custom fonts or large aesthetic changes unless explicitly requested
- Keep UI changes scoped to what was asked

## Data & AI Integration

- Manifesto data should be structured by party and topic for easy comparison
- When working with AI analysis features, keep prompts and data processing logic in separate utility files
- Handle large manifesto text content efficiently — avoid loading all manifesto data on the client at once

## Project Structure

- This is a single Next.js project (not a monorepo)
- Subdirectory CLAUDE.md files can be added for module-specific instructions if the project grows
