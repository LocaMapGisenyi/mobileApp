import React, { Component, ErrorInfo } from 'react';
import { NavigationContainer, type LinkingOptions } from '@react-navigation/native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTheme } from 'react-native-paper';
import { Platform, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius } from '../theme';
import { useTranslation } from 'react-i18next';

// Screens
import HomeScreen from '../screens/HomeScreen';
import ExplorerScreen from '../screens/ExplorerScreen';
import SearchScreen from '../screens/SearchScreen';
import LogementDetailScreen from '../screens/LogementDetailScreen';
import ProfileScreen from '../screens/ProfileScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import PreferenceCarouselScreen from '../screens/PreferenceCarouselScreen';
import ResetPasswordScreen from '../screens/ResetPasswordScreen';
import SavedScreen from '../screens/SavedScreen';
import MapScreen from '../screens/MapScreen';
import MessageListScreen from '../screens/MessageListScreen';
import ConversationScreen from '../screens/ConversationScreen';
import NewMessageScreen from '../screens/NewMessageScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import AlertPreferencesScreen from '../screens/AlertPreferencesScreen';
import LeaveReviewScreen from '../screens/LeaveReviewScreen';
import LocalGuideScreen from '../screens/LocalGuideScreen';
import GuideDetailScreen from '../screens/GuideDetailScreen';
import HostAccountScreen from '../screens/HostAccountScreen';
import GuestAccountScreen from '../screens/GuestAccountScreen';
import HostDashboardScreen from '../screens/HostDashboardScreen';
import HostOnboardingScreen from '../screens/HostOnboardingScreen';
import CreateListingScreen from '../screens/CreateListingScreen';

import BookingRequestScreen from '../screens/BookingRequestScreen';
import BookingsScreen from '../screens/BookingsScreen';
import RecentlyViewedScreen from '../screens/RecentlyViewedScreen';
import AboutScreen from '../screens/AboutScreen';
import HostSupportScreen from '../screens/HostSupportScreen';
import HostLegalScreen from '../screens/HostLegalScreen';
import HostCalendarScreen from '../screens/HostCalendarScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import HostBookingsScreen from '../screens/HostBookingsScreen';
import HostListingScreen from '../screens/HostListingScreen';
import HostConversationScreen from '../screens/HostConversationScreen';
import HostBookingDetailScreen from '../screens/HostBookingDetailScreen';
import HostResourcesScreen from '../screens/HostResourcesScreen';
import HostReferralScreen from '../screens/HostReferralScreen';
import HostCoHostScreen from '../screens/HostCoHostScreen';

// Navigators
import AuthNavigator from './AuthNavigator';

// State
import { useUserStore } from '../store/user';
import { useMessagesStore } from '../store/messages';
import { useFavoritesStore } from '../store/favorites';

// Types
import { RootStackParamList } from '../types';

class NavigationErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Navigation error:', error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: colors.gray[700], fontSize: typography.fontSize.base }}>
            Une erreur inattendue s'est produite. Veuillez redémarrer l'application.
          </Text>
        </View>
      );
    }
    return this.props.children;
  }
}

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

// Keep host URLs in sync with navigation on web so a page refresh can reopen
// the host workspace and listing editor instead of starting at the guest tabs.
const webLinking: LinkingOptions<RootStackParamList> = {
  prefixes: [],
  config: {
    screens: {
      MainTabs: {
        path: '',
        screens: {
          Explorer: '',
          Favorites: 'favorites',
          MessagesList: 'messages',
          Profile: 'profile',
        },
      },
      HostDashboard: {
        path: 'host',
        screens: {
          HostToday: '',
          HostAvailability: 'calendar',
          HostProperties: 'listings',
          HostInbox: 'messages',
          HostMenu: 'profile',
        },
      },
      HostOnboarding: 'host/onboarding',
      CreateListing: 'host/new-listing',
      HostListing: 'host/listing/:propertyId',
      HostBookings: 'host/bookings',
      HostBookingDetail: 'host/bookings/:bookingId',
      HostConversation: 'host/conversations/:conversationId',
      HostResources: 'host/resources',
      HostReferral: 'host/referrals',
      HostCoHost: 'host/co-hosts',
      HostCalendar: 'host/calendar/:propertyId',
    },
  },
};

// ─── Custom Tab Bar ───────────────────────────────────────────────────────────
const TAB_CONFIGS = [
  { name: 'Explorer', icon: 'search', labelKey: 'tabs.explorer' },
  { name: 'Favorites', icon: 'favorite-border', labelKey: 'tabs.favorites' },
  { name: 'MessagesList', icon: 'chat-bubble-outline', labelKey: 'tabs.messages' },
  { name: 'Profile', icon: 'account-circle', labelKey: 'tabs.profile' },
] as const;

const CustomTabBar = ({ state, insets, navigation }: BottomTabBarProps) => {
  const { t } = useTranslation();
  const { totalUnreadCount } = useMessagesStore();
  const { favoriteIds } = useFavoritesStore();

  const getBadge = (name: string) => {
    if (name === 'Favorites')
      return favoriteIds.length > 0
        ? String(favoriteIds.length > 9 ? '9+' : favoriteIds.length)
        : null;
    if (name === 'MessagesList')
      return totalUnreadCount > 0 ? String(totalUnreadCount > 9 ? '9+' : totalUnreadCount) : null;
    return null;
  };

  return (
    <View
      style={[tabStyles.wrapper, { paddingBottom: Math.max(insets.bottom, 8) }]}
      pointerEvents="box-none"
    >
      <View style={tabStyles.bar}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const cfg = TAB_CONFIGS.find(c => c.name === route.name)!;
          const badge = getBadge(route.name);

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name as any);
          };

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              activeOpacity={0.8}
              style={tabStyles.tab}
              accessibilityRole="button"
              accessibilityState={{ selected: isFocused }}
              accessibilityLabel={t(cfg.labelKey) as string}
            >
              {/* Icon + badge */}
              <View style={[tabStyles.iconWrap, isFocused && tabStyles.iconWrapActive]}>
                <MaterialIcons
                  name={cfg.icon as any}
                  size={23}
                  color={isFocused ? colors.primary : colors.inkSubtle}
                />
                {badge && (
                  <View style={tabStyles.badge}>
                    <Text style={tabStyles.badgeTxt}>{badge}</Text>
                  </View>
                )}
              </View>
              {/* Label */}
              <Text style={[tabStyles.label, isFocused && tabStyles.labelActive]}>
                {t(cfg.labelKey) as string}
              </Text>
              {/* Active dot */}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const tabStyles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 12,
    paddingTop: 6,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    alignItems: 'center',
  },
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    maxWidth: 720,
    paddingHorizontal: 8,
    paddingVertical: 0,
    width: '100%',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
    paddingVertical: 4,
    gap: 2,
  },
  iconWrap: { position: 'relative', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 10 },
  iconWrapActive: { backgroundColor: colors.primaryLight },
  badge: {
    position: 'absolute',
    top: -5,
    right: -7,
    backgroundColor: colors.primary,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
    borderWidth: 1.5,
    borderColor: colors.white,
  },
  badgeTxt: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '700',
  },
  label: {
    fontSize: 12,
    color: colors.inkSubtle,
    fontWeight: '500',
    letterSpacing: 0.1,
  },
  labelActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.primary,
    marginTop: 1,
  },
});

// Tab Navigator Component
const TabNavigator = () => {
  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Explorer" component={ExplorerScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="MessagesList" component={MessageListScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

// Root Navigator Component
const AppNavigator = () => {
  const theme = useTheme();
  const isAuthenticated = useUserStore(state => state.user.isLoggedIn);
  const hasCompletedOnboarding = useUserStore(state => state.user.hasCompletedOnboarding);

  const screenOptions = {
    headerShown: true,
    headerTitleStyle: {
      fontWeight: '600' as const,
      fontSize: typography.fontSize.lg,
      color: colors.gray[800],
    },
    headerStyle: {
      backgroundColor: colors.white,
      shadowColor: 'transparent',
      borderBottomWidth: 0,
    },
    headerShadowVisible: false,
    headerBackTitleVisible: false,
    headerTintColor: colors.gray[800],
    contentStyle: {
      backgroundColor: colors.white,
    },
    animation: 'slide_from_right' as const,
  } as const;

  return (
    <NavigationErrorBoundary>
      <NavigationContainer linking={Platform.OS === 'web' ? webLinking : undefined}>
        <Stack.Navigator screenOptions={screenOptions}>
          {!isAuthenticated ? (
            // Flux d'authentification
            <Stack.Screen name="Auth" component={AuthNavigator} options={{ headerShown: false }} />
          ) : // Flux après authentification
          !hasCompletedOnboarding ? (
            <Stack.Screen
              name="PreferenceCarousel"
              component={PreferenceCarouselScreen}
              options={{ headerShown: false }}
            />
          ) : (
            // Flux principal une fois les préférences définies
            <>
              <Stack.Screen
                name="MainTabs"
                component={TabNavigator}
                options={{ headerShown: false }}
              />
              <Stack.Screen
                name="BookingRequest"
                component={BookingRequestScreen}
                options={{ title: 'Demande de réservation' }}
              />
              <Stack.Screen
                name="Bookings"
                component={BookingsScreen}
                options={{ title: 'Réservations' }}
              />
              <Stack.Screen
                name="RecentlyViewed"
                component={RecentlyViewedScreen}
                options={{ title: 'Historique' }}
              />
              <Stack.Screen name="About" component={AboutScreen} options={{ title: 'À propos' }} />
              <Stack.Screen
                name="Support"
                component={HostSupportScreen}
                options={{ headerShown: false }}
              />
              <Stack.Screen
                name="Legal"
                component={HostLegalScreen}
                options={{ headerShown: false }}
              />
              <Stack.Screen
                name="HostCalendar"
                component={HostCalendarScreen}
                options={{ headerShown: false }}
              />
              <Stack.Screen
                name="Notifications"
                component={NotificationsScreen}
                options={{ headerShown: false }}
              />
              <Stack.Screen
                name="PropertyDetails"
                component={LogementDetailScreen}
                options={{
                  headerShown: false,
                  animation: 'slide_from_right',
                }}
              />
              <Stack.Screen
                name="Search"
                component={SearchScreen}
                options={{
                  headerShown: false,
                  animation: 'slide_from_right',
                }}
              />
              <Stack.Screen
                name="MapScreen"
                component={MapScreen}
                options={{
                  headerShown: false,
                  animation: 'slide_from_bottom',
                }}
              />
              <Stack.Screen
                name="Conversation"
                component={ConversationScreen}
                options={{
                  headerShown: false,
                  animation: 'slide_from_right',
                }}
              />
              <Stack.Screen
                name="NewMessage"
                component={NewMessageScreen}
                options={{
                  headerShown: false,
                  animation: 'slide_from_bottom',
                }}
              />
              <Stack.Screen
                name="LeaveReview"
                component={LeaveReviewScreen}
                options={{
                  headerShown: false,
                  animation: 'slide_from_bottom',
                }}
              />
              <Stack.Screen
                name="GuideDetail"
                component={GuideDetailScreen}
                options={{
                  headerShown: false,
                  animation: 'slide_from_right',
                }}
              />
              <Stack.Screen
                name="LocalGuide"
                component={LocalGuideScreen}
                options={{
                  headerShown: false,
                  animation: 'slide_from_right',
                }}
              />
              <Stack.Screen
                name="AlertPreferences"
                component={AlertPreferencesScreen}
                options={{
                  headerShown: false,
                  animation: 'slide_from_bottom',
                }}
              />
              <Stack.Screen
                name="HostAccount"
                component={HostAccountScreen}
                options={{ headerShown: false, animation: 'slide_from_right' }}
              />
              <Stack.Screen
                name="GuestAccount"
                component={GuestAccountScreen}
                options={{ headerShown: false, animation: 'slide_from_right' }}
              />
              <Stack.Screen
                name="HostDashboard"
                component={HostDashboardScreen}
                options={{
                  headerShown: false,
                  animation: 'slide_from_right',
                }}
              />
              <Stack.Screen name="HostBookings" component={HostBookingsScreen} options={{ headerShown: false }} />
              <Stack.Screen name="HostListing" component={HostListingScreen} options={{ headerShown: false }} />
              <Stack.Screen name="HostConversation" component={HostConversationScreen} options={{ headerShown: false }} />
              <Stack.Screen name="HostBookingDetail" component={HostBookingDetailScreen} options={{ headerShown: false }} />
              <Stack.Screen name="HostResources" component={HostResourcesScreen} options={{ headerShown: false }} />
              <Stack.Screen name="HostReferral" component={HostReferralScreen} options={{ headerShown: false }} />
              <Stack.Screen name="HostCoHost" component={HostCoHostScreen} options={{ headerShown: false }} />
              <Stack.Screen
                name="HostOnboarding"
                component={HostOnboardingScreen}
                options={{
                  headerShown: false,
                  animation: 'slide_from_bottom',
                }}
              />
              <Stack.Screen
                name="CreateListing"
                component={CreateListingScreen}
                options={{
                  headerShown: false,
                  animation: 'slide_from_bottom',
                }}
              />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </NavigationErrorBoundary>
  );
};

const styles = StyleSheet.create({});

export default AppNavigator;
