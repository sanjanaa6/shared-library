import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  EmptyState,
  FormField,
  Input,
  Kbd,
  Label,
  Progress,
  Separator,
  Skeleton,
  Spinner,
  SpotlightCard,
  StatCard,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Textarea,
} from './index';

describe('Core & display components', () => {
  it('renders Alert with role="alert"', () => {
    render(
      <Alert variant="success">
        <AlertTitle>Done</AlertTitle>
        <AlertDescription>Saved changes.</AlertDescription>
      </Alert>
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Done');
  });

  it('renders Avatar initials and falls back on image error', () => {
    render(<Avatar alt="Sanjana Singh" src="https://example.invalid/404.png" />);
    const img = screen.getByRole('img', { name: 'Sanjana Singh' });
    fireEvent.error(img);
    expect(screen.getByText('SS')).toBeInTheDocument();
  });

  it('renders Badge, Kbd, Label, Separator, Skeleton, and Spinner', () => {
    render(
      <div>
        <Badge variant="info">New</Badge>
        <Kbd>Ctrl</Kbd>
        <Label htmlFor="x" required>
          Name
        </Label>
        <Separator decorative={false} />
        <Skeleton data-testid="skel" />
        <Spinner label="Fetching" />
      </div>
    );
    expect(screen.getByText('New')).toBeInTheDocument();
    expect(screen.getByText('Ctrl')).toBeInTheDocument();
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByRole('separator')).toBeInTheDocument();
    expect(screen.getByTestId('skel')).toBeInTheDocument();
    expect(screen.getByRole('status', { name: 'Fetching' })).toBeInTheDocument();
  });

  it('renders Card and SpotlightCard', () => {
    render(
      <div>
        <Card>
          <CardHeader>
            <CardTitle>Title</CardTitle>
            <CardDescription>Desc</CardDescription>
          </CardHeader>
          <CardContent>Body</CardContent>
          <CardFooter>Footer</CardFooter>
        </Card>
        <SpotlightCard data-testid="spot">Glow</SpotlightCard>
      </div>
    );
    expect(screen.getByText('Title')).toBeInTheDocument();
    expect(screen.getByTestId('spot')).toHaveTextContent('Glow');
  });

  it('renders FormField wired with Input and error message', () => {
    render(
      <FormField label="Email" error="Invalid email" required>
        <Input />
      </FormField>
    );
    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Invalid email');
  });

  it('toggles Checkbox and Switch', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <Checkbox label="Agree" />
        <Switch aria-label="Notifications" />
        <Textarea aria-label="Bio" />
      </div>
    );
    const checkbox = screen.getByRole('checkbox', { name: 'Agree' });
    await user.click(checkbox);
    expect(checkbox).toBeChecked();

    const sw = screen.getByRole('switch', { name: 'Notifications' });
    await user.click(sw);
    expect(sw).toHaveAttribute('aria-checked', 'true');

    await user.type(screen.getByRole('textbox', { name: 'Bio' }), 'Hello');
    expect(screen.getByRole('textbox', { name: 'Bio' })).toHaveValue('Hello');
  });

  it('renders EmptyState, StatCard, Progress, and Table', () => {
    render(
      <div>
        <EmptyState title="Nothing here" description="Add an item." />
        <StatCard
          label="Users"
          value="120"
          trend="+10%"
          trendDirection="up"
          sparkline={[1, 2, 3, 4]}
        />
        <Progress label="Coverage" value={80} showValue />
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Button</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    );
    expect(screen.getByText('Nothing here')).toBeInTheDocument();
    expect(screen.getByText('120')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '80');
    expect(screen.getByRole('cell', { name: 'Button' })).toBeInTheDocument();
  });
});
