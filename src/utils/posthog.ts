import type { PostHogConfig } from 'posthog-js';
import { publicPath, redactAnalytics, SITE_HOSTS } from './posthogPrivacy';

const env = (import.meta as unknown as { env?: Record<string, string | boolean | undefined> }).env;
let started = false;

function privacyBlocked() {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (nav.globalPrivacyControl === true || nav.doNotTrack === '1') return true;
  try {
    return Boolean(window.localStorage.getItem('pulseocto_studio_owner_token'));
  } catch {
    return true;
  }
}

export async function initPostHog(): Promise<void> {
  if (started || !SITE_HOSTS.has(location.hostname) || privacyBlocked()) return;
  const token = typeof env?.VITE_POSTHOG_PROJECT_TOKEN === 'string' ? env.VITE_POSTHOG_PROJECT_TOKEN.trim() : '';
  const host = typeof env?.VITE_POSTHOG_HOST === 'string' ? env.VITE_POSTHOG_HOST.trim() : '';
  if (!token || !host) {
    if (env?.DEV) console.warn('VITE_POSTHOG_PROJECT_TOKEN and VITE_POSTHOG_HOST are required by PostHog; analytics are disabled.');
    return;
  }
  started = true;
  try {
    const { default: posthog } = await import('posthog-js');
    if (privacyBlocked()) return;
    const config: Partial<PostHogConfig> = {
      api_host: host,
      defaults: '2026-08-30',
      capture_pageview: 'history_change',
      capture_pageleave: true,
      cookieless_mode: 'always',
      person_profiles: 'never',
      respect_dnt: true,
      disable_session_recording: true,
      enable_recording_console_log: false,
      capture_heatmaps: false,
      capture_exceptions: false,
      disable_surveys: true,
      disable_web_experiments: true,
      advanced_disable_flags: true,
      disable_external_dependency_loading: true,
      capture_webmcp: false,
      capture_performance: { network_timing: false, web_vitals: false },
      mask_all_text: true,
      mask_all_element_attributes: true,
      mask_personal_data_properties: true,
      disable_capture_url_hashes: true,
      autocapture: {
        dom_event_allowlist: ['click'],
        css_selector_allowlist: [
          'a[href^="/"]', '[data-arm-id]', '#submit-proposal-btn',
          '#submit-email-btn', 'a[href^="mailto:"]', 'a[href^="tel:"]', 'a[href*="wa.me"]',
        ],
        css_selector_ignorelist: ['.ph-no-autocapture', '[data-ph-no-autocapture]', 'input', 'textarea', 'select', '[contenteditable]'],
        capture_value_css_selector_allowlist: [],
        capture_copied_text: false,
      },
      before_send: event => privacyBlocked() ? null : redactAnalytics(event),
    };
    posthog.init(token, config);

    // Deliberately track contact intent, not a successful lead or the contents of its form.
    document.addEventListener('click', event => {
      if (privacyBlocked() || !publicPath(location.pathname) || !(event.target instanceof Element)) return;
      const contact = event.target.closest('a[href^="mailto:"], a[href^="tel:"], a[href*="wa.me"], #submit-proposal-btn, #submit-email-btn');
      try {
        if (contact) {
          const href = contact.getAttribute('href') || '';
          const channel = href.startsWith('mailto:') ? 'email' : href.startsWith('tel:') ? 'phone' :
            href.includes('wa.me') ? 'whatsapp' : contact.id === 'submit-email-btn' ? 'email_button' : 'proposal_button';
          posthog.capture('contact_action_click', { contact_channel: channel });
        }
        const arm = event.target.closest('[data-arm-id]');
        const armId = Number(arm?.getAttribute('data-arm-id'));
        if (Number.isInteger(armId) && armId >= 1 && armId <= 8) {
          posthog.capture('eight_arm_click', { arm_id: armId });
        }
      } catch {
        // Analytics must not interrupt navigation, contact actions, or rendering.
      }
    }, { capture: true, passive: true });
  } catch {
    // Optional analytics must never prevent the site from loading.
    started = false;
  }
}
