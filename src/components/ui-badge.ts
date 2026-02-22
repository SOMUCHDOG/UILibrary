import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ui-badge')
export class UiBadge extends LitElement {
  @property({ type: String })
  tone: 'neutral' | 'success' | 'warning' | 'danger' = 'neutral';

  static styles = css`
    :host {
      display: inline-flex;
    }

    span {
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 600;
      padding: 0.2rem 0.6rem;
      border: 1px solid transparent;
    }

    .neutral {
      background: #f1f5f9;
      color: #0f172a;
      border-color: #cbd5e1;
    }

    .success {
      background: #dcfce7;
      color: #166534;
      border-color: #86efac;
    }

    .warning {
      background: #fef9c3;
      color: #854d0e;
      border-color: #fde047;
    }

    .danger {
      background: #fee2e2;
      color: #991b1b;
      border-color: #fca5a5;
    }
  `;

  render() {
    return html`<span class=${this.tone}><slot></slot></span>`;
  }
}
