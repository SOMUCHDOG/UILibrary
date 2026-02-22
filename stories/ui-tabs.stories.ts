import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '../src/index';

const meta: Meta = {
  title: 'Components/Tabs',
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  render: () => html`
    <div style="width: 440px;">
      <ui-tabs>
        <ui-tab-panel tab="Overview">Overview content for the account.</ui-tab-panel>
        <ui-tab-panel tab="Billing">Billing details and invoices.</ui-tab-panel>
        <ui-tab-panel tab="Security">Security settings and activity.</ui-tab-panel>
      </ui-tabs>
    </div>
  `
};
