import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '../src/index';

const meta: Meta = {
  title: 'Components/Modal',
  tags: ['autodocs'],
  argTypes: {
    open: { control: 'boolean' },
    heading: { control: 'text' }
  }
};

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  args: {
    open: true,
    heading: 'Edit profile'
  },
  render: (args) => html`
    <ui-modal ?open=${args.open} heading=${args.heading}>
      Update your profile details and save when finished.
      <ui-button slot="footer" variant="primary">Save</ui-button>
    </ui-modal>
  `
};
