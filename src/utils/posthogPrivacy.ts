import type { CaptureResult } from 'posthog-js';

const PUBLIC_PATHS = new Set([
  '/', '/home', '/who-we-are', '/about', '/services', '/our-services',
  '/the-8-arms', '/eight-arms', '/arms', '/portfolio', '/projects', '/blog',
  '/insights', '/software', '/systems', '/products-software', '/contact',
  '/privacy', '/privacy-policy', '/terms', '/terms-of-service', '/legal',
  '/branding', '/digital-marketing', '/web-ecommerce', '/creative-studio',
  '/digital-products', '/brand-strategy', '/content-creation', '/seo-growth',
]);
export const SITE_HOSTS = new Set(['pulseocto.com', 'www.pulseocto.com']);

export function publicPath(pathname: string): string | null {
  const path = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (PUBLIC_PATHS.has(path)) return path;
  if (/^\/(arm|service)-[1-8]$/.test(path)) return path;
  if (path.startsWith('/blog/')) return '/blog';
  return null;
}

const EVENTS = new Set(['$pageview', '$pageleave', '$autocapture', 'contact_action_click', 'eight_arm_click']);
const SAFE_PROPERTIES = new Set([
  '$lib', '$lib_version',
  '$browser', '$browser_version', '$os', '$os_version', '$device_type',
  '$screen_height', '$screen_width', '$viewport_height', '$viewport_width',
  '$session_id', '$window_id', '$event_type', '$prev_pageview_duration',
  '$prev_pageview_max_scroll', '$prev_pageview_max_scroll_percentage',
]);

function safeOrigin(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.origin : undefined;
  } catch {
    return undefined;
  }
}

// Only explicitly approved, low-risk fields leave the browser. Never forward
// UI text, DOM attributes, full referrers, URL queries, or form contents.
export function redactAnalytics(event: CaptureResult | null): CaptureResult | null {
  if (!event || !EVENTS.has(event.event)) return null;
  const raw = event.properties;
  if (typeof raw.$current_url !== 'string') return null;
  let url: URL;
  try { url = new URL(raw.$current_url); } catch { return null; }
  const path = publicPath(url.pathname);
  if (!SITE_HOSTS.has(url.hostname) || !path || url.searchParams.has('card') ||
      url.searchParams.get('page') === 'card' || /^(#\/?)(card|vcard|studio-admin)(?:\/|$)/i.test(url.hash)) return null;

  if (raw.distinct_id !== '$posthog_cookieless') return null;
  const properties: CaptureResult['properties'] = { distinct_id: '$posthog_cookieless' };
  for (const key of SAFE_PROPERTIES) {
    const value = raw[key];
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') properties[key] = value;
  }
  properties.$current_url = url.origin + path;
  properties.$pathname = path;
  properties.$host = url.hostname;
  properties.$process_person_profile = false;
  const referrer = safeOrigin(raw.$referrer);
  if (referrer) {
    properties.$referrer = referrer;
    properties.$referring_domain = new URL(referrer).hostname;
  }
  const channel = raw.contact_channel;
  if (event.event === 'contact_action_click') {
    if (!['email', 'whatsapp', 'phone', 'proposal_button', 'email_button'].includes(channel)) return null;
    properties.contact_channel = channel;
  }
  if (event.event === 'eight_arm_click') {
    if (!Number.isInteger(raw.arm_id) || raw.arm_id < 1 || raw.arm_id > 8) return null;
    properties.arm_id = raw.arm_id;
  }
  return { uuid: event.uuid, event: event.event, properties, timestamp: event.timestamp };
}
