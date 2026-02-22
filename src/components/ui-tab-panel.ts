import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('ui-tab-panel')
export class UiTabPanel extends LitElement {
  @property({ type: String })
  tab = '';

  @property({ type: Boolean, reflect: true })
  active = false;

  static styles = css`
    :host {
      display: none;
      color: #334155;
      padding: 1rem 0;
    }

    :host([active]) {
      display: block;
    }
  `;

  render() {
    return html`<slot></slot>`;
  }
}
