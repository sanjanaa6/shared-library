import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pagination } from './Pagination';

function PaginationDemo() {
  const [page, setPage] = React.useState(5);
  return <Pagination page={page} totalPages={12} onPageChange={setPage} />;
}

const meta = {
  title: 'Navigation/Pagination',
  component: Pagination,
  tags: ['autodocs'],
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  render: () => <PaginationDemo />,
  args: {
    page: 5,
    totalPages: 12,
    onPageChange: () => {},
  },
};
