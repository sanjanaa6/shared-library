import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from './avatar';
import { Badge } from './badge';
import { Button } from './button';
import { CommandPalette, type CommandItem } from './command-palette';
import { EmptyState } from './empty-state';
import { Kbd } from './kbd';
import { Separator } from './separator';
import { SpotlightCard } from './spotlight-card';
import { StatCard } from './stat-card';
import { Stepper } from './stepper';
import { TagInput } from './tag-input';
import { ToastProvider, useToast } from './toast';

function ShowcaseInner() {
  const { toast } = useToast();
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [step, setStep] = React.useState(2);
  const [tags, setTags] = React.useState(['Design System', 'React 19', 'TypeScript']);

  const commands: CommandItem[] = [
    {
      id: 'ship',
      label: 'Trigger Release Toast',
      description: 'Preview a success notification with countdown bar',
      group: 'Demo Actions',
      shortcut: ['R'],
      onSelect: () =>
        toast({
          variant: 'success',
          title: 'Release queued',
          description: '@shared/ui v0.2.0 passed all checks.',
        }),
    },
    {
      id: 'advance-step',
      label: 'Advance Release Stepper',
      description: 'Move workflow progress forward one step',
      group: 'Demo Actions',
      shortcut: ['N'],
      onSelect: () => setStep((s) => (s >= 3 ? 0 : s + 1)),
    },
    {
      id: 'add-tag',
      label: 'Add "Storybook" tag',
      description: 'Append a tag into the live TagInput control',
      group: 'Demo Actions',
      onSelect: () => {
        setTags((prev) => (prev.includes('Storybook') ? prev : [...prev, 'Storybook']));
        toast({
          variant: 'info',
          title: 'Tag added',
          description: 'Added "Storybook" to project tags.',
        });
      },
    },
  ];

  return (
    <div className="mx-auto w-[920px] max-w-full space-y-6 p-2">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Avatar alt="Shared UI" size="md" />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight text-foreground">
                @shared/ui Studio
              </h1>
              <Badge variant="success" size="sm">
                v1.0.0
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              Interactive showcase of creative, zero-dependency components.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setPaletteOpen(true)} className="gap-2">
            <span>Commands</span>
            <Kbd size="sm">Ctrl</Kbd>
            <Kbd size="sm">K</Kbd>
          </Button>
          <Button
            size="sm"
            onClick={() =>
              toast({
                variant: 'success',
                title: 'Lookin’ sharp!',
                description: 'All tokens adapt automatically in Light & Dark mode.',
              })
            }
          >
            Trigger Toast
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Components"
          value="29"
          trend="+8 new"
          trendDirection="up"
          caption="Core + Overlays + Creative"
          sparkline={[6, 10, 13, 17, 21, 25, 29]}
        />
        <StatCard
          label="ESM Bundle"
          value="10.6 KB"
          trend="Gzip"
          trendDirection="up"
          caption="49.1 KB raw · CSS 5.5 KB gzip"
          sparkline={[10, 12, 14, 11, 13, 10, 11]}
          sparklineVariant="bars"
        />
        <StatCard
          label="Dependencies"
          value="3"
          trend="Lean"
          trendDirection="neutral"
          caption="cva, clsx, tailwind-merge only"
          sparkline={[3, 3, 3, 3, 3, 3, 3]}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <SpotlightCard className="space-y-4 p-5">
          <div>
            <h2 className="text-base font-semibold text-card-foreground">Release Pipeline</h2>
            <p className="text-xs text-muted-foreground">
              Click completed steps to jump back and review.
            </p>
          </div>
          <Stepper
            currentStep={step}
            onStepClick={setStep}
            steps={[
              { id: 'design', title: 'Tokens' },
              { id: 'build', title: 'Components' },
              { id: 'docs', title: 'Storybook' },
              { id: 'ship', title: 'Publish' },
            ]}
          />
          <Separator />
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-foreground">Project tags</p>
            <TagInput value={tags} onChange={setTags} maxTags={6} />
          </div>
        </SpotlightCard>

        {tags.length === 0 ? (
          <EmptyState
            compact
            icon={<span className="text-lg">✦</span>}
            title="No project tags"
            description="Add a tag on the left or run Ctrl+K to restore a sample tag."
            action={
              <Button size="sm" onClick={() => setTags(['Design System', 'React 19'])}>
                Restore Defaults
              </Button>
            }
          />
        ) : (
          <SpotlightCard interactive className="flex flex-col justify-between gap-4 p-5">
            <div className="space-y-2">
              <Badge variant="info" size="sm">
                Active Tags ({tags.length}/6)
              </Badge>
              <h2 className="text-base font-semibold text-card-foreground">
                Try Removing Every Tag
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Hover over these cards for the cursor-tracking spotlight, press{' '}
                <Kbd size="sm">Ctrl</Kbd> + <Kbd size="sm">K</Kbd> to launch the Command Palette,
                or clear all tags to reveal the <code className="rounded bg-muted px-1 text-xs">EmptyState</code>.
              </p>
            </div>
            <div className="flex items-center justify-between gap-2">
              <Button size="sm" variant="outline" onClick={() => setTags([])}>
                Clear Tags
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setStep((s) => (s >= 3 ? 0 : s + 1))}
              >
                Next Step →
              </Button>
            </div>
          </SpotlightCard>
        )}
      </div>

      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} items={commands} />
    </div>
  );
}

const meta = {
  title: 'Foundations/Creative Showcase',
  component: ShowcaseInner,
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof ShowcaseInner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LibraryStudio: Story = {
  render: () => (
    <ToastProvider>
      <ShowcaseInner />
    </ToastProvider>
  ),
};
