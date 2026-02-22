import { describe, expect, it, vi } from 'vitest';
import '../src/index';

describe('ui-input', () => {
  it('emits ui-input event with name and value', async () => {
    const element = document.createElement('ui-input');
    element.setAttribute('name', 'email');
    document.body.append(element);

    const handler = vi.fn();
    element.addEventListener('ui-input', handler);

    await (element as unknown as { updateComplete: Promise<void> }).updateComplete;

    const input = element.shadowRoot?.querySelector('input') as HTMLInputElement;
    input.value = 'test@example.com';
    input.dispatchEvent(new Event('input', { bubbles: true }));

    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler.mock.calls[0]?.[0].detail).toEqual({
      name: 'email',
      value: 'test@example.com'
    });
  });
});
