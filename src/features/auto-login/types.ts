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

export interface AutoLoginExportPayload {
  schemaVersion: number;
  exportedAt: string;
  items: AutoLoginRule[];
}

export const AUTO_LOGIN_EXPORT_SCHEMA_VERSION = 1;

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

export function buildExportPayload(items: AutoLoginRule[]): AutoLoginExportPayload {
  return {
    schemaVersion: AUTO_LOGIN_EXPORT_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    items,
  };
}

function normalizeRule(raw: unknown): AutoLoginRule | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.urlPattern !== 'string' || !r.urlPattern.trim()) return null;

  const urlPattern = r.urlPattern.trim();
  const name = typeof r.name === 'string' && r.name.trim() ? r.name.trim() : urlPattern;
  const textPatterns = Array.isArray(r.textPatterns)
    ? r.textPatterns.filter((t): t is string => typeof t === 'string' && t.trim().length > 0).map((t) => t.trim())
    : [...DEFAULT_TEXT_PATTERNS];

  const fields = Array.isArray(r.fields)
    ? r.fields
        .filter((f): f is Record<string, unknown> => Boolean(f && typeof f === 'object'))
        .map((f) => ({
          match: typeof f.match === 'string' ? f.match.trim() : '',
          value: typeof f.value === 'string' ? f.value : '',
          isSecret: typeof f.isSecret === 'boolean' ? f.isSecret : undefined,
        }))
        .filter((f) => f.match.length > 0)
    : undefined;

  return {
    id: typeof r.id === 'string' && r.id.trim() ? r.id.trim() : crypto.randomUUID(),
    name,
    enabled: typeof r.enabled === 'boolean' ? r.enabled : true,
    urlPattern,
    textPatterns: textPatterns.length > 0 ? textPatterns : [...DEFAULT_TEXT_PATTERNS],
    fields: fields && fields.length > 0 ? fields : undefined,
    customSelector: typeof r.customSelector === 'string' && r.customSelector.trim() ? r.customSelector.trim() : undefined,
    onlyWhenChained: typeof r.onlyWhenChained === 'boolean' ? r.onlyWhenChained : undefined,
    skipIfPasswordVisible: typeof r.skipIfPasswordVisible === 'boolean' ? r.skipIfPasswordVisible : undefined,
    postLoginLandedPattern:
      typeof r.postLoginLandedPattern === 'string' && r.postLoginLandedPattern.trim()
        ? r.postLoginLandedPattern.trim()
        : undefined,
    postLoginRedirectUrl:
      typeof r.postLoginRedirectUrl === 'string' && r.postLoginRedirectUrl.trim()
        ? r.postLoginRedirectUrl.trim()
        : undefined,
  };
}

export function parseImportPayload(jsonText: string): AutoLoginRule[] | null {
  try {
    const parsed: unknown = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    const obj = parsed as Record<string, unknown>;
    if (!Array.isArray(obj.items)) return null;

    const rules = obj.items.map(normalizeRule).filter((r): r is AutoLoginRule => r !== null);
    return rules;
  } catch {
    return null;
  }
}

export function isDuplicateRule(existing: AutoLoginRule, incoming: AutoLoginRule): boolean {
  if (existing.id === incoming.id) return true;
  return (
    existing.name.trim().toLowerCase() === incoming.name.trim().toLowerCase() &&
    existing.urlPattern.trim().toLowerCase() === incoming.urlPattern.trim().toLowerCase()
  );
}
