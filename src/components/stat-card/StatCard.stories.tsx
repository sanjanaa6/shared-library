import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatCard } from './StatCard';

const meta = {
  title: 'Creative/StatCard',
  component: StatCard,
  tags: ['autodocs'],
} satisfies Meta<typeof StatCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Monthly Recurring Revenue',
    value: '$48,250',
    trend: '+18.4%',
    trendDirection: 'up',
    caption: 'vs $40,750 last month',
    sparkline: [24, 30, 28, 35, 33, 42, 40, 48],
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export const DashboardRow: Story = {
  args: {
    label: 'Active Users',
    value: '14,820',
  },
  render: () => (
    <div className="grid w-[780px] max-w-full grid-cols-1 gap-4 sm:grid-cols-3">
      <StatCard
        label="Active Users"
        value="14,820"
        trend="+12.6%"
        trendDirection="up"
        caption="Last 7 days"
        sparkline={[18, 22, 20, 27, 32, 30, 38]}
      />
      <StatCard
        label="API Latency"
        value="94 ms"
        trend="-16.1%"
        trendDirection="up"
        caption="p95 response time"
        sparkline={[42, 39, 34, 36, 28, 25, 22]}
        sparklineVariant="bars"
      />
      <StatCard
        label="Error Rate"
        value="0.42%"
        trend="+0.09%"
        trendDirection="down"
        caption="Needs review"
        sparkline={[10, 12, 11, 16, 15, 21, 24]}
      />
    </div>
  ),
};
