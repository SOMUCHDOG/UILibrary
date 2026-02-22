import { describe, expect, it, vi } from 'vitest';
import '../src/index';

describe('ui-toast', () => {
  it('renders only when open', async () => {
    const element = document.createElement('ui-toast');
    document.body.append(element);

    await (element as unknown as { updateComplete: Promise<void> }).updateComplete;
    expect(element.shadowRoot?.querySelector('.toast')).toBeNull();

    element.setAttribute('open', '');
    await (element as unknown as { updateComplete: Promise<void> }).updateComplete;
    expect(element.shadowRoot?.querySelector('.toast')).not.toBeNull();
  });

  it('emits close event on dismiss click', async () => {
    const element = document.createElement('ui-toast');
    element.setAttribute('open', '');
    document.body.append(element);

    const handler = vi.fn();
    element.addEventListener('ui-toast-close', handler);

    await (element as unknown as { updateComplete: Promise<void> }).updateComplete;

    const button = element.shadowRoot?.querySelector('button') as HTMLButtonElement;
    button.click();

    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler.mock.calls[0]?.[0].detail.reason).toBe('button');
  });
});
