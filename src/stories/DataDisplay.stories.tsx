import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import {
  List, ListItem, ListItemText, ListItemIcon, ListItemAction,
  Timeline, TimelineItem,
  Stat, StatGroup,
  EmptyState,
  Table, Th, Td,
} from '@structa/ui-react';

const meta: Meta = { title: 'Data Display/List', tags: ['autodocs'] };
export default meta;
type Story = StoryObj;

export const ListVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
      <List style={{ minWidth: 240 }}>
        {['Apple','Banana','Cherry','Dragonfruit'].map(item => (
          <ListItem key={item}><ListItemText primary={item} /></ListItem>
        ))}
      </List>
      <List style={{ minWidth: 300 }}>
        <ListItem>
          <ListItemIcon><span>📧</span></ListItemIcon>
          <ListItemText primary="Inbox" secondary="4 new messages" />
          <ListItemAction><span className="av-badge av-badge-primary">4</span></ListItemAction>
        </ListItem>
        <ListItem>
          <ListItemIcon><span>⭐</span></ListItemIcon>
          <ListItemText primary="Starred" secondary="No new items" />
        </ListItem>
        <ListItem disabled>
          <ListItemIcon><span>🗑</span></ListItemIcon>
          <ListItemText primary="Trash" secondary="Disabled item" />
        </ListItem>
      </List>
    </div>
  ),
};

export const TimelineDemo: Story = {
  render: () => (
    <Timeline>
      <TimelineItem title="Project created" time="9:00 AM" icon={<span>🚀</span>} variant="primary">
        Initial project setup completed.
      </TimelineItem>
      <TimelineItem title="First commit" time="10:30 AM" icon={<span>💾</span>} variant="success">
        Added base component library structure.
      </TimelineItem>
      <TimelineItem title="Review pending" time="2:00 PM" icon={<span>👀</span>} variant="warning">
        Waiting for design review.
      </TimelineItem>
      <TimelineItem title="Deployed to production" time="5:45 PM" icon={<span>✅</span>} variant="success">
        v1.0.0 released to npm.
      </TimelineItem>
    </Timeline>
  ),
};

export const Stats: Story = {
  render: () => (
    <StatGroup>
      <Stat label="Total Users" value="24,521" delta={12.5} deltaLabel="vs last month" />
      <Stat label="Revenue" value="$48,290" prefix="$" delta={-3.2} deltaLabel="vs last month" />
      <Stat label="Conversion" value="3.6%" delta={0.8} deltaLabel="vs last week" />
      <Stat label="Avg. Session" value="4m 32s" delta={0} />
    </StatGroup>
  ),
};

export const EmptyStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <EmptyState
        icon={<span style={{ fontSize: 48 }}>📭</span>}
        title="No messages yet"
        description="When you receive messages, they'll show up here."
        action={{ label: 'Compose message', onClick: () => {} }}
      />
      <EmptyState
        icon={<span style={{ fontSize: 48 }}>❌</span>}
        title="Something went wrong"
        description="We couldn't load your data. Please try again."
        action={{ label: 'Retry', onClick: () => {} }}
        variant="error"
      />
    </div>
  ),
};

export const TableDemo: Story = {
  render: () => (
    <Table striped hoverable bordered>
      <thead>
        <tr>
          <Th>Name</Th><Th>Email</Th><Th>Role</Th><Th align="right">Score</Th>
        </tr>
      </thead>
      <tbody>
        {[
          { name: 'Alice', email: 'alice@example.com', role: 'Admin', score: 98 },
          { name: 'Bob', email: 'bob@example.com', role: 'User', score: 72 },
          { name: 'Carol', email: 'carol@example.com', role: 'Viewer', score: 55 },
        ].map(r => (
          <tr key={r.name}>
            <Td>{r.name}</Td><Td>{r.email}</Td><Td>{r.role}</Td><Td align="right">{r.score}</Td>
          </tr>
        ))}
      </tbody>
    </Table>
  ),
};
