import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ui-modal')
export class UiModal extends LitElement {
  @property({ type: Boolean, reflect: true })
  open = false;

  @property({ type: String })
  heading = 'Dialog';

  static styles = css`
    :host {
      display: contents;
    }

    .backdrop {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.45);
      display: grid;
      place-items: center;
      padding: 1rem;
      z-index: 999;
    }

    .panel {
      width: min(560px, 100%);
      background: #ffffff;
      border-radius: 0.85rem;
      border: 1px solid #dbe4ee;
      box-shadow: 0 24px 60px rgba(15, 23, 42, 0.2);
      overflow: hidden;
    }

    header,
    footer {
      padding: 0.9rem 1rem;
      border-bottom: 1px solid #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }

    footer {
      border-bottom: none;
      border-top: 1px solid #e2e8f0;
      justify-content: flex-end;
    }

    h2 {
      margin: 0;
      font-size: 1.05rem;
      color: #0f172a;
    }

    .content {
      padding: 1rem;
      color: #334155;
    }

    .close-btn {
      border: 1px solid #cbd5e1;
      background: #f8fafc;
      border-radius: 0.45rem;
      padding: 0.35rem 0.5rem;
      line-height: 1;
      cursor: pointer;
      color: #0f172a;
    }

    .close-btn:focus-visible {
      outline: 2px solid #0ea5e9;
      outline-offset: 2px;
    }
  `;

  connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener('keydown', this.onKeydown);
  }

  disconnectedCallback(): void {
    window.removeEventListener('keydown', this.onKeydown);
    super.disconnectedCallback();
  }

  private onKeydown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && this.open) {
      this.close('escape');
    }
  };

  private onBackdropClick = (event: MouseEvent) => {
    if (event.target === event.currentTarget) {
      this.close('backdrop');
    }
  };

  close(reason: 'escape' | 'backdrop' | 'button' = 'button') {
    this.open = false;
    this.dispatchEvent(
      new CustomEvent('ui-close', {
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
      <div class="backdrop" @click=${this.onBackdropClick}>
        <section class="panel" role="dialog" aria-modal="true" aria-label=${this.heading}>
          <header>
            <h2>${this.heading}</h2>
            <button class="close-btn" type="button" @click=${() => this.close('button')} aria-label="Close dialog">
              Close
            </button>
          </header>
          <div class="content">
            <slot></slot>
          </div>
          <footer>
            <slot name="footer"></slot>
          </footer>
        </section>
      </div>
    `;
  }
}
