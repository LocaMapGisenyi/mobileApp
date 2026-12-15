import React, { useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { colors } from '../theme';

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
};

const PWAInstallGuide = () => {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(true);
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [platform, setPlatform] = useState<'ios-safari' | 'ios-other' | 'android-chrome' | 'other'>('other');

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;

    const userAgent = window.navigator.userAgent;
    const isIOS = /iPad|iPhone|iPod/.test(userAgent) || (userAgent.includes('Mac') && 'ontouchend' in window);
    const isSafari = /Safari/.test(userAgent) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(userAgent);
    const isAndroidChrome = /Android/.test(userAgent) && /Chrome/.test(userAgent) && !/EdgA|OPR/.test(userAgent);
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    if (isIOS) setPlatform(isSafari ? 'ios-safari' : 'ios-other');
    else if (isAndroidChrome) setPlatform('android-chrome');
    else setPlatform('other');
    if (isStandalone) setInstalled(true);

    // index.html captures the event early, because Chrome may fire it before this component mounts.
    const early = window as Window & { __locamapInstallPrompt?: InstallPromptEvent };
    const takeEarlyPrompt = () => {
      if (early.__locamapInstallPrompt) setInstallPrompt(early.__locamapInstallPrompt);
    };
    takeEarlyPrompt();
    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const onAppInstalled = () => {
      early.__locamapInstallPrompt = undefined;
      setInstalled(true);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('locamap-installprompt', takeEarlyPrompt);
    window.addEventListener('appinstalled', onAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
      window.removeEventListener('locamap-installprompt', takeEarlyPrompt);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  if (Platform.OS !== 'web' || installed) return null;

  const install = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === 'accepted') setInstalled(true);
    // A prompt event can only be used once.
    (window as Window & { __locamapInstallPrompt?: InstallPromptEvent }).__locamapInstallPrompt = undefined;
    setInstallPrompt(null);
  };

  const isIOS = platform === 'ios-safari' || platform === 'ios-other';
  const title = isIOS ? t('pwaInstall.iosTitle') : t('pwaInstall.title');
  const steps = platform === 'ios-safari'
    ? ['pwaInstall.iosStep1', 'pwaInstall.iosStep2', 'pwaInstall.iosStep3']
    : platform === 'ios-other'
      ? ['pwaInstall.iosOtherStep1', 'pwaInstall.iosStep1', 'pwaInstall.iosStep2', 'pwaInstall.iosStep3']
      : platform === 'android-chrome'
        ? ['pwaInstall.androidStep1', 'pwaInstall.androidStep2', 'pwaInstall.androidStep3']
        : ['pwaInstall.otherStep1', 'pwaInstall.otherStep2'];

  if (!expanded) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t('pwaInstall.reopen')}
        onPress={() => setExpanded(true)}
        style={styles.collapsed}
      >
        <MaterialCommunityIcons name="download-outline" size={19} color={colors.onPrimary} />
        <Text style={styles.collapsedText}>{t('pwaInstall.install')}</Text>
      </Pressable>
    );
  }

  return (
    <View accessibilityRole="summary" style={styles.panel}>
      <View style={styles.headingRow}>
        <View style={styles.titleGroup}>
          <MaterialCommunityIcons name="cellphone-arrow-down" size={21} color={colors.primary} />
          <Text style={styles.title}>{title}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('common.close')}
          hitSlop={8}
          onPress={() => setExpanded(false)}
          style={styles.closeButton}
        >
          <MaterialCommunityIcons name="close" size={20} color={colors.inkSubtle} />
        </Pressable>
      </View>
      {steps.map((step, index) => (
        <View key={step} style={styles.stepRow}>
          <Text style={styles.stepNumber}>{index + 1}</Text>
          <Text style={styles.stepText}>{t(step)}</Text>
        </View>
      ))}
      {installPrompt && !isIOS && (
        <Pressable accessibilityRole="button" onPress={install} style={styles.installButton}>
          <MaterialCommunityIcons name="download" size={18} color={colors.onPrimary} />
          <Text style={styles.installButtonText}>{t('pwaInstall.install')}</Text>
        </Pressable>
      )}
    </View>
  );
};

export default PWAInstallGuide;

const styles = StyleSheet.create({
  panel: {
    position: 'absolute',
    zIndex: 1000,
    left: 12,
    right: 12,
    bottom: 12,
    padding: 16,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#25351F',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.16,
    shadowRadius: 12,
    elevation: 6,
  },
  headingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  titleGroup: { flexDirection: 'row', alignItems: 'center', gap: 9, flex: 1, paddingRight: 12 },
  title: { flex: 1, fontSize: 16, lineHeight: 21, fontWeight: '700', color: colors.ink },
  closeButton: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 9, marginTop: 7 },
  stepNumber: {
    width: 21,
    height: 21,
    lineHeight: 21,
    borderRadius: 11,
    overflow: 'hidden',
    textAlign: 'center',
    backgroundColor: colors.primaryLight,
    color: colors.primaryDark,
    fontSize: 12,
    fontWeight: '700',
  },
  stepText: { flex: 1, fontSize: 14, lineHeight: 20, color: colors.inkMid },
  installButton: {
    minHeight: 44,
    marginTop: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  installButtonText: { color: colors.onPrimary, fontSize: 14, fontWeight: '700' },
  collapsed: {
    position: 'absolute',
    zIndex: 1000,
    right: 12,
    bottom: 12,
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 22,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    shadowColor: '#25351F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 4,
  },
  collapsedText: { color: colors.onPrimary, fontSize: 14, fontWeight: '700' },
});
