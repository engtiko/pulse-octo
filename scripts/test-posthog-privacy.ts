import assert from 'node:assert/strict';
import { redactAnalytics, publicPath } from '../src/utils/posthogPrivacy.ts';

const make = (url: string, event = '$pageview', extra = {}) => ({
  uuid: 'test-event',
  event,
  properties: {
    distinct_id: '$posthog_cookieless',
    $current_url: url,
    $referrer: 'https://example.com/private?email=visitor@example.com',
    $elements_chain: 'sensitive form values',
    $el_text: 'visitor@example.com',
    $ip: '192.0.2.1',
    email: 'visitor@example.com',
    $session_id: 'sample',
    ...extra,
  },
  $set: { email: 'visitor@example.com' },
});
const safe = redactAnalytics(make('https://www.pulseocto.com/contact?email=visitor@example.com#private'));
assert(safe);
assert.equal(safe.properties.$current_url, 'https://www.pulseocto.com/contact');
assert.equal(safe.properties.$referrer, 'https://example.com');
assert.equal(safe.properties.$process_person_profile, false);
assert.equal(safe.properties.distinct_id, '$posthog_cookieless');
assert(!JSON.stringify(safe).includes('visitor@example.com'));
assert(!JSON.stringify(safe).includes('192.0.2.1'));
assert(!JSON.stringify(safe).includes('sensitive form values'));
assert.equal(redactAnalytics(make('https://app.pulseocto.com/contact')), null);
assert.equal(redactAnalytics(make('https://pulseocto.com/studio-admin')), null);
assert.equal(redactAnalytics(make('https://pulseocto.com/?card=1')), null);
assert.equal(redactAnalytics(make('https://pulseocto.com/contact', '$exception')), null);
assert.equal(redactAnalytics(make('https://pulseocto.com/contact', '$pageview', { distinct_id: 'customer123' })), null);
assert.equal(redactAnalytics(make('https://pulseocto.com/contact', 'contact_action_click', { contact_channel: 'email' }))?.properties.contact_channel, 'email');
assert.equal(redactAnalytics(make('https://pulseocto.com/contact', 'contact_action_click', { contact_channel: 'visitor@example.com' })), null);
assert.equal(redactAnalytics(make('https://pulseocto.com/services', 'eight_arm_click', { arm_id: 8 }))?.properties.arm_id, 8);
assert.equal(redactAnalytics(make('https://pulseocto.com/services', 'eight_arm_click', { arm_id: 9 })), null);
assert.equal(publicPath('/blog/user-generated-slug'), '/blog');
console.log('All privacy checks passed.');
