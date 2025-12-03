# Copilot Instructions for AI Coding Agents

## Project Overview
This is a Next.js 13+ TypeScript project for a modern landing page. The architecture is component-driven, with reusable UI elements and custom hooks. Styling is managed via global CSS and PostCSS. The workspace is organized for scalability and maintainability.

## Key Directories & Files
- `app/`: Next.js app directory (entry points, layout, global styles)
- `components/`: Main React components, including UI primitives in `components/ui/`
- `hooks/`: Custom React hooks for device and toast logic
- `lib/`: Utility functions
- `public/`: Static assets
- `styles/`: Global CSS
- `next.config.mjs`, `tsconfig.json`, `postcss.config.mjs`: Project configuration

## Component Patterns
- UI primitives (e.g., `button.tsx`, `card.tsx`) are in `components/ui/` and are designed for composability.
- Section components (e.g., `hero-section.tsx`, `footer.tsx`) represent major page areas and are imported in `app/page.tsx`.
- Use TypeScript for all components and hooks. Props should be typed explicitly.
- Prefer functional components and hooks over class components.

## Custom Hooks
- `use-mobile.ts` and `use-toast.ts` provide device detection and toast notification logic. Use these for responsive and feedback features.

## Styling
- Global styles are in `app/globals.css` and `styles/globals.css`.
- Use PostCSS for advanced CSS features.
- Component-level styles should be handled via className and global CSS, not CSS modules.

## Developer Workflows
- **Install dependencies:** `pnpm install`
- **Run dev server:** `pnpm dev`
- **Build for production:** `pnpm build`
- **No test suite detected**: Testing is not currently set up.

## Conventions & Patterns
- All new UI elements should be placed in `components/ui/`.
- Major page sections go in `components/` (not `ui/`).
- Use named exports for all components and hooks.
- Utilities go in `lib/utils.ts`.
- Avoid inline styles; use CSS classes.
- Keep prop interfaces minimal and explicit.

## Integration Points
- No backend/API integration detected; this is a static frontend project.
- No external state management (Redux, Zustand, etc.) detected.
- All assets should be placed in `public/`.

## Example: Adding a New Section
1. Create `components/new-section.tsx` as a functional component.
2. Import and use it in `app/page.tsx`.
3. Style via global CSS or utility classes.

---

For questions or unclear patterns, ask for clarification or examples from the user.
