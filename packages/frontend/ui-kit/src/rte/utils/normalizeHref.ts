const ALLOWED_PROTOCOLS = ['http:', 'https:', 'mailto:'];
const SCHEME = /^([a-z][a-z\d+.-]*):/i;

export const normalizeHref = (input: string): string | null => {
  const value = input.trim();
  if (!value) return null;

  const scheme = value.match(SCHEME);
  // `host:port` is not a scheme: digits after the colon
  const hasScheme = scheme && !/^\d/.test(value.slice(scheme[0].length));
  const candidate = hasScheme ? value : `https://${value}`;

  try {
    const url = new URL(candidate);
    return ALLOWED_PROTOCOLS.includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
};

export const displayHref = (href: string) => href.replace(/^(https?:\/\/|mailto:)/i, '');
