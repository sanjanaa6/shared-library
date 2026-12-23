import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../badge';
import { Button } from '../button';
import { SpotlightCard } from './SpotlightCard';

const meta = {
  title: 'Creative/SpotlightCard',
  component: SpotlightCard,
  tags: ['autodocs'],
} satisfies Meta<typeof SpotlightCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <SpotlightCard interactive className="w-80 p-6">
      <Badge variant="info" size="sm">
        Move your cursor
      </Badge>
      <h3 className="mt-3 text-lg font-semibold text-card-foreground">Ambient Spotlight</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
        Hover across this surface to reveal a smooth radial highlight powered by semantic design
        tokens.
      </p>
      <Button size="sm" variant="outline" className="mt-5">
        Explore Token
      </Button>
    </SpotlightCard>
  ),
};

export const BentoGrid: Story = {
  render: () => (
    <div className="grid w-[640px] max-w-full grid-cols-2 gap-4">
      <SpotlightCard interactive className="p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Speed</p>
        <h4 className="mt-2 text-base font-semibold text-card-foreground">Zero Runtime Bloat</h4>
        <p className="mt-1 text-sm text-muted-foreground">
          Built with pure CSS gradients and lightweight React state.
        </p>
      </SpotlightCard>
      <SpotlightCard
        interactive
        spotlightColor="rgb(34 197 94 / 0.18)"
        className="p-5"
      >
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Custom</p>
        <h4 className="mt-2 text-base font-semibold text-card-foreground">Per-Card Accent Glow</h4>
        <p className="mt-1 text-sm text-muted-foreground">
          Override <code className="rounded bg-muted px-1 text-xs">spotlightColor</code> for
          emerald, violet, or amber accents.
        </p>
      </SpotlightCard>
    </div>
  ),
};
