import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import posthog from 'posthog-js';
import { db } from '../firebase';

export interface CapturedLeadPayload {
  source: 'quick-contact' | 'contact-page' | 'scope-wizard';
  name?: string;
  brandName?: string;
  phone?: string;
  services?: string[];
  budget?: string;
  timeline?: string;
  details?: string;
  lang: 'ar' | 'en';
}

const LOCAL_LEADS_KEY = 'pulse_octo_captured_leads_v1';

/**
 * Saves every client lead durably in localStorage immediately and attempts
 * a non-blocking background backup to Firestore so zero inquiries are lost
 * if WhatsApp popup is blocked or closed before sending.
 */
export function captureLeadInBackground(payload: CapturedLeadPayload): void {
  const entry = {
    ...payload,
    id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    pageUrl: typeof window !== 'undefined' ? window.location.href : '',
    capturedAtIso: new Date().toISOString(),
  };

  try {
    const existingRaw = localStorage.getItem(LOCAL_LEADS_KEY);
    const list = existingRaw ? JSON.parse(existingRaw) : [];
    const nextList = Array.isArray(list) ? [entry, ...list].slice(0, 50) : [entry];
    localStorage.setItem(LOCAL_LEADS_KEY, JSON.stringify(nextList));
  } catch {
    // Ignore private-browsing storage quota errors
  }

  // Analytics: no name, phone or free-text details here; those are PII / user-entered content
  try {
    if (posthog.__loaded) {
      posthog.capture('lead_submitted', {
        source: payload.source,
        lang: payload.lang,
        services: payload.services,
        service_count: payload.services?.length ?? 0,
        budget: payload.budget,
        timeline: payload.timeline,
      });
    }
  } catch {
    // Analytics must never break lead capture
  }

  try {
    void addDoc(collection(db, 'leads'), {
      ...entry,
      createdAt: serverTimestamp(),
    }).catch(() => {
      // Silently ignore if public write rule is not enabled on remote Firestore database
    });
  } catch {
    // Non-blocking fallback
  }
}

export function buildDirectEmailFallbackUrl(subject: string, body: string): string {
  return `mailto:CEO@pulseOCTO.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
