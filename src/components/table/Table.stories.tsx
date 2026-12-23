import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../badge';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './Table';

const ROWS = [
  { name: 'Button', group: 'Actions', status: 'Stable' as const, tested: 'Yes' },
  { name: 'Modal', group: 'Overlays', status: 'Stable' as const, tested: 'Yes' },
  { name: 'CommandPalette', group: 'Creative', status: 'Stable' as const, tested: 'Yes' },
  { name: 'DataTable', group: 'Data', status: 'Planned' as const, tested: '—' },
];

const meta = {
  title: 'Data Display/Table',
  component: Table,
  tags: ['autodocs'],
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-[620px] max-w-full">
      <Table>
        <TableCaption>Component status overview.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Component</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Tested</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ROWS.map((row) => (
            <TableRow key={row.name}>
              <TableCell className="font-medium">{row.name}</TableCell>
              <TableCell className="text-muted-foreground">{row.group}</TableCell>
              <TableCell>
                <Badge variant={row.status === 'Stable' ? 'success' : 'warning'} size="sm">
                  {row.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">{row.tested}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  ),
};
