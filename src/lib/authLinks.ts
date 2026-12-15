import { Linking, Platform } from 'react-native';
import { supabase } from './supabase';
import { useUserStore } from '../store/user';
import { authRedirectUrl, authSignupRedirectUrl } from './authRedirects';

export { authRedirectUrl, authSignupRedirectUrl } from './authRedirects';

function matchesRedirect(raw: string, target: string): boolean {
  const url = new URL(raw);
  const expected = new URL(target);
  return url.protocol === expected.protocol && url.host === expected.host && url.pathname === expected.pathname;
}

export function isEmailConfirmationUrl(raw: string): boolean {
  try { return matchesRedirect(raw, authSignupRedirectUrl()); }
  catch { return false; }
}

let lastHandledUrl: string | null = null;

export async function handleAuthUrl(raw: string): Promise<void> {
  const confirmation = isEmailConfirmationUrl(raw);
  let url: URL;
  try { url = new URL(raw); }
  catch { return; }
  let recovery = false;
  try { recovery = matchesRedirect(raw, authRedirectUrl()); }
  catch { return; }
  if (!confirmation && !recovery) return;
  if (raw === lastHandledUrl) return;
  lastHandledUrl = raw;
  if (confirmation) useUserStore.setState({ emailConfirmation: { status: 'checking' } });

  const params = new URLSearchParams(url.hash.slice(1));
  url.searchParams.forEach((value, key) => params.set(key, value));
  const error = params.get('error_description') || params.get('error');
  if (error) throw new Error(error);
  const code = params.get('code');
  const accessToken = params.get('access_token');
  const refreshToken = params.get('refresh_token');
  if (!code && (!accessToken || !refreshToken)) throw new Error('Lien de confirmation incomplet.');
  const result = code ? await supabase.auth.exchangeCodeForSession(code)
    : await supabase.auth.setSession({ access_token: accessToken!, refresh_token: refreshToken! });
  if (result.error) throw result.error;
  if (!result.data.session) throw new Error('Lien expiré. Demandez un nouveau lien de confirmation.');

  if (confirmation) {
    const email = result.data.session.user.email ?? undefined;
    const { error: signOutError } = await supabase.auth.signOut({ scope: 'local' });
    if (signOutError) throw signOutError;
    useUserStore.setState({ emailConfirmation: { status: 'confirmed', email } });
  } else {
    useUserStore.setState({ passwordRecovery: true });
  }
  if (Platform.OS === 'web' && typeof window !== 'undefined') window.history.replaceState({}, '', url.pathname);
}

export function installAuthLinkListener(): () => void {
  const handle = (url: string) => {
    const confirmation = isEmailConfirmationUrl(url);
    if (confirmation) useUserStore.setState({ emailConfirmation: { status: 'checking' } });
    void handleAuthUrl(url).catch(error => {
      if (confirmation) {
        useUserStore.setState({ emailConfirmation: { status: 'error' } });
        if (Platform.OS === 'web' && typeof window !== 'undefined') window.history.replaceState({}, '', window.location.pathname);
      }
      else useUserStore.setState({ error: error instanceof Error ? error.message : 'Lien de connexion invalide.' });
    });
  };
  const listener = Linking.addEventListener('url', event => handle(event.url));
  if (Platform.OS === 'web' && typeof window !== 'undefined' && isEmailConfirmationUrl(window.location.href)) {
    handle(window.location.href);
  } else {
    void Linking.getInitialURL().then(url => { if (url) handle(url); }).catch(error => useUserStore.setState({ error: String(error) }));
  }
  return () => listener.remove();
}
