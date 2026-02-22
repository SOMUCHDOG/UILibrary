import { describe, expect, it, vi } from 'vitest';
import '../src/index';

describe('ui-tabs', () => {
  it('activates first panel by default', async () => {
    const element = document.createElement('ui-tabs');
    element.innerHTML = `
      <ui-tab-panel tab="Profile">Profile content</ui-tab-panel>
      <ui-tab-panel tab="Security">Security content</ui-tab-panel>
    `;
    document.body.append(element);

    await (element as unknown as { updateComplete: Promise<void> }).updateComplete;
    await Promise.resolve();
    await (element as unknown as { updateComplete: Promise<void> }).updateComplete;

    const panels = element.querySelectorAll('ui-tab-panel');
    expect(panels[0]?.hasAttribute('active')).toBe(true);
    expect(panels[1]?.hasAttribute('active')).toBe(false);
  });

  it('changes selected tab and emits event', async () => {
    const element = document.createElement('ui-tabs');
    element.innerHTML = `
      <ui-tab-panel tab="One">One</ui-tab-panel>
      <ui-tab-panel tab="Two">Two</ui-tab-panel>
    `;
    document.body.append(element);

    const handler = vi.fn();
    element.addEventListener('ui-tab-change', handler);

    await (element as unknown as { updateComplete: Promise<void> }).updateComplete;
    await Promise.resolve();
    await (element as unknown as { updateComplete: Promise<void> }).updateComplete;

    const tabs = Array.from(element.shadowRoot?.querySelectorAll('[role="tab"]') ?? []) as HTMLButtonElement[];
    tabs[1]?.click();
    await (element as unknown as { updateComplete: Promise<void> }).updateComplete;

    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler.mock.calls[0]?.[0].detail.selected).toBe(1);

    const panels = element.querySelectorAll('ui-tab-panel');
    expect(panels[1]?.hasAttribute('active')).toBe(true);
  });
});
