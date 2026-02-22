import { describe, expect, it } from 'vitest';
import '../src/index';

describe('ui-button', () => {
  it('renders slotted text', async () => {
    const element = document.createElement('ui-button');
    element.textContent = 'Save';
    document.body.append(element);

    await (element as unknown as { updateComplete: Promise<void> }).updateComplete;

    const slot = element.shadowRoot?.querySelector('slot');
    const assigned = slot?.assignedNodes({ flatten: true }) ?? [];
    expect(assigned[0]?.textContent?.trim()).toBe('Save');
  });

  it('reflects disabled state to inner button', async () => {
    const element = document.createElement('ui-button');
    element.setAttribute('disabled', '');
    document.body.append(element);

    await (element as unknown as { updateComplete: Promise<void> }).updateComplete;

    const button = element.shadowRoot?.querySelector('button');
    expect(button?.disabled).toBe(true);
  });
});
