import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export class SignupConfigurationError extends Error {
  constructor() {
    super('Supabase public configuration is missing.');
    this.name = 'SignupConfigurationError';
  }
}

let client: SupabaseClient | undefined;

export function getSupabaseClient(): SupabaseClient {
  if (client) return client;
  const { VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY } = import.meta.env;
  if (!VITE_SUPABASE_URL || !VITE_SUPABASE_ANON_KEY) throw new SignupConfigurationError();
  client = createClient(VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, {
    auth: { detectSessionInUrl: true, persistSession: true, autoRefreshToken: true },
  });
  return client;
}

export function getPublicSiteUrl(): string {
  const configuredUrl = import.meta.env.VITE_PUBLIC_SITE_URL?.trim();
  if (!configuredUrl) {
    if (import.meta.env.DEV) return window.location.origin;
    throw new SignupConfigurationError();
  }

  let url: URL;
  try {
    url = new URL(configuredUrl);
  } catch {
    throw new SignupConfigurationError();
  }

  const localHost = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
  if (url.protocol !== 'https:' && !(import.meta.env.DEV && localHost)) {
    throw new SignupConfigurationError();
  }
  return url.origin;
}
