import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Avatar, AvatarGroup } from '@structa/ui-react';

const meta: Meta<typeof Avatar> = {
  title: 'Data Display/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['xs','sm','md','lg','xl'] },
    shape: { control: 'select', options: ['circle','square'] },
    color: { control: 'select', options: ['primary','secondary','success','danger','warning','info'] },
  },
};
export default meta;
type Story = StoryObj<typeof Avatar>;

export const Default: Story = { args: { name: 'Aravindhan S', size: 'md' } };

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Avatar name="John Doe" shape="circle" size="lg" />
      <Avatar name="Bob K" shape="square" size="lg" color="secondary" />
      <Avatar name="Alice M" size="lg" color="success" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      {(['xs','sm','md','lg','xl'] as const).map(s => (
        <Avatar key={s} name="AV" size={s} />
      ))}
    </div>
  ),
};

export const Group: Story = {
  render: () => (
    <AvatarGroup max={4}>
      <Avatar name="Alice" />
      <Avatar name="Bob" />
      <Avatar name="Carol" />
      <Avatar name="Dave" />
      <Avatar name="Eve" />
      <Avatar name="Frank" />
    </AvatarGroup>
  ),
};

export const WithStatus: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <Avatar name="Online User" status="online" size="lg" />
      <Avatar name="Busy User" status="busy" size="lg" />
      <Avatar name="Away User" status="away" size="lg" />
      <Avatar name="Offline User" status="offline" size="lg" />
    </div>
  ),
};
