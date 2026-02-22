import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '../src/index';

const meta: Meta = {
  title: 'Components/Card',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  render: () => html`
    <div style="width: 320px;">
      <ui-card>
        <span slot="header">Plan Summary</span>
        <p>Upgrade before April 1 to keep unlimited usage.</p>
        <ui-button slot="footer" variant="secondary" size="sm">Review</ui-button>
      </ui-card>
    </div>
  `
};
