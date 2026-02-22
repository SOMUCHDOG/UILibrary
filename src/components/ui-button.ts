import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ui-button')
export class UiButton extends LitElement {
  @property({ type: String })
  variant: 'primary' | 'secondary' | 'ghost' = 'primary';

  @property({ type: String })
  size: 'sm' | 'md' | 'lg' = 'md';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  static styles = css`
    :host {
      display: inline-flex;
    }

    button {
      border: 1px solid transparent;
      border-radius: 0.625rem;
      cursor: pointer;
      font-size: 0.95rem;
      font-weight: 600;
      line-height: 1;
      transition: transform 120ms ease, background-color 120ms ease, color 120ms ease;
    }

    button:focus-visible {
      outline: 2px solid #0ea5e9;
      outline-offset: 2px;
    }

    button:disabled {
      cursor: not-allowed;
      opacity: 0.5;
      transform: none;
    }

    button:hover:not(:disabled) {
      transform: translateY(-1px);
    }

    .sm {
      padding: 0.45rem 0.75rem;
    }

    .md {
      padding: 0.65rem 1rem;
    }

    .lg {
      padding: 0.85rem 1.2rem;
    }

    .primary {
      background: #0f766e;
      color: #f0fdfa;
    }

    .primary:hover:not(:disabled) {
      background: #115e59;
    }

    .secondary {
      background: #f8fafc;
      border-color: #cbd5e1;
      color: #0f172a;
    }

    .secondary:hover:not(:disabled) {
      background: #f1f5f9;
    }

    .ghost {
      background: transparent;
      color: #0f172a;
    }

    .ghost:hover:not(:disabled) {
      background: #e2e8f0;
    }
  `;

  render() {
    return html`
      <button class=${`${this.variant} ${this.size}`} ?disabled=${this.disabled}>
        <slot></slot>
      </button>
    `;
  }
}
