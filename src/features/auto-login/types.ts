export interface AutoLoginField {
  match: string;
  value: string;
  isSecret?: boolean;
}

export interface AutoLoginRule {
  id: string;
  name: string;
  enabled: boolean;
  urlPattern: string;
  textPatterns: string[];
  fields?: AutoLoginField[];
  customSelector?: string;
  onlyWhenChained?: boolean;
  skipIfPasswordVisible?: boolean;
  postLoginLandedPattern?: string;
  postLoginRedirectUrl?: string;
}

export interface AutoLoginConfig {
  enabled: boolean;
  accountDomains: string[];
  cooldownMs: number;
  maxWaitMs: number;
  rules: AutoLoginRule[];
}

export interface AutoLoginLog {
  timestamp: number;
  ruleName: string;
  step: 'fields-filled' | 'rule-clicked' | 'post-login-redirect' | 'skipped' | 'error';
  detail: string;
}

export const AUTO_LOGIN_CONFIG_KEY = 'feat:auto-login:config';
export const AUTO_LOGIN_LOGS_KEY = 'feat:auto-login:logs';

export const DEFAULT_TEXT_PATTERNS = [
  'login',
  'sign in',
  'đăng nhập',
  'sso',
  'microsoft',
  'continue with microsoft',
  'login with o365',
];

export const DEFAULT_MICROSOFT_RULE: AutoLoginRule = {
  id: 'microsoft-sso',
  name: 'Microsoft SSO (@vng)',
  enabled: true,
  urlPattern: '*://login.microsoftonline.com/*',
  textPatterns: ['@vng.com.vn', '@vng'],
  onlyWhenChained: true,
  skipIfPasswordVisible: true,
};

export const DEFAULT_AUTO_LOGIN_CONFIG: AutoLoginConfig = {
  enabled: true,
  accountDomains: ['@vng.com.vn', '@vng'],
  cooldownMs: 15000,
  maxWaitMs: 10000,
  rules: [
    {
      id: 'cstool-zalopay',
      name: 'CSTool ZaloPay',
      enabled: true,
      urlPattern: '*://qc-support.zalopay.vn/*/signin*',
      textPatterns: [...DEFAULT_TEXT_PATTERNS],
      postLoginLandedPattern: '*://qc-support.zalopay.vn/ce/master/v4*',
    },
    DEFAULT_MICROSOFT_RULE,
  ],
};

/**
 * Matches a URL against a user-configured pattern:
 * - Regex literal: `/pattern/flags` (e.g. `/https:\\/\\/(qc|stg)-support\\.zalopay\\.vn/i`)
 * - Wildcard: `*` (e.g. `*://qc-support.zalopay.vn/.../signin*`)
 * - Plain substring/prefix match
 */
export function matchUrlPattern(url: string, pattern: string): boolean {
  const trimmed = pattern.trim();
  if (!trimmed) return false;

  // Support /regex/flags syntax
  const regexMatch = trimmed.match(/^\/(.+)\/([a-z]*)$/i);
  if (regexMatch) {
    try {
      return new RegExp(regexMatch[1], regexMatch[2] || 'i').test(url);
    } catch {
      return false;
    }
  }

  if (!trimmed.includes('*')) {
    return url.toLowerCase().includes(trimmed.toLowerCase());
  }

  const escapeRegex = (s: string) => s.replace(new RegExp('[.+?^${}()|[\\]\\\\]', 'g'), '\\$&');
  const patternBody = trimmed.split('*').map(escapeRegex).join('.*');
  try {
    return new RegExp(`^${patternBody}$`, 'i').test(url);
  } catch {
    return false;
  }
}

/**
 * Extracts a Chrome host permission origin pattern (without port) from a URL or wildcard pattern.
 * Example: `https://qc-support.zalopay.vn:8443/signin` -> `https://qc-support.zalopay.vn/*`
 */
export function extractOriginPattern(urlOrPattern: string): string | null {
  const trimmed = urlOrPattern.trim();
  if (!trimmed) return null;

  const match = trimmed.match(/^(https?|\*):\/\/([^/]+)/i);
  if (!match) return null;

  const scheme = match[1].toLowerCase() === 'http' ? 'http' : 'https';
  const hostWithoutPort = match[2].replace(/:\d+$/, '');
  if (!hostWithoutPort) return null;

  return `${scheme}://${hostWithoutPort}/*`;
}
