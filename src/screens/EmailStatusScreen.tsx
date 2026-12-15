import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import AuthLayout from '../components/AuthLayout';
import { colors } from '../theme';

export type EmailStatus = 'sent' | 'checking' | 'confirmed' | 'error';

interface Props {
  status: EmailStatus;
  email?: string;
  onContinue: () => void;
  onEditEmail?: () => void;
}

const EmailStatusScreen = ({ status, email, onContinue, onEditEmail }: Props) => {
  const { t } = useTranslation();
  const copy = {
    sent: ['pro.emailSentTitle', 'pro.emailSentSubtitle'],
    checking: ['pro.emailCheckingTitle', 'pro.emailCheckingSubtitle'],
    confirmed: ['pro.emailConfirmedTitle', 'pro.emailConfirmedSubtitle'],
    error: ['pro.emailConfirmErrorTitle', 'pro.emailConfirmErrorSubtitle'],
  } as const;
  const [title, subtitle] = copy[status];
  const icon = status === 'confirmed' ? 'mark-email-read' : status === 'error' ? 'error-outline' : 'mark-email-unread';

  return (
    <AuthLayout compact title={t(title)} subtitle={t(subtitle)}>
      <View style={styles.content}>
        <View style={[styles.iconWrap, status === 'error' && styles.errorIconWrap]}>
          {status === 'checking'
            ? <ActivityIndicator size="large" color={colors.primary} />
            : <MaterialIcons name={icon} size={34} color={status === 'error' ? colors.error : colors.primary} accessibilityElementsHidden />}
        </View>
        {email ? (
          <View style={styles.emailBox}>
            <Text style={styles.emailLabel}>{t('pro.emailAddressLabel')}</Text>
            <Text selectable style={styles.email}>{email}</Text>
          </View>
        ) : null}
        {status === 'sent' ? <Text style={styles.hint}>{t('pro.emailSpamHint')}</Text> : null}
        {status !== 'checking' ? (
          <Pressable onPress={onContinue} style={styles.primaryButton} accessibilityRole="button">
            <Text style={styles.primaryText}>{t('pro.emailContinue')}</Text>
            <MaterialIcons name="arrow-forward" size={20} color={colors.onAccent} />
          </Pressable>
        ) : null}
        {status === 'sent' && onEditEmail ? (
          <Pressable onPress={onEditEmail} style={styles.secondaryButton} accessibilityRole="button">
            <Text style={styles.secondaryText}>{t('pro.emailEditAddress')}</Text>
          </Pressable>
        ) : null}
      </View>
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  content: { gap: 16 },
  iconWrap: {
    width: 68, height: 68, borderRadius: 34, backgroundColor: colors.primaryLight,
    alignItems: 'center', justifyContent: 'center', marginBottom: 4,
  },
  errorIconWrap: { backgroundColor: '#FFF0ED' },
  emailBox: { padding: 14, borderRadius: 10, backgroundColor: colors.surfaceSunken, gap: 4 },
  emailLabel: { color: colors.inkSubtle, fontSize: 13, lineHeight: 19 },
  email: { color: colors.ink, fontSize: 15, lineHeight: 22, fontWeight: '600' },
  hint: { color: colors.inkSubtle, fontSize: 14, lineHeight: 21 },
  primaryButton: {
    minHeight: 54, paddingHorizontal: 18, borderRadius: 10, backgroundColor: colors.accent,
    alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 10,
  },
  primaryText: { color: colors.onAccent, fontSize: 16, lineHeight: 22, fontWeight: '700' },
  secondaryButton: { minHeight: 48, justifyContent: 'center', alignItems: 'center' },
  secondaryText: { color: colors.primaryDark, fontSize: 14, lineHeight: 20, fontWeight: '600' },
});

export default EmailStatusScreen;
