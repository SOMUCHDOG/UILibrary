import axe from 'axe-core';
import { afterEach, describe, expect, it } from 'vitest';
import '../src/index';

const mounted: HTMLElement[] = [];

afterEach(() => {
  mounted.forEach((el) => el.remove());
  mounted.length = 0;
});

async function runAxe(element: HTMLElement) {
  document.body.append(element);
  mounted.push(element);

  await (element as unknown as { updateComplete: Promise<void> }).updateComplete;

  const root = element.shadowRoot;
  if (!root) {
    throw new Error('Expected shadow root for accessibility test');
  }

  const results = await axe.run(root as unknown as Element, {
    rules: {
      region: { enabled: false },
      'color-contrast': { enabled: false }
    }
  });

  expect(results.violations).toHaveLength(0);
}

describe('component accessibility', () => {
  it('ui-button has no critical violations', async () => {
    const button = document.createElement('ui-button');
    button.textContent = 'Submit';
    await runAxe(button);
  });

  it('ui-input has no critical violations', async () => {
    const input = document.createElement('ui-input');
    input.setAttribute('label', 'Email');
    input.setAttribute('name', 'email');
    await runAxe(input);
  });
});
