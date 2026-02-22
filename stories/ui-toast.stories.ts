import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '../src/index';

const meta: Meta = {
  title: 'Components/Toast',
  tags: ['autodocs'],
  argTypes: {
    open: { control: 'boolean' },
    tone: {
      control: { type: 'select' },
      options: ['info', 'success', 'warning', 'danger']
    },
    message: { control: 'text' }
  }
};

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  args: {
    open: true,
    tone: 'info',
    message: 'Changes saved successfully.'
  },
  render: (args) => html`<ui-toast ?open=${args.open} tone=${args.tone}>${args.message}</ui-toast>`
};
