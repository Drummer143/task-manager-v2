import { describe, expect, it } from 'vitest';
import { displayHref, normalizeHref } from './normalizeHref';

describe('normalizeHref', () => {
  it.each([
    ['https://verso.app/releases', 'https://verso.app/releases'],
    ['http://verso.app', 'http://verso.app/'],
    ['verso.app/releases', 'https://verso.app/releases'],
    ['  verso.app  ', 'https://verso.app/'],
    ['localhost:3000', 'https://localhost:3000/'],
    ['verso.app:8080/x', 'https://verso.app:8080/x'],
    ['mailto:team@verso.app', 'mailto:team@verso.app'],
    ['HTTPS://verso.app', 'https://verso.app/'],
  ])('allows %s as %s', (input, href) => {
    expect(normalizeHref(input)).toBe(href);
  });

  // eslint-disable-next-line no-script-url -- the scheme under test, never run
  it.each(['', '   ', 'javascript:alert(1)', 'ftp://verso.app', 'data:text/html,x', 'http://'])(
    'does not allow %j',
    (input) => {
      expect(normalizeHref(input)).toBeNull();
    },
  );
});

describe('displayHref', () => {
  it.each([
    ['https://verso.app/releases', 'verso.app/releases'],
    ['http://verso.app/', 'verso.app/'],
    ['mailto:team@verso.app', 'team@verso.app'],
  ])('shows %s as %s', (href, shown) => {
    expect(displayHref(href)).toBe(shown);
  });
});
