# Changelog

## 0.2.0 — 2026-12-23

### Added
- Creative, zero-dependency components: `CommandPalette`, `EmptyState`, `Kbd`, `SpotlightCard`, `StatCard` (with inline SVG sparkline), `Stepper`, `TagInput`, and `ToastProvider` / `useToast` (with pause-on-hover countdown bar).
- `--ui-spotlight` light/dark token and CSS motion keyframes (`fade-in`, `pop-in`, `slide-in-right`, `shrink-x`) with `prefers-reduced-motion` support.
- Interactive `Foundations/Creative Showcase` Storybook dashboard combining the new components.

## 0.1.0 — 2026-12-23

### Added
- Initial project setup with TypeScript strict mode, `tsup` (ESM, CJS, `.d.ts`), Tailwind CSS v4, CVA, and Storybook 9.
- Semantic light/dark design tokens (`tokens.css`), Tailwind v4 theme mapping (`theme.css`), and preflight-free standalone stylesheet (`styles.css`).
- Class merging helper (`cn`).
- Core reusable components: `Alert`, `Avatar`, `Badge`, `Button`, `Card`, `Checkbox`, `FormField`, `Input`, `Label`, `Separator`, `Spinner`, `Switch`, and `Textarea`.
