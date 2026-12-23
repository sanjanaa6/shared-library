import type { Meta, StoryObj } from '@storybook/react-vite';

const SWATCHES = [
  { name: 'Background', token: '--ui-bg', className: 'bg-background text-foreground border border-border' },
  { name: 'Card', token: '--ui-card', className: 'bg-card text-card-foreground border border-border' },
  { name: 'Primary', token: '--ui-primary', className: 'bg-primary text-primary-foreground' },
  { name: 'Secondary', token: '--ui-secondary', className: 'bg-secondary text-secondary-foreground' },
  { name: 'Muted', token: '--ui-muted', className: 'bg-muted text-muted-foreground border border-border' },
  { name: 'Success', token: '--ui-success', className: 'bg-success text-success-foreground' },
  { name: 'Warning', token: '--ui-warning', className: 'bg-warning text-warning-foreground' },
  { name: 'Danger', token: '--ui-danger', className: 'bg-danger text-danger-foreground' },
  { name: 'Info', token: '--ui-info', className: 'bg-info text-info-foreground' },
];

function TokenPalette() {
  return (
    <div className="w-[640px] max-w-full space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-foreground">Semantic Color Tokens</h2>
        <p className="text-sm text-muted-foreground">
          Toggle the Theme icon in the Storybook toolbar to preview light and dark values.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {SWATCHES.map((swatch) => (
          <div key={swatch.token} className="overflow-hidden rounded-lg border border-border bg-card">
            <div className={`flex h-16 items-end p-2.5 text-xs font-medium ${swatch.className}`}>
              {swatch.name}
            </div>
            <div className="px-2.5 py-2 text-[11px] font-mono text-muted-foreground">
              {swatch.token}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const meta = {
  title: 'Foundations/Design Tokens',
  component: TokenPalette,
} satisfies Meta<typeof TokenPalette>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Palette: Story = {};
