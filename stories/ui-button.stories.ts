import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '../src/index';

const meta: Meta = {
  title: 'Components/Button',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'ghost']
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg']
    },
    disabled: { control: 'boolean' },
    label: { control: 'text' }
  }
};

export default meta;
type Story = StoryObj;

export const Playground: Story = {
  args: {
    variant: 'primary',
    size: 'md',
    disabled: false,
    label: 'Save changes'
  },
  render: (args) => html`
    <ui-button variant=${args.variant} size=${args.size} ?disabled=${args.disabled}>
      ${args.label}
    </ui-button>
  `
};
