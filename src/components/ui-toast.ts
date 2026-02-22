import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ui-toast')
export class UiToast extends LitElement {
  @property({ type: Boolean, reflect: true })
  open = false;

  @property({ type: Number })
  duration = 4000;

  @property({ type: String })
  tone: 'info' | 'success' | 'warning' | 'danger' = 'info';

  private timeoutId?: number;

  static styles = css`
    :host {
      display: contents;
    }

    .toast {
      position: fixed;
      right: 1rem;
      bottom: 1rem;
      min-width: 240px;
      max-width: 420px;
      border: 1px solid transparent;
      border-radius: 0.7rem;
      padding: 0.8rem 0.9rem;
      box-shadow: 0 12px 28px rgba(15, 23, 42, 0.2);
      color: #0f172a;
      z-index: 1000;
      background: #e0f2fe;
      border-color: #7dd3fc;
    }

    .success {
      background: #dcfce7;
      border-color: #86efac;
      color: #166534;
    }

    .warning {
      background: #fef9c3;
      border-color: #fde047;
      color: #854d0e;
    }

    .danger {
      background: #fee2e2;
      border-color: #fca5a5;
      color: #991b1b;
    }

    .meta {
      display: flex;
      justify-content: space-between;
      gap: 0.6rem;
      align-items: start;
    }

    button {
      border: none;
      background: transparent;
      color: inherit;
      font-size: 0.9rem;
      cursor: pointer;
      font-weight: 700;
      line-height: 1;
      padding: 0.1rem;
    }
  `;

  protected updated(changed: Map<string, unknown>) {
    if (changed.has('open')) {
      this.scheduleAutoClose();
    }
  }

  private scheduleAutoClose() {
    if (this.timeoutId) {
      window.clearTimeout(this.timeoutId);
      this.timeoutId = undefined;
    }

    if (this.open && this.duration > 0) {
      this.timeoutId = window.setTimeout(() => this.close('timeout'), this.duration);
    }
  }

  close(reason: 'button' | 'timeout' = 'button') {
    this.open = false;
    this.dispatchEvent(
      new CustomEvent('ui-toast-close', {
        detail: { reason },
        bubbles: true,
        composed: true
      })
    );
  }

  render() {
    if (!this.open) {
      return null;
    }

    return html`
      <div class=${`toast ${this.tone}`} role="status" aria-live="polite">
        <div class="meta">
          <div><slot></slot></div>
          <button type="button" @click=${() => this.close('button')} aria-label="Dismiss notification">
            x
          </button>
        </div>
      </div>
    `;
  }
}
