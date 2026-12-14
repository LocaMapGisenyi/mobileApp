import { getPublicSiteUrl, getSupabaseClient, SignupConfigurationError } from './supabase';

export type SignupIntent = 'tenant' | 'landlord';

export type SignupInput = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  signupIntent: SignupIntent;
};

export type SignupResult = 'confirmation-required' | 'account-ready';

export class SignupError extends Error {
  constructor(message: string, readonly kind: string) {
    super(message);
    this.name = 'SignupError';
  }
}

export async function submitSignup(input: SignupInput): Promise<SignupResult> {
  if (input.password.length < 6 || input.password !== input.confirmPassword) {
    throw new SignupError('Invalid form input.', 'validation');
  }

  let client;
  let redirectTo: string;
  try {
    client = getSupabaseClient();
    redirectTo = `${getPublicSiteUrl()}/auth/callback`;
  } catch (error) {
    if (error instanceof SignupConfigurationError) throw error;
    throw new SignupConfigurationError();
  }

  const { data, error } = await client.auth.signUp({
    email: input.email.trim().toLowerCase(),
    password: input.password,
    options: {
      emailRedirectTo: redirectTo,
      data: {
        full_name: input.fullName.trim(),
        signup_intent: input.signupIntent,
      },
    },
  });

  if (error) {
    const lowerMessage = error.message.toLowerCase();
    let kind = 'generic';
    if (lowerMessage.includes('already registered') || lowerMessage.includes('already been registered')) {
      kind = 'duplicate';
    } else if (lowerMessage.includes('password') || lowerMessage.includes('weak')) {
      kind = 'weak-password';
    } else if (lowerMessage.includes('fetch') || lowerMessage.includes('network') || lowerMessage.includes('failed to send')) {
      kind = 'network';
    }
    throw new SignupError(error.message, kind);
  }

  if (data.user?.identities?.length === 0) throw new SignupError('Account already exists.', 'duplicate');
  return data.session ? 'account-ready' : 'confirmation-required';
}
