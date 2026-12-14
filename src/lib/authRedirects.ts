import { Platform } from 'react-native';
import Constants, { ExecutionEnvironment } from 'expo-constants';
import { createURL } from 'expo-linking';

export function authRedirectUrl(): string {
  const configured = process.env.EXPO_PUBLIC_AUTH_REDIRECT_URL;
  if (configured) return configured;
  if (Platform.OS === 'web' && typeof window !== 'undefined') return `${window.location.origin}/auth/recovery`;
  if (Constants.executionEnvironment === ExecutionEnvironment.StoreClient) return createURL('auth/recovery');
  const configuredScheme = Constants.expoConfig?.scheme;
  const scheme = (Array.isArray(configuredScheme) ? configuredScheme[0] : configuredScheme) || 'locamap';
  return `${scheme}://auth/recovery`;
}

export function authSignupRedirectUrl(): string {
  if (Platform.OS === 'web' && typeof window !== 'undefined') return `${window.location.origin}/auth/confirm`;
  if (Constants.executionEnvironment === ExecutionEnvironment.StoreClient) return createURL('auth/confirm');
  const configuredScheme = Constants.expoConfig?.scheme;
  const scheme = (Array.isArray(configuredScheme) ? configuredScheme[0] : configuredScheme) || 'locamap';
  return `${scheme}://auth/confirm`;
}
