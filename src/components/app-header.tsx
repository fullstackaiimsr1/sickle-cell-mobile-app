// components/AppHeader.tsx
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CustomAlertModal from './custom-alert-modal';

interface AppHeaderProps {
  title: string;
  subtitle: string;
  onBackPress?: () => void;
  showBack?: boolean;
  showLogout?: boolean;
}

export default function AppHeader({
  title,
  subtitle,
  onBackPress,
  showBack = true,
  showLogout = true,
}: AppHeaderProps) {
  const router = useRouter();
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

  const handleBack = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      router.back();
    }
  };

  const handleLogoutConfirm = async () => {
    setLogoutModalVisible(false);
    // Perform your logout logic here (e.g., clear tokens, reset state)
    await AsyncStorage.removeItem('userLoggedIn');
    router.replace('/');
  };

  return (
    <>
      <View style={styles.header}>
        <View style={styles.topRow}>
          {showBack ? (
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={handleBack}
              activeOpacity={0.8}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="arrow-back" size={22} color="#FFF" />
            </TouchableOpacity>
          ) : (
            <View style={styles.emptyPlaceholder} />
          )}

          {showLogout && (
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => setLogoutModalVisible(true)}
              activeOpacity={0.8}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="power" size={20} color="#FFF" />
            </TouchableOpacity>
          )}
        </View>

        <Text style={styles.headerTitle}>{title}</Text>
        <Text style={styles.headerSubtitle}>{subtitle}</Text>
      </View>

      {/* Logout Confirmation Dialog Modal */}
      <CustomAlertModal
        visible={logoutModalVisible}
        title="Confirm Logout"
        message="Are you sure you want to log out of your session?"
        confirmText="Logout"
        cancelText="Cancel"
        showCancel={true}
        onConfirm={handleLogoutConfirm}
        onClose={() => setLogoutModalVisible(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 28,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyPlaceholder: {
    width: 40,
    height: 40,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#93A3CE',
    lineHeight: 20,
  },
});