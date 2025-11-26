# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio website built with Next.js 16, React 19, and Tailwind CSS v4.

## Commands

```bash
pnpm dev      # Start development server (http://localhost:3000)
pnpm build    # Production build
pnpm start    # Start production server
pnpm lint     # Run ESLint
```

## Tech Stack

- **Next.js 16** with App Router
- **React 19**
- **Tailwind CSS v4** (uses `@tailwindcss/postcss` plugin, CSS-first configuration via `@theme` directive)
- **TypeScript** (strict mode enabled)
- **Geist** font family (sans and mono variants via CSS variables)

## Architecture

- `app/` - Next.js App Router pages and layouts
  - `layout.tsx` - Root layout with font configuration and metadata
  - `page.tsx` - Home page component
  - `globals.css` - Global styles with Tailwind and CSS custom properties
- `public/` - Static assets (SVGs, images)

## Styling Notes

- Tailwind v4 uses CSS-first configuration - theme customization is in `globals.css` via `@theme inline`
- CSS variables `--font-geist-sans` and `--font-geist-mono` are set in the root layout
- Dark mode uses `prefers-color-scheme` media query
- Path alias `@/*` maps to project root
