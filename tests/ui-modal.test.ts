import { describe, expect, it, vi } from 'vitest';
import '../src/index';

describe('ui-modal', () => {
  it('renders dialog only when open', async () => {
    const element = document.createElement('ui-modal');
    document.body.append(element);

    await (element as unknown as { updateComplete: Promise<void> }).updateComplete;
    expect(element.shadowRoot?.querySelector('[role="dialog"]')).toBeNull();

    element.setAttribute('open', '');
    await (element as unknown as { updateComplete: Promise<void> }).updateComplete;
    expect(element.shadowRoot?.querySelector('[role="dialog"]')).not.toBeNull();
  });

  it('emits close event when close button is clicked', async () => {
    const element = document.createElement('ui-modal');
    element.setAttribute('open', '');
    document.body.append(element);

    const handler = vi.fn();
    element.addEventListener('ui-close', handler);

    await (element as unknown as { updateComplete: Promise<void> }).updateComplete;

    const button = element.shadowRoot?.querySelector('.close-btn') as HTMLButtonElement;
    button.click();

    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler.mock.calls[0]?.[0].detail.reason).toBe('button');
  });
});
