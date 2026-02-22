import { describe, expect, it } from 'vitest';
import '../src/index';

describe('ui-badge', () => {
  it('applies tone class', async () => {
    const element = document.createElement('ui-badge');
    element.setAttribute('tone', 'success');
    element.textContent = 'Ready';
    document.body.append(element);

    await (element as unknown as { updateComplete: Promise<void> }).updateComplete;

    const badge = element.shadowRoot?.querySelector('span');
    expect(badge?.className).toBe('success');
  });
});
