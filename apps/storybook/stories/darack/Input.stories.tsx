import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input, Button } from '@darack/ui-core'

const meta = {
  title: 'Darack/Input',
  component: Input,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'search'],
    },
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
  },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { placeholder: 'Enter text…' },
}

export const WithLabel: Story = {
  render: () => (
    <div className="flex flex-col gap-1.5 w-72">
      <label className="text-sm font-medium" htmlFor="email">Email</label>
      <Input id="email" type="email" placeholder="you@example.com" />
    </div>
  ),
}

export const Password: Story = {
  args: { type: 'password', placeholder: 'Password' },
}

export const Disabled: Story = {
  args: { placeholder: 'Disabled', disabled: true, value: 'Cannot edit' },
}

export const WithButton: Story = {
  render: () => (
    <div className="flex gap-2 w-80">
      <Input placeholder="Enter email…" type="email" />
      <Button>Subscribe</Button>
    </div>
  ),
}
