


import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Font from 'expo-font';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Animated, Image, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import MenuTile from '../components/MenuTile';
import { useAuth } from '../context/AuthContext';

export default function Home() {
    const { userData, logout } = useAuth();
  
  const [loaded, setLoaded] = useState(false);
  const { width, height } = useWindowDimensions();
  const [activeTab, setActiveTab] = useState('home');
  const [currentPage, setCurrentPage] = useState('home');

  const floatAnim = new Animated.Value(0);

  useEffect(() => {
    const loadFonts = async () => {
      try {
        await Font.loadAsync({
          'Telugu-Title': require('../assets/fonts/NotoSerifTelugu-Bold.ttf'),
          'English-Title': require('../assets/fonts/PlayfairDisplay-Bold.ttf'),
        });
        setLoaded(true);
      } catch (error) {
        console.error('Error loading fonts:', error);
      }
    };

    loadFonts();

    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, { 
          toValue: -4, 
          duration: 2000, 
          useNativeDriver: true 
        }),
        Animated.timing(floatAnim, { 
          toValue: 0, 
          duration: 2000, 
          useNativeDriver: true 
        }),
      ])
    ).start();
  }, []);

  const handlePairPress = () => {
    setActiveTab('pair');
    router.push('/pair');
  };

  const handleNavPress = (name) => {
    setActiveTab(name);
    
    if (name === 'devices') {
      router.push('/devices');
    }else if(name === "profile"){
       router.push('profile');
    }
    
    else if (name === 'playlist') {
      router.push('/playlist');
    } else if (name !== 'pair') {
      setCurrentPage('home');
    }
  };

  const handleClosePairPage = () => {
    setActiveTab('home');
    setCurrentPage('home');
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
  //           console.log('User logged out');
  //           router.replace('/login');
  //         }
  //       }
  //     ]
  //   );
  // };


    const handleLogout = () => {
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
            onPress: () => {
              logout();
              router.replace('/login');
            }
          }
        ]
      );
    };
  


  const handleMenuPress = (screenName: string) => {
    console.log(`Navigating to ${screenName}`);
    router.push(`/${screenName}`);
  };

  if (!loaded) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  // Enhanced responsive grid calculation for very small screens (270px and above)
  const getTileSize = () => {
    if (width <= 270) { // Very small devices (270px - 320px)
      return Math.max(width * 0.22, 65); // Minimum 65px, 25% of screen width
    } else if (width <= 480) { // Small devices (321px - 480px)
      return width * 0.25;
    } else if (width <= 768) { // Medium devices (481px - 768px)
      return width * 0.22;
    } else { // Large devices (769px+)
      return Math.min(width * 0.18, 120);
    }
  };

  const getGridGap = () => {
    if (width <= 270) return 8;
    if (width <= 480) return 10;
    if (width <= 768) return 12;
    return 15;
  };

  const TILE_SIZE = getTileSize();
  const GRID_GAP = getGridGap();
  const isVerySmallScreen = width <= 320;

  const NavButton = ({ name, label, icon }) => {
    const isActive = activeTab === name;
    return (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => handleNavPress(name)}
        style={styles.navButtonContainer}
      >
        <View style={[styles.iconWrap, isActive && styles.iconWrapActive]}>
          <MaterialCommunityIcons 
            name={icon} 
            size={isVerySmallScreen ? 22 : width <= 480 ? 24 : 26} 
            color={isActive ? '#001A33' : '#FFF'} 
          />
        </View>
        <Text style={[
          styles.navLabel, 
          isVerySmallScreen && styles.verySmallNavLabel,
          isActive && styles.navLabelActive
        ]} numberOfLines={1}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  // Menu items data for consistent 3x3 grid
  const menuItems = [
    { icon: "folder-multiple", label: "All Media", color: "#3FA9F5", screen: "all-media" },
    { icon: "image", label: "Images", color: "#4CD964", screen: "images" },
    { icon: "play", label: "Videos", color: "#F5A623", screen: "videos" },
    { icon: "file-pdf-box", label: "PDF", color: "#FF4C4C", screen: "pdf" },
    { icon: "gift-outline", label: "Birthday", color: "#8E44AD", screen: "birthday" },
    { icon: "gesture-tap-button", label: "Scrollings", color: "#00C8C8", screen: "scrollings" },
    { icon: "playlist-music", label: "Playlist", color: "#4CD964", screen: "playlist" },
    { icon: "help-circle", label: "Help", color: "#E67E22", screen: "help" },
    { icon: "alert-box", label: "Notices", color: "#D91E18", screen: "notices" },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView 
        style={styles.container} 
        contentContainerStyle={[
          styles.contentContainer,
          isVerySmallScreen && styles.verySmallContentContainer,
          width <= 480 && styles.smallContentContainer
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header - Logo on left, titles center, logout on right */}
        <View style={[
          styles.headerRow,
          isVerySmallScreen && styles.verySmallHeaderRow,
          width <= 480 && styles.smallHeaderRow
        ]}>


           {/* <TouchableOpacity 
    style={styles.logoContainer}
    onPress={() => router.push('/profile')}
  >
    <MaterialCommunityIcons 
      name="account-circle" 
      size={isVerySmallScreen ? 32 : width <= 480 ? 40 : 48} 
      color="#F5A623" 
    />
  </TouchableOpacity> */}

  {/* <View>
    <Image 
      source={require('../assets/images/‪viewSynclogo.png')}
      style={styles.logoImage}
      resizeMode="contain"
    />
  </View> */}



          {/* Logo on left side */}
          <View style={styles.logoContainer}>
            {/* <MaterialCommunityIcons 
              name="eye" 
              size={isVerySmallScreen ? 32 : width <= 480 ? 40 : 48} 
              color="#F5A623" 
            /> */}
                <Image 
      source={require('../assets/images/‪viewSynclogo.png')}
      style={styles.logoImage}
      resizeMode="contain"
    />
          </View>

          {/* Titles in center */}
          <View style={styles.titleContainer}>
            <Text style={[
              styles.titleTelugu,
              isVerySmallScreen && styles.verySmallTitleTelugu,
              width <= 480 && styles.smallTitleTelugu
            ]}>వ్యూ సింక్</Text>
            <Text style={[
              styles.titleEnglish,
              isVerySmallScreen && styles.verySmallTitleEnglish,
              width <= 480 && styles.smallTitleEnglish
            ]}>ViewSync</Text>
          </View>

          {/* Logout on right side */}
          <TouchableOpacity 
            style={[
              styles.logoutButton,
              isVerySmallScreen && styles.verySmallLogoutButton
            ]}
            onPress={handleLogout}
          >
            <MaterialCommunityIcons 
              name="logout" 
              size={isVerySmallScreen ? 16 : width <= 480 ? 20 : 24} 
              color="#FF6B6B" 
            />
          </TouchableOpacity>
        </View>

        {/* Enhanced 3x3 Grid for very small screens */}
        <View style={[
          styles.grid, 
          { 
            gap: GRID_GAP,
            maxWidth: '100%',
            justifyContent: isVerySmallScreen ? 'space-between' : 'center'
          }
        ]}>
          {menuItems.map((item, index) => (
            <MenuTile 
              key={index}
              icon={item.icon} 
              label={item.label} 
              color={item.color} 
              size={TILE_SIZE}
              onPress={() => handleMenuPress(item.screen)}
              isVerySmallScreen={isVerySmallScreen}
              isSmallScreen={width <= 480}
            />
          ))}
        </View>

        {/* Bottom spacing for navigation */}
        <View style={[
          styles.bottomSpacing,
          isVerySmallScreen && styles.verySmallBottomSpacing
        ]} />
      </ScrollView>

      {/* Enhanced Bottom Navigation - Home, Pair, Devices */}
      <Animated.View style={[
        styles.bottomNavWrap, 
        { transform: [{ translateY: floatAnim }] }
      ]}>
        <View style={[
          styles.bottomNavBackground,
          isVerySmallScreen && styles.verySmallBottomNavBackground,
          width <= 480 && styles.smallBottomNavBackground
        ]} />
        <View style={[
          styles.bottomNavRow,
          isVerySmallScreen && styles.verySmallBottomNavRow,
          width <= 480 && styles.smallBottomNavRow
        ]}>
          <NavButton name="home" label="Home" icon="home-circle" />
          
          {/* Enhanced Middle Pair Button */}
          <View style={[
            styles.middleButtonWrap,
            isVerySmallScreen && styles.verySmallMiddleButtonWrap,
            width <= 480 && styles.smallMiddleButtonWrap
          ]} pointerEvents="box-none">
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={handlePairPress}
              style={[
                styles.middleButton,
                isVerySmallScreen && styles.verySmallMiddleButton,
                width <= 480 && styles.smallMiddleButton,
                activeTab === 'pair' && styles.middleButtonActive
              ]}
            >
              <MaterialCommunityIcons 
                name="link-variant" 
                size={isVerySmallScreen ? 22 : width <= 480 ? 26 : 30} 
                color={activeTab === 'pair' ? '#001A33' : '#FFF'} 
              />
            </TouchableOpacity>
          </View>
          


           {/* <MaterialCommunityIcons 
      name="account-circle" 
      size={isVerySmallScreen ? 32 : width <= 480 ? 40 : 48} 
      color="#F5A623" 
    /> */}
 <NavButton name="profile" label="Profile" icon="account-circle" />
          {/* <NavButton name="devices" label="Devices" icon="devices" /> */}
        </View>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#001A33',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#001A33',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 18,
  },
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  contentContainer: {
    alignItems: 'center',
    paddingTop: 15,
    paddingHorizontal: 20,
  },
  smallContentContainer: {
    paddingTop: 10,
    paddingHorizontal: 15,
  },
  verySmallContentContainer: {
    paddingTop: 8,
    paddingHorizontal: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 50,
    marginTop: 50,
    width: '100%',
  },
  smallHeaderRow: {
    marginBottom: 80,
    marginTop: 50,
  },
  verySmallHeaderRow: {
    marginBottom: 20,
    marginTop: 20,
  },
  logoContainer: {
    width: 80,
    marginLeft:20,
    alignItems: 'flex-start',
  },
  titleContainer: {
    alignItems: 'center',
    flex: 1,
  },
  titleTelugu: {
    fontFamily: 'Telugu-Title',
    color: '#FFFFFF',
    fontSize: 35,
    letterSpacing: 1,
  },
  smallTitleTelugu: {
    fontSize: 28,
  },
  verySmallTitleTelugu: {
    fontSize: 22,
    letterSpacing: 0.5,
  },
  titleEnglish: {
    fontFamily: 'English-Title',
    color: '#FFDFAF',
    fontSize: 30,
    marginTop: -2,
  },
  smallTitleEnglish: {
    fontSize: 24,
  },
  verySmallTitleEnglish: {
    fontSize: 18,
    marginTop: -1,
  },
  logoutButton: {
    padding: 8,
    backgroundColor: 'rgba(255,107,107,0.2)',
    borderRadius: 12,
    width: 60,
    alignItems: 'flex-end',
  },
  verySmallLogoutButton: {
    padding: 6,
    borderRadius: 8,
    width: 50,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 20,
    width: '100%',
  },
  bottomSpacing: {
    height: 120,
  },
  verySmallBottomSpacing: {
    height: 100,
  },
  bottomNavWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 18,
    alignItems: 'center',
    zIndex: 50,
  },
  bottomNavBackground: {
    position: 'absolute',
    width: '90%',
    height: 74,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.06)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 12,
  },
  smallBottomNavBackground: {
    height: 65,
    borderRadius: 35,
  },
  verySmallBottomNavBackground: {
    height: 58,
    borderRadius: 30,
    width: '92%',
  },
  bottomNavRow: {
    width: '90%',
    height: 74,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  smallBottomNavRow: {
    height: 65,
    paddingHorizontal: 8,
  },
  verySmallBottomNavRow: {
    height: 58,
    paddingHorizontal: 6,
    width: '92%',
  },
  navButtonContainer: {
    width: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  iconWrapActive: {
    backgroundColor: '#FFDFAF',
    transform: [{ scale: 1.05 }],
    shadowColor: '#FFDFAF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: Platform.OS === 'android' ? 6 : 0,
  },
  navLabel: {
    fontSize: 10,
    color: '#FFFFFF',
    opacity: 0.9,
    marginTop: 4,
  },
  verySmallNavLabel: {
    fontSize: 9,
  },
  navLabelActive: {
    color: '#FFDFAF',
    fontWeight: '600',
  },
  middleButtonWrap: {
    position: 'absolute',
    left: '50%',
    marginLeft: -28,
  },
  smallMiddleButtonWrap: {
    marginLeft: -25,
  },
  verySmallMiddleButtonWrap: {
    marginLeft: -22,
  },
  middleButton: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#00C8C8',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#00C8C8',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 18,
    elevation: 10,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  smallMiddleButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
  },
  verySmallMiddleButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 3,
  },
  middleButtonActive: {
    backgroundColor: '#FFDFAF',
  },

  logoImage:{
    width:80,
    height:100,
    borderRadius: 70,
  }
});