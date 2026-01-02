


// app/(tabs)/profile.js
import { useAuth } from '@/context/AuthContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
  const { userData, logout } = useAuth();

  console.log('User Data in ProfileScreen:', userData);


  const handleBack = () => {
    router.back();
  };

  // const handleLogout = () => {
  //   Alert.alert(
  //     "Logout",
  //     "Are you sure you want to logout?",
  //     [
  //       {
  //         text: "Cancel",
  //         style: "cancel"
  //       },
  //       {
  //         text: "Logout",
  //         style: "destructive",
  //         onPress: () => {
  //           logout();
  //           router.replace('/login');
  //         }
  //       }
  //     ]
  //   );
  // };


  const handleLogout = async () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            try {
              await logout();
              // Clear navigation state and go to login
              router.replace('/login');
            } catch (error) {
              console.error('Logout error:', error);
            }
          }
        }
      ]
    );
  };
  
  const handleEditProfile = () => {
    console.log('Navigate to edit profile');
  };

  const handleChangePassword = () => {
    console.log('Navigate to change password');
  };

  // Format date from API response
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Get join date (using created_at from API)
  const getJoinDate = () => {
    return userData?.created_at ? formatDate(userData.created_at) : 'N/A';
  };

  // Get last login (you can store this separately or use updated_at)
  const getLastLogin = () => {
    return userData?.updated_at ? `Today, ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}` : 'N/A';
  };

  const InfoItem = ({ icon, title, value, color = "#007AFF" }: { 
    icon: string, 
    title: string, 
    value: string,
    color?: string 
  }) => (
    <View style={styles.infoItem}>
      <View style={[styles.infoIcon, { backgroundColor: color + '20' }]}>
        <MaterialCommunityIcons name={icon} size={20} color={color} />
      </View>
      <View style={styles.infoContent}>
        <Text style={styles.infoTitle}>{title}</Text>
        <Text style={styles.infoValue}>{value || 'N/A'}</Text>
      </View>
    </View>
  );

  const MenuItem = ({ icon, title, onPress, color = "#007AFF" }: { 
    icon: string, 
    title: string, 
    onPress: () => void,
    color?: string 
  }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuLeft}>
        <View style={[styles.menuIcon, { backgroundColor: color + '20' }]}>
          <MaterialCommunityIcons name={icon} size={22} color={color} />
        </View>
        <Text style={styles.menuTitle}>{title}</Text>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={20} color="#999" />
    </TouchableOpacity>
  );

  return (
    // <ProtectedRoute>
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={styles.headerRight} />
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Profile Header */}
          <View style={styles.profileHeader}>
            <View style={styles.avatarContainer}>
              <Text style={styles.avatarText}>
                {userData?.name?.charAt(0)?.toUpperCase() || 'U'}
              </Text>
              <View style={styles.onlineIndicator} />
            </View>
            <Text style={styles.userName}>{userData?.name || 'User'}</Text>
            <Text style={styles.userEmail}>{userData?.email || 'No email'}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{userData?.role_name || 'User'}</Text>
            </View>
          </View>

          {/* Personal Information */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Personal Information</Text>
            <View style={styles.infoCard}>
              <InfoItem 
                icon="account" 
                title="Full Name" 
                value={userData?.name}
                color="#4CD964"
              />
              <InfoItem 
                icon="at" 
                title="Username" 
                value={userData?.username}
                color="#007AFF"
              />
              <InfoItem 
                icon="email" 
                title="Email" 
                value={userData?.email}
                color="#FF9500"
              />
              <InfoItem 
                icon="phone" 
                title="Phone" 
                value={userData?.phone}
                color="#5856D6"
              />
            </View>
          </View>

          {/* Account Information */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Account Information</Text>
            <View style={styles.infoCard}>
              <InfoItem 
                icon="badge-account-horizontal" 
                title="Account Type" 
                value={userData?.role_name}
                color="#4CD964"
              />
              <InfoItem 
                icon="calendar" 
                title="Member Since" 
                value={getJoinDate()}
                color="#007AFF"
              />
              <InfoItem 
                icon="login" 
                title="Last Login" 
                value={getLastLogin()}
                color="#FF9500"
              />
              <InfoItem 
                icon="check-circle" 
                title="Status" 
                value={userData?.status ? "Active" : "Inactive"}
                color="#34C759"
              />
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionsGrid}>
              <TouchableOpacity style={styles.actionButton} onPress={handleEditProfile}>
                <View style={[styles.actionIcon, { backgroundColor: '#4CD96420' }]}>
                  <MaterialCommunityIcons name="pencil" size={24} color="#4CD964" />
                </View>
                <Text style={styles.actionText}>Edit Profile</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton} onPress={handleChangePassword}>
                <View style={[styles.actionIcon, { backgroundColor: '#007AFF20' }]}>
                  <MaterialCommunityIcons name="lock" size={24} color="#007AFF" />
                </View>
                <Text style={styles.actionText}>Security</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton}>
                <View style={[styles.actionIcon, { backgroundColor: '#FF950020' }]}>
                  <MaterialCommunityIcons name="bell" size={24} color="#FF9500" />
                </View>
                <Text style={styles.actionText}>Notifications</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionButton}>
                <View style={[styles.actionIcon, { backgroundColor: '#5856D620' }]}>
                  <MaterialCommunityIcons name="cog" size={24} color="#5856D6" />
                </View>
                <Text style={styles.actionText}>Settings</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Settings Menu */}
          {/* <View style={styles.section}>
            <Text style={styles.sectionTitle}>Settings</Text>
            <View style={styles.menuCard}>
              <MenuItem 
                icon="account-edit" 
                title="Edit Profile" 
                onPress={handleEditProfile}
                color="#4CD964"
              />
              <MenuItem 
                icon="lock-reset" 
                title="Change Password" 
                onPress={handleChangePassword}
                color="#007AFF"
              />
              <MenuItem 
                icon="shield-account" 
                title="Privacy & Security" 
                onPress={() => console.log('Privacy pressed')}
                color="#5856D6"
              />
              <MenuItem 
                icon="help-circle" 
                title="Help & Support" 
                onPress={() => console.log('Help pressed')}
                color="#FF9500"
              />
              <MenuItem 
                icon="information" 
                title="About App" 
                onPress={() => console.log('About pressed')}
                color="#8E8E93"
              />
            </View>
          </View> */}

          {/* Logout Button */}
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <MaterialCommunityIcons name="logout" size={20} color="#FF3B30" />
            <Text style={styles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>

          <View style={styles.bottomSpacing} />
        </ScrollView>
      </SafeAreaView>
    // </ProtectedRoute>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#001A33',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#001A33',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerRight: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    marginHorizontal: 20,
    marginTop: 10,
    borderRadius: 20,
    marginBottom: 20,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatarText: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#007AFF',
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#4CD964',
    borderWidth: 2,
    borderColor: '#001A33',
  },
  userName: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
    textAlign: 'center',
  },
  userEmail: {
    color: '#CCCCCC',
    fontSize: 16,
    marginBottom: 12,
    textAlign: 'center',
  },
  badge: {
    backgroundColor: '#FFDFAF',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
  },
  badgeText: {
    color: '#001A33',
    fontSize: 14,
    fontWeight: '600',
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  infoCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    padding: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    color: '#CCCCCC',
    fontSize: 14,
    marginBottom: 2,
  },
  infoValue: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  actionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  actionButton: {
    alignItems: 'center',
    width: '48%',
    marginBottom: 16,
    backgroundColor: 'rgba(255,255,255,0.08)',
    padding: 16,
    borderRadius: 12,
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
    textAlign: 'center',
  },
  menuCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
    flex: 1,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,59,48,0.2)',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,59,48,0.3)',
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF3B30',
    marginLeft: 8,
  },
  bottomSpacing: {
    height: 20,
  },
});








