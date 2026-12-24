/**
 * Endpoint configuration for the three marriage-based immigration demand-test forms.
 *
 * Leave empty ("") while no dedicated POST backend is connected. When empty, the form
 * transparently opens a pre-filled email draft to admin@contactdoublecheck.com (matching
 * contactdoublecheck.com/contact) and logs `generate_lead_mailto_fallback` instead of
 * `generate_lead` so GA4 / Google Ads never double-count unconfirmed submissions.
 *
 * Before launching paid ads, set this to a live HTTPS POST endpoint (e.g., a Supabase
 * Edge Function, Formspree, or Basin URL) that accepts JSON and returns HTTP 200/201.
 */
export const IMMIGRATION_FORM_ENDPOINT = '';
export const IMMIGRATION_FALLBACK_EMAIL = 'admin@contactdoublecheck.com';
