import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './Tabs';

const meta = {
  title: 'Navigation/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="w-[460px] max-w-full">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pill: Story = {
  render: () => (
    <Tabs defaultValue="overview" variant="pill">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="tokens">Tokens</TabsTrigger>
        <TabsTrigger value="exports">Exports</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        Reusable React 18/19 components with semantic tokens and full TypeScript support.
      </TabsContent>
      <TabsContent value="tokens">
        Override CSS variables in your app stylesheet for instant light/dark re-theming.
      </TabsContent>
      <TabsContent value="exports">
        Ships ESM, CJS, `.d.ts`, Preflight-free `styles.css`, and Tailwind v4 theme files.
      </TabsContent>
    </Tabs>
  ),
};

export const Underline: Story = {
  render: () => (
    <Tabs defaultValue="install" variant="underline">
      <TabsList>
        <TabsTrigger value="install">Install</TabsTrigger>
        <TabsTrigger value="usage">Usage</TabsTrigger>
      </TabsList>
      <TabsContent value="install">
        <code className="rounded bg-muted px-2 py-1 text-xs">npm install @shared/ui</code>
      </TabsContent>
      <TabsContent value="usage">
        Import styles once and use any component across your MERN frontend.
      </TabsContent>
    </Tabs>
  ),
};
