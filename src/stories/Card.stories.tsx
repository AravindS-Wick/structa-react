import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Card, CardHeader, CardBody, CardFooter, Paper, Button, Typography, Avatar } from '@structa/ui-react';

const meta: Meta<typeof Card> = {
  title: 'Layout/Card',
  component: Card,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <Card style={{ maxWidth: 360 }}>
      <CardHeader>
        <Typography variant="h5">Card Title</Typography>
      </CardHeader>
      <CardBody>
        <Typography variant="body2">Some quick example text to build on the card title and make up the bulk of the card&apos;s content.</Typography>
      </CardBody>
      <CardFooter>
        <Button variant="primary" size="sm">Action</Button>
        <Button variant="ghost" size="sm">Cancel</Button>
      </CardFooter>
    </Card>
  ),
};

export const ProfileCard: Story = {
  render: () => (
    <Card style={{ maxWidth: 300, textAlign: 'center', padding: '24px 16px' }}>
      <CardBody>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <Avatar name="Aravindhan S" size="xl" />
          <Typography variant="h5">Aravindhan S</Typography>
          <Typography variant="body2" muted>Senior Frontend Engineer</Typography>
          <Button variant="primary" size="sm">Follow</Button>
        </div>
      </CardBody>
    </Card>
  ),
};

export const PaperVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      {([0,1,2,3,4] as const).map(e => (
        <Paper key={e} elevation={e} style={{ padding: 16, width: 120, textAlign: 'center' }}>
          elevation {e}
        </Paper>
      ))}
    </div>
  ),
};
