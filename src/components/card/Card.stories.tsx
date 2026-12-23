import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './Card';

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Design Tokens</CardTitle>
        <CardDescription>Customize colors, radii, and elevation with CSS variables.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-foreground">
          Override <code className="rounded bg-muted px-1 py-0.5 text-xs">--ui-primary</code> in
          your application stylesheet to re-theme all components at once.
        </p>
      </CardContent>
      <CardFooter className="justify-end">
        <Button variant="outline">Cancel</Button>
        <Button>Save Changes</Button>
      </CardFooter>
    </Card>
  ),
};
