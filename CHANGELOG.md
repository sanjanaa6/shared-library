# Changelog

## 1.0.0 — 2026-12-23

### Added
- Completed core MERN component suite with `Modal`, `Tabs`, `Select`, `Pagination`, `Table`, `Progress`, `Skeleton`, and `Tooltip` (29 components total).
- Shared `useDisclosure` hook for overlay state management.
- Automated Vitest + React Testing Library test coverage across all 29 components.
- MIT `LICENSE`, `.npmrc.example`, and GitHub Actions CI workflow (`.github/workflows/ci.yml`).
- Full `README.md` component catalog and publishing guide.

### Fixed
- `Toast` hover-to-pause now tracks and resumes only the remaining duration.
- `CommandPalette` now renders via `createPortal`, locks body scroll, traps `Tab` focus, restores focus, and handles `Escape` globally while open.

## 0.2.0 — 2026-12-23

### Added
- Creative, zero-dependency components: `CommandPalette`, `EmptyState`, `Kbd`, `SpotlightCard`, `StatCard` (with inline SVG sparkline), `Stepper`, `TagInput`, and `ToastProvider` / `useToast`.
- `--ui-spotlight` light/dark token and CSS motion keyframes (`fade-in`, `pop-in`, `slide-in-right`, `shrink-x`) with `prefers-reduced-motion` support.
- Interactive `Foundations/Creative Showcase` Storybook dashboard.

## 0.1.0 — 2026-12-23

### Added
- Initial project setup with TypeScript strict mode, `tsup` (ESM, CJS, `.d.ts`), Tailwind CSS v4, CVA, and Storybook 9.
- Semantic light/dark design tokens (`tokens.css`), Tailwind v4 theme mapping (`theme.css`), and Preflight-free standalone stylesheet (`styles.css`).
- Class merging helper (`cn`).
- Initial 13 components: `Alert`, `Avatar`, `Badge`, `Button`, `Card`, `Checkbox`, `FormField`, `Input`, `Label`, `Separator`, `Spinner`, `Switch`, and `Textarea`.
