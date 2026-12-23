# @shared/ui

Reusable React 18/19 + TypeScript UI component library powered by **Tailwind CSS v4**, **CVA** (`class-variance-authority`), semantic **design tokens**, and **Storybook**.

## Installation

```bash
npm install @shared/ui
```

> **Note:** Update the package name in `package.json` from `@shared/ui` to your own npm scope (e.g., `@your-org/ui`) before publishing.

## Styles Setup

Choose **one** of the two CSS integration modes:

### Option A — Precompiled stylesheet (works with or without Tailwind)

```tsx
import '@shared/ui/styles.css';
```

This file includes semantic design tokens and component utility classes **without** Tailwind's global Preflight reset, so it will not override your application's existing base styles.

### Option B — Tailwind CSS v4 native

```css
@import 'tailwindcss';
@import '@shared/ui/tokens.css';
@import '@shared/ui/theme.css';
@source '../node_modules/@shared/ui/dist';
```

## Basic Usage

```tsx
import { Button, Card, CardHeader, CardTitle, CardContent, FormField, Input } from '@shared/ui';

export function ProfileCard() {
  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Profile</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <FormField label="Email" required helperText="Used for account recovery.">
          <Input type="email" placeholder="you@company.com" />
        </FormField>
        <Button>Save Changes</Button>
      </CardContent>
    </Card>
  );
}
```

## Theming & Dark Mode

All components use semantic `--ui-*` CSS variables. Add `.dark` or `data-theme="dark"` to `<html>` (or any wrapper container) to activate dark mode. Override any token to re-brand:

```css
:root {
  --ui-primary: #7c3aed;
  --ui-primary-hover: #6d28d9;
  --ui-ring: #7c3aed;
}
```

## Included Components

- **Actions**: `Button`, `CommandPalette`, `Kbd`
- **Forms**: `Input`, `Textarea`, `Label`, `Checkbox`, `Switch`, `FormField`, `TagInput`
- **Display**: `Avatar`, `Badge`, `Card` (+ `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`), `SpotlightCard`, `StatCard`, `Separator`, `Spinner`
- **Navigation & Progress**: `Stepper`
- **Feedback**: `Alert` (+ `AlertTitle`, `AlertDescription`), `EmptyState`, `ToastProvider` + `useToast`
- **Utilities**: `cn`

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Watch-mode library build (`tsup --watch`) |
| `npm run build` | Build ESM, CJS, `.d.ts`, `styles.css`, `tokens.css`, `theme.css` |
| `npm run typecheck` | Run TypeScript type check |
| `npm run lint` | Lint source files with ESLint |
| `npm run storybook` | Start Storybook dev server on port `6006` |
| `npm run build-storybook` | Build static Storybook site |
| `npm run pack:check` | Preview files included in the published npm tarball |
