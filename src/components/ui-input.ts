import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ui-input')
export class UiInput extends LitElement {
  @property({ type: String })
  label = '';

  @property({ type: String })
  placeholder = '';

  @property({ type: String })
  value = '';

  @property({ type: Boolean, reflect: true })
  required = false;

  @property({ type: String })
  name = '';

  static styles = css`
    :host {
      display: block;
    }

    label {
      color: #334155;
      display: inline-flex;
      font-size: 0.9rem;
      font-weight: 600;
      margin-bottom: 0.4rem;
    }

    input {
      width: 100%;
      box-sizing: border-box;
      border: 1px solid #cbd5e1;
      border-radius: 0.625rem;
      padding: 0.65rem 0.8rem;
      font-size: 0.95rem;
      color: #0f172a;
    }

    input:focus-visible {
      outline: 2px solid #0ea5e9;
      outline-offset: 2px;
      border-color: #0ea5e9;
    }
  `;

  private onInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.value = target.value;

    this.dispatchEvent(
      new CustomEvent('ui-input', {
        detail: {
          name: this.name,
          value: this.value
        },
        bubbles: true,
        composed: true
      })
    );
  }

  render() {
    const id = this.name || 'ui-input';

    return html`
      ${this.label
        ? html`<label for=${id}>${this.label}${this.required ? ' *' : ''}</label>`
        : null}
      <input
        id=${id}
        name=${this.name}
        .value=${this.value}
        ?required=${this.required}
        placeholder=${this.placeholder}
        @input=${this.onInput}
      />
    `;
  }
}
