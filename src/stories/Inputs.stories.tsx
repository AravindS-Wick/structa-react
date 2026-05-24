import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import {
  TextField, Textarea, NumberInput, PasswordInput, SearchInput, MaskedInput,
} from '@structa/ui-react';

const meta: Meta<typeof TextField> = {
  title: 'Inputs/TextField',
  component: TextField,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    fullWidth: { control: 'boolean' },
    disabled: { control: 'boolean' },
    error: { control: 'text' },
  },
};
export default meta;
type Story = StoryObj<typeof TextField>;

export const Default: Story = { args: { label: 'Email', placeholder: 'you@example.com', fullWidth: true } };
export const WithError: Story = { args: { label: 'Email', value: 'bad-email', error: 'Enter a valid email address', fullWidth: true } };
export const WithAdornments: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <TextField label="Search" startAdornment={<span>🔍</span>} placeholder="Type to search…" fullWidth />
      <TextField label="Amount" endAdornment={<span>USD</span>} placeholder="0.00" fullWidth />
    </div>
  ),
};
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <TextField label="Small" size="sm" placeholder="small" fullWidth />
      <TextField label="Medium" size="md" placeholder="medium" fullWidth />
      <TextField label="Large" size="lg" placeholder="large" fullWidth />
    </div>
  ),
};

export const TextareaField: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Textarea label="Message" placeholder="Write your message…" rows={4} fullWidth />
      <Textarea label="Bio" showCount maxLength={200} autoResize placeholder="Auto-resizes as you type…" fullWidth />
    </div>
  ),
};

export const NumberFields: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <NumberInput label="Quantity" min={0} max={100} step={1} controls fullWidth />
      <NumberInput label="Price" min={0} precision={2} stepper fullWidth />
    </div>
  ),
};

export const PasswordFields: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <PasswordInput label="Password" placeholder="Enter password" fullWidth />
      <PasswordInput label="Password with strength" showStrength placeholder="Enter strong password" fullWidth />
    </div>
  ),
};

export const SearchFields: Story = {
  render: () => {
    const [q, setQ] = useState('');
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <SearchInput placeholder="Search…" value={q} onChange={e => setQ(e.target.value)} onSearch={v => alert(`Search: ${v}`)} clearable fullWidth />
        <SearchInput placeholder="Debounced search" debounce={400} onSearch={v => console.log('debounced', v)} loading fullWidth />
      </div>
    );
  },
};

export const MaskedInputs: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <MaskedInput label="Phone (US)" preset="phone-us" fullWidth />
      <MaskedInput label="Credit Card" preset="card" fullWidth />
      <MaskedInput label="Date" preset="date" fullWidth />
      <MaskedInput label="Custom (ZIP)" preset="zip" fullWidth />
    </div>
  ),
};
