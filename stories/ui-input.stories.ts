import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '../src/index';

const meta: Meta = {
  title: 'Components/Input',
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    name: { control: 'text' },
    placeholder: { control: 'text' },
    required: { control: 'boolean' }
  }
};

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  args: {
    label: 'Email',
    name: 'email',
    placeholder: 'you@example.com',
    required: true
  },
  render: (args) => html`
    <div style="width: 280px;">
      <ui-input
        label=${args.label}
        name=${args.name}
        placeholder=${args.placeholder}
        ?required=${args.required}
      ></ui-input>
    </div>
  `
};
