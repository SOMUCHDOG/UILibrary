import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '../src/index';

const meta: Meta = {
  title: 'Components/Badge',
  tags: ['autodocs'],
  argTypes: {
    tone: {
      control: { type: 'select' },
      options: ['neutral', 'success', 'warning', 'danger']
    },
    label: { control: 'text' }
  }
};

export default meta;
type Story = StoryObj;

export const Status: Story = {
  args: {
    tone: 'success',
    label: 'Operational'
  },
  render: (args) => html`<ui-badge tone=${args.tone}>${args.label}</ui-badge>`
};
