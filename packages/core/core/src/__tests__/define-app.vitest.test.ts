import { describe, expect, test } from 'vitest';

import { defineApp } from '../factories';

describe('factories.defineApp', () => {
  test('returns the module it receives', () => {
    const app = { register() {}, bootstrap() {} };

    expect(defineApp(app)).toBe(app);
  });

  test('adds no key, so the src/index validation still sees only the lifecycles', () => {
    const app = defineApp({ bootstrap() {} });

    expect(Reflect.ownKeys(app)).toEqual(['bootstrap']);
  });
});
