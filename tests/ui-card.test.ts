import { describe, expect, it } from 'vitest';
import '../src/index';

describe('ui-card', () => {
  it('renders header, body, and footer slots', async () => {
    const element = document.createElement('ui-card');
    element.innerHTML = `
      <span slot="header">Profile</span>
      <p>Body content</p>
      <span slot="footer">Actions</span>
    `;
    document.body.append(element);

    await (element as unknown as { updateComplete: Promise<void> }).updateComplete;

    const slots = element.shadowRoot?.querySelectorAll('slot');
    expect(slots?.length).toBe(3);
  });
});
