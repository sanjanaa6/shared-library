# @shared/ui

Complete, publishable **React 18/19 + TypeScript** reusable component library powered by **Tailwind CSS v4**, **CVA** (`class-variance-authority`), semantic **design tokens**, **Vitest**, and **Storybook 9**.

---

## Features

- **29 accessible UI components** covering forms, overlays, navigation, data display, loading, feedback, and creative widgets
- **Zero-bloat runtime** — only 3 lightweight dependencies (`class-variance-authority`, `clsx`, `tailwind-merge`)
- **React 18 & 19 + Next.js App Router ready** — `forwardRef` + `displayName` + `"use client";` directive on ESM and CJS bundles
- **Light & dark semantic theming** via `--ui-*` CSS custom properties
- **Dual CSS distribution** — Preflight-free standalone `styles.css` *or* Tailwind v4-native `tokens.css` + `theme.css`
- **Full quality pipeline** — TypeScript strict mode, ESLint, Prettier, Vitest + React Testing Library, Storybook 9, and GitHub Actions CI

---

## Installation

> **Before publishing:** rename `"@shared/ui"` in `package.json` to your own npm scope (e.g., `"@your-org/ui"`).

```bash
# From npm (after publishing)
npm install @shared/ui

# Or test locally using a packed tarball
npm run build && npm pack
# In your consuming app:
npm install /path/to/shared-library/shared-ui-1.0.0.tgz
```

---

## Styles Setup

Pick **one** mode in your consuming app:

### Option A — Standalone CSS (works with or without Tailwind)
```tsx
import '@shared/ui/styles.css';
```
Excludes Tailwind's Preflight reset so it never breaks your app's existing base styles.

### Option B — Tailwind CSS v4 native
```css
@import 'tailwindcss';
@import '@shared/ui/tokens.css';
@import '@shared/ui/theme.css';
@source '../node_modules/@shared/ui/dist';
```

---

## Theming & Dark Mode

Add `.dark` or `data-theme="dark"` to `<html>` (or any wrapper) to toggle dark mode. Override any `--ui-*` token to re-brand:

```css
:root {
  --ui-primary: #7c3aed;
  --ui-primary-hover: #6d28d9;
  --ui-ring: #7c3aed;
  --ui-radius-md: 0.75rem;
}
```

---

## Component Catalog (29)

| Category | Components |
| :--- | :--- |
| **Actions** | `Button`, `CommandPalette`, `Kbd` |
| **Forms** | `Checkbox`, `FormField`, `Input`, `Label`, `Select`, `Switch`, `TagInput`, `Textarea` |
| **Overlays** | `Modal` (`ModalHeader`, `ModalTitle`, `ModalDescription`, `ModalContent`, `ModalFooter`), `Tooltip` |
| **Navigation** | `Pagination`, `Stepper`, `Tabs` (`TabsList`, `TabsTrigger`, `TabsContent`) |
| **Data Display** | `Avatar`, `Badge`, `Card` (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`), `Separator`, `SpotlightCard`, `StatCard`, `Table` (`TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`) |
| **Loading & Feedback** | `Alert` (`AlertTitle`, `AlertDescription`), `EmptyState`, `Progress`, `Skeleton`, `Spinner`, `ToastProvider` + `useToast` |
| **Hooks & Utils** | `useDisclosure`, `cn` |

---

## Quick Example

```tsx
import { Button, Modal, ModalContent, ModalFooter, ModalHeader, ModalTitle, useDisclosure } from '@shared/ui';

export function Example() {
  const { isOpen, open, close, setOpen } = useDisclosure();

  return (
    <>
      <Button onClick={open}>Open Modal</Button>
      <Modal open={isOpen} onOpenChange={setOpen}>
        <ModalHeader>
          <ModalTitle>Ready to ship</ModalTitle>
        </ModalHeader>
        <ModalContent>Your shared UI library is live.</ModalContent>
        <ModalFooter>
          <Button variant="outline" onClick={close}>Close</Button>
        </ModalFooter>
      </Modal>
    </>
  );
}
```

---

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Watch-mode library build (`tsup --watch`) |
| `npm run build` | Build ESM, CJS, `.d.ts`/`.d.cts`, `styles.css`, `tokens.css`, `theme.css` |
| `npm run typecheck` | Run strict TypeScript check |
| `npm run lint` | Lint `src/` with ESLint |
| `npm test` | Run Vitest unit & interaction tests |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run storybook` | Start Storybook dev server (`http://localhost:6006`) |
| `npm run build-storybook` | Build static Storybook site (`storybook-static/`) |
| `npm run pack:check` | Preview files included in the npm tarball |

---

## Publishing Checklist

1. Update `"name"` (and optional `"repository"` / `"author"`) in `package.json`.
2. For GitHub Packages, copy `.npmrc.example` to `.npmrc` and set `NODE_AUTH_TOKEN`.
3. Run `npm login && npm publish` (`prepublishOnly` automatically runs `typecheck`, `lint`, `test`, and `build`).

## License

MIT
