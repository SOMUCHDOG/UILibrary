import { LitElement, css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import './ui-tab-panel';
import type { UiTabPanel } from './ui-tab-panel';

@customElement('ui-tabs')
export class UiTabs extends LitElement {
  @property({ type: Number })
  selected = 0;

  @state()
  private panels: UiTabPanel[] = [];

  static styles = css`
    :host {
      display: block;
    }

    .tab-list {
      display: flex;
      gap: 0.35rem;
      border-bottom: 1px solid #dbe4ee;
      flex-wrap: wrap;
    }

    .tab {
      border: none;
      border-radius: 0.5rem 0.5rem 0 0;
      background: #f8fafc;
      color: #334155;
      padding: 0.55rem 0.8rem;
      font-weight: 600;
      cursor: pointer;
    }

    .tab[aria-selected='true'] {
      color: #0f172a;
      background: #e2e8f0;
    }

    .tab:focus-visible {
      outline: 2px solid #0ea5e9;
      outline-offset: 2px;
    }
  `;

  private updatePanels() {
    this.panels.forEach((panel, index) => {
      panel.active = index === this.selected;
    });
  }

  protected updated(): void {
    this.updatePanels();
  }

  private select(index: number) {
    if (index < 0 || index >= this.panels.length || index === this.selected) {
      return;
    }

    this.selected = index;
    this.dispatchEvent(
      new CustomEvent('ui-tab-change', {
        detail: { selected: this.selected },
        bubbles: true,
        composed: true
      })
    );
  }

  private onSlotChange = (event: Event) => {
    const slot = event.target as HTMLSlotElement;
    this.panels = slot.assignedElements({ flatten: true }).filter((element): element is UiTabPanel => {
      return element.tagName.toLowerCase() === 'ui-tab-panel';
    });

    if (this.selected >= this.panels.length) {
      this.selected = 0;
    }

    this.updatePanels();
  };

  render() {
    const tabs = this.panels.length ? this.panels : [];

    return html`
      <div class="tab-list" role="tablist" aria-label="Tabs">
        ${tabs.map(
          (panel, index) => html`
            <button
              class="tab"
              type="button"
              role="tab"
              aria-selected=${index === this.selected ? 'true' : 'false'}
              aria-controls=${`panel-${index}`}
              @click=${() => this.select(index)}
            >
              ${panel.tab || `Tab ${index + 1}`}
            </button>
          `
        )}
      </div>
      <slot @slotchange=${this.onSlotChange}></slot>
    `;
  }
}
