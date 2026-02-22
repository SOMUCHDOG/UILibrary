import { LitElement, css, html } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('ui-card')
export class UiCard extends LitElement {
  static styles = css`
    :host {
      display: block;
      border: 1px solid #dbe4ee;
      border-radius: 0.85rem;
      background: #ffffff;
      box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
      overflow: hidden;
    }

    .section {
      padding: 1rem;
    }

    .header {
      border-bottom: 1px solid #e2e8f0;
      font-weight: 600;
    }

    .footer {
      border-top: 1px solid #e2e8f0;
    }
  `;

  render() {
    return html`
      <div class="section header"><slot name="header"></slot></div>
      <div class="section"><slot></slot></div>
      <div class="section footer"><slot name="footer"></slot></div>
    `;
  }
}
