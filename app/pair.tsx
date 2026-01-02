// // app/pair.tsx
// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { useEffect, useState } from 'react';
// import {
//     Alert,
//     Dimensions,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     View
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';

// const { width } = Dimensions.get('window');

// interface Device {
//   id: string;
//   name: string;
//   type: 'phone' | 'tablet' | 'laptop' | 'tv' | 'speaker';
//   isConnected: boolean;
//   signalStrength: number;
//   lastConnected: string;
//   batteryLevel?: number;
// }

// export default function PairScreen() {
//   const [isScanning, setIsScanning] = useState(false);
//   const [pairedDevices, setPairedDevices] = useState<Device[]>([]);
//   const [availableDevices, setAvailableDevices] = useState<Device[]>([]);

//   useEffect(() => {
//     // Load initial paired devices
//     setPairedDevices([
//       {
//         id: '1',
//         name: "Rakesh's iPhone",
//         type: 'phone',
//         isConnected: true,
//         signalStrength: 90,
//         lastConnected: 'Just now',
//         batteryLevel: 85
//       },
//       {
//         id: '2',
//         name: "Living Room TV",
//         type: 'tv',
//         isConnected: false,
//         signalStrength: 75,
//         lastConnected: '2 hours ago'
//       }
//     ]);

//     // Simulate device discovery
//     startDeviceScan();
//   }, []);

//   const startDeviceScan = () => {
//     setIsScanning(true);
    
//     // Simulate finding devices
//     setTimeout(() => {
//       setAvailableDevices([
//         {
//           id: '3',
//           name: "Samsung Tablet",
//           type: 'tablet',
//           isConnected: false,
//           signalStrength: 60,
//           lastConnected: 'Never'
//         },
//         {
//           id: '4',
//           name: "MacBook Pro",
//           type: 'laptop',
//           isConnected: false,
//           signalStrength: 80,
//           lastConnected: 'Never'
//         },
//         {
//           id: '5',
//           name: "Wireless Speaker",
//           type: 'speaker',
//           isConnected: false,
//           signalStrength: 70,
//           lastConnected: 'Never'
//         }
//       ]);
//       setIsScanning(false);
//     }, 2000);
//   };

//   const handleBack = () => {
//     router.back();
//   };

//   const handlePairDevice = (device: Device) => {
//     Alert.alert(
//       "Pair Device",
//       `Do you want to pair with ${device.name}?`,
//       [
//         {
//           text: "Cancel",
//           style: "cancel"
//         },
//         {
//           text: "Pair",
//           onPress: () => {
//             // Simulate pairing process
//             setIsScanning(true);
//             setTimeout(() => {
//               setPairedDevices(prev => [device, ...prev]);
//               setAvailableDevices(prev => prev.filter(d => d.id !== device.id));
//               setIsScanning(false);
//               Alert.alert("Success", `Successfully paired with ${device.name}`);
//             }, 1500);
//           }
//         }
//       ]
//     );
//   };

//   const handleDisconnect = (device: Device) => {
//     Alert.alert(
//       "Disconnect Device",
//       `Do you want to disconnect ${device.name}?`,
//       [
//         {
//           text: "Cancel",
//           style: "cancel"
//         },
//         {
//           text: "Disconnect",
//           style: "destructive",
//           onPress: () => {
//             setPairedDevices(prev => 
//               prev.map(d => 
//                 d.id === device.id ? { ...d, isConnected: false } : d
//               )
//             );
//           }
//         }
//       ]
//     );
//   };

//   const handleForgetDevice = (device: Device) => {
//     Alert.alert(
//       "Forget Device",
//       `Do you want to forget ${device.name}? This will remove it from your paired devices.`,
//       [
//         {
//           text: "Cancel",
//           style: "cancel"
//         },
//         {
//           text: "Forget",
//           style: "destructive",
//           onPress: () => {
//             setPairedDevices(prev => prev.filter(d => d.id !== device.id));
//           }
//         }
//       ]
//     );
//   };

//   const getDeviceIcon = (type: string) => {
//     switch (type) {
//       case 'phone': return 'cellphone';
//       case 'tablet': return 'tablet';
//       case 'laptop': return 'laptop';
//       case 'tv': return 'television';
//       case 'speaker': return 'speaker';
//       default: return 'devices';
//     }
//   };

//   const getDeviceColor = (type: string) => {
//     switch (type) {
//       case 'phone': return '#007AFF';
//       case 'tablet': return '#5856D6';
//       case 'laptop': return '#FF9500';
//       case 'tv': return '#FF2D55';
//       case 'speaker': return '#4CD964';
//       default: return '#8E8E93';
//     }
//   };

//   const getSignalStrengthIcon = (strength: number) => {
//     if (strength >= 80) return 'wifi-strength-4';
//     if (strength >= 60) return 'wifi-strength-3';
//     if (strength >= 40) return 'wifi-strength-2';
//     if (strength >= 20) return 'wifi-strength-1';
//     return 'wifi-strength-outline';
//   };

//   const DeviceCard = ({ device, showActions = true }: { device: Device, showActions?: boolean }) => (
//     <View style={styles.deviceCard}>
//       <View style={styles.deviceHeader}>
//         <View style={styles.deviceInfo}>
//           <View style={[styles.deviceIcon, { backgroundColor: getDeviceColor(device.type) + '20' }]}>
//             <MaterialCommunityIcons 
//               name={getDeviceIcon(device.type)} 
//               size={24} 
//               color={getDeviceColor(device.type)} 
//             />
//           </View>
//           <View style={styles.deviceDetails}>
//             <Text style={styles.deviceName}>{device.name}</Text>
//             <View style={styles.deviceStatus}>
//               <MaterialCommunityIcons 
//                 name={getSignalStrengthIcon(device.signalStrength)} 
//                 size={16} 
//                 color={device.isConnected ? '#4CD964' : '#8E8E93'} 
//               />
//               <Text style={[
//                 styles.connectionStatus,
//                 { color: device.isConnected ? '#4CD964' : '#8E8E93' }
//               ]}>
//                 {device.isConnected ? 'Connected' : 'Not Connected'}
//               </Text>
//             </View>
//           </View>
//         </View>
        
//         {device.batteryLevel && (
//           <View style={styles.batteryInfo}>
//             <MaterialCommunityIcons 
//               name="battery" 
//               size={16} 
//               color={
//                 device.batteryLevel > 70 ? '#4CD964' :
//                 device.batteryLevel > 30 ? '#FF9500' : '#FF3B30'
//               } 
//             />
//             <Text style={styles.batteryText}>{device.batteryLevel}%</Text>
//           </View>
//         )}
//       </View>

//       <View style={styles.deviceFooter}>
//         <Text style={styles.lastConnected}>Last connected: {device.lastConnected}</Text>
        
//         {showActions && (
//           <View style={styles.deviceActions}>
//             {device.isConnected ? (
//               <TouchableOpacity 
//                 style={[styles.actionButton, styles.disconnectButton]}
//                 onPress={() => handleDisconnect(device)}
//               >
//                 <MaterialCommunityIcons name="link-off" size={16} color="#FF3B30" />
//                 <Text style={[styles.actionText, { color: '#FF3B30' }]}>Disconnect</Text>
//               </TouchableOpacity>
//             ) : (
//               <TouchableOpacity 
//                 style={[styles.actionButton, styles.connectButton]}
//                 onPress={() => handlePairDevice(device)}
//               >
//                 <MaterialCommunityIcons name="link" size={16} color="#007AFF" />
//                 <Text style={[styles.actionText, { color: '#007AFF' }]}>Connect</Text>
//               </TouchableOpacity>
//             )}
            
//             <TouchableOpacity 
//               style={[styles.actionButton, styles.forgetButton]}
//               onPress={() => handleForgetDevice(device)}
//             >
//               <MaterialCommunityIcons name="delete-outline" size={16} color="#8E8E93" />
//               <Text style={[styles.actionText, { color: '#8E8E93' }]}>Forget</Text>
//             </TouchableOpacity>
//           </View>
//         )}
//       </View>
//     </View>
//   );

//   const AvailableDeviceCard = ({ device }: { device: Device }) => (
//     <TouchableOpacity 
//       style={styles.availableDeviceCard}
//       onPress={() => handlePairDevice(device)}
//     >
//       <View style={styles.availableDeviceHeader}>
//         <View style={styles.deviceInfo}>
//           <View style={[styles.deviceIcon, { backgroundColor: getDeviceColor(device.type) + '20' }]}>
//             <MaterialCommunityIcons 
//               name={getDeviceIcon(device.type)} 
//               size={24} 
//               color={getDeviceColor(device.type)} 
//             />
//           </View>
//           <View style={styles.deviceDetails}>
//             <Text style={styles.deviceName}>{device.name}</Text>
//             <Text style={styles.deviceType}>{device.type.charAt(0).toUpperCase() + device.type.slice(1)}</Text>
//           </View>
//         </View>
        
//         <View style={styles.signalInfo}>
//           <MaterialCommunityIcons 
//             name={getSignalStrengthIcon(device.signalStrength)} 
//             size={20} 
//             color="#007AFF" 
//           />
//           <Text style={styles.signalText}>Available</Text>
//         </View>
//       </View>
      
//       <View style={styles.pairButton}>
//         <MaterialCommunityIcons name="link-plus" size={20} color="#007AFF" />
//         <Text style={styles.pairButtonText}>Pair Device</Text>
//       </View>
//     </TouchableOpacity>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={handleBack} style={styles.backButton}>
//           <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Pair Devices</Text>
//         <TouchableOpacity 
//           style={styles.scanButton}
//           onPress={startDeviceScan}
//           disabled={isScanning}
//         >
//           <MaterialCommunityIcons 
//             name={isScanning ? "refresh" : "magnify"} 
//             size={24} 
//             color="#00C8C8" 
//           />
//         </TouchableOpacity>
//       </View>

//       <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
//         {/* Connection Status */}
//         <View style={styles.connectionStatusCard}>
//           <View style={styles.statusHeader}>
//             <MaterialCommunityIcons name="link-variant" size={32} color="#00C8C8" />
//             <Text style={styles.statusTitle}>Device Connection</Text>
//           </View>
//           <Text style={styles.statusText}>
//             {isScanning ? 'Scanning for devices...' : 'Ready to connect with nearby devices'}
//           </Text>
//           <View style={styles.connectionStats}>
//             <View style={styles.stat}>
//               <Text style={styles.statNumber}>{pairedDevices.length}</Text>
//               <Text style={styles.statLabel}>Paired</Text>
//             </View>
//             <View style={styles.stat}>
//               <Text style={styles.statNumber}>{availableDevices.length}</Text>
//               <Text style={styles.statLabel}>Available</Text>
//             </View>
//             <View style={styles.stat}>
//               <Text style={styles.statNumber}>
//                 {pairedDevices.filter(d => d.isConnected).length}
//               </Text>
//               <Text style={styles.statLabel}>Connected</Text>
//             </View>
//           </View>
//         </View>

//         {/* Paired Devices */}
//         {pairedDevices.length > 0 && (
//           <View style={styles.section}>
//             <Text style={styles.sectionTitle}>Paired Devices</Text>
//             <Text style={styles.sectionSubtitle}>Your connected and saved devices</Text>
//             {pairedDevices.map(device => (
//               <DeviceCard key={device.id} device={device} />
//             ))}
//           </View>
//         )}

//         {/* Available Devices */}
//         <View style={styles.section}>
//           <View style={styles.sectionHeader}>
//             <View>
//               <Text style={styles.sectionTitle}>Available Devices</Text>
//               <Text style={styles.sectionSubtitle}>
//                 {isScanning ? 'Scanning...' : 'Nearby devices ready to pair'}
//               </Text>
//             </View>
//             {isScanning && (
//               <MaterialCommunityIcons name="loading" size={20} color="#00C8C8" />
//             )}
//           </View>
          
//           {availableDevices.length > 0 ? (
//             availableDevices.map(device => (
//               <AvailableDeviceCard key={device.id} device={device} />
//             ))
//           ) : (
//             <View style={styles.emptyState}>
//               <MaterialCommunityIcons name="devices" size={60} color="#666" />
//               <Text style={styles.emptyStateTitle}>
//                 {isScanning ? 'Scanning for devices...' : 'No devices found'}
//               </Text>
//               <Text style={styles.emptyStateText}>
//                 {isScanning 
//                   ? 'Please wait while we search for nearby devices'
//                   : 'Make sure your devices are nearby and in pairing mode'
//                 }
//               </Text>
//             </View>
//           )}
//         </View>

//         {/* Help Section */}
//         <View style={styles.helpSection}>
//           <Text style={styles.helpTitle}>Connection Help</Text>
//           <View style={styles.helpTips}>
//             <View style={styles.helpTip}>
//               <MaterialCommunityIcons name="wifi" size={20} color="#00C8C8" />
//               <Text style={styles.helpText}>Ensure devices are on same network</Text>
//             </View>
//             <View style={styles.helpTip}>
//               <MaterialCommunityIcons name="bluetooth" size={20} color="#00C8C8" />
//               <Text style={styles.helpText}>Enable Bluetooth for better discovery</Text>
//             </View>
//             <View style={styles.helpTip}>
//               <MaterialCommunityIcons name="refresh" size={20} color="#00C8C8" />
//               <Text style={styles.helpText}>Tap scan button to refresh device list</Text>
//             </View>
//           </View>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#001A33',
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 20,
//     paddingVertical: 16,
//     backgroundColor: '#001A33',
//   },
//   backButton: {
//     padding: 8,
//   },
//   headerTitle: {
//     color: '#FFFFFF',
//     fontSize: 20,
//     fontWeight: 'bold',
//   },
//   scanButton: {
//     padding: 8,
//   },
//   scrollView: {
//     flex: 1,
//   },
//   connectionStatusCard: {
//     backgroundColor: 'rgba(255,255,255,0.08)',
//     marginHorizontal: 20,
//     marginBottom: 24,
//     borderRadius: 16,
//     padding: 20,
//   },
//   statusHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   statusTitle: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginLeft: 12,
//   },
//   statusText: {
//     color: '#CCCCCC',
//     fontSize: 14,
//     marginBottom: 16,
//     lineHeight: 20,
//   },
//   connectionStats: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//   },
//   stat: {
//     alignItems: 'center',
//   },
//   statNumber: {
//     color: '#FFDFAF',
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 4,
//   },
//   statLabel: {
//     color: '#CCCCCC',
//     fontSize: 12,
//   },
//   section: {
//     marginBottom: 24,
//     paddingHorizontal: 20,
//   },
//   sectionHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 16,
//   },
//   sectionTitle: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 4,
//   },
//   sectionSubtitle: {
//     color: '#CCCCCC',
//     fontSize: 14,
//   },
//   deviceCard: {
//     backgroundColor: 'rgba(255,255,255,0.08)',
//     borderRadius: 12,
//     padding: 16,
//     marginBottom: 12,
//   },
//   availableDeviceCard: {
//     backgroundColor: 'rgba(255,255,255,0.08)',
//     borderRadius: 12,
//     padding: 16,
//     marginBottom: 12,
//   },
//   deviceHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//     marginBottom: 12,
//   },
//   availableDeviceHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   deviceInfo: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     flex: 1,
//   },
//   deviceIcon: {
//     width: 48,
//     height: 48,
//     borderRadius: 12,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//   },
//   deviceDetails: {
//     flex: 1,
//   },
//   deviceName: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   deviceType: {
//     color: '#CCCCCC',
//     fontSize: 14,
//   },
//   deviceStatus: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//   },
//   connectionStatus: {
//     fontSize: 12,
//     fontWeight: '500',
//   },
//   batteryInfo: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 4,
//   },
//   batteryText: {
//     color: '#CCCCCC',
//     fontSize: 12,
//   },
//   signalInfo: {
//     alignItems: 'center',
//   },
//   signalText: {
//     color: '#007AFF',
//     fontSize: 12,
//     fontWeight: '500',
//     marginTop: 2,
//   },
//   deviceFooter: {
//     borderTopWidth: 1,
//     borderTopColor: 'rgba(255,255,255,0.1)',
//     paddingTop: 12,
//   },
//   lastConnected: {
//     color: '#888',
//     fontSize: 12,
//     marginBottom: 12,
//   },
//   deviceActions: {
//     flexDirection: 'row',
//     gap: 12,
//   },
//   actionButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 8,
//     backgroundColor: 'rgba(255,255,255,0.05)',
//     gap: 4,
//   },
//   connectButton: {
//     backgroundColor: 'rgba(0,122,255,0.1)',
//   },
//   disconnectButton: {
//     backgroundColor: 'rgba(255,59,48,0.1)',
//   },
//   forgetButton: {
//     backgroundColor: 'rgba(142,142,147,0.1)',
//   },
//   actionText: {
//     fontSize: 12,
//     fontWeight: '500',
//   },
//   pairButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: 'rgba(0,122,255,0.1)',
//     padding: 12,
//     borderRadius: 8,
//     gap: 8,
//   },
//   pairButtonText: {
//     color: '#007AFF',
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   emptyState: {
//     alignItems: 'center',
//     paddingVertical: 40,
//     backgroundColor: 'rgba(255,255,255,0.05)',
//     borderRadius: 12,
//   },
//   emptyStateTitle: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//     marginTop: 16,
//     marginBottom: 8,
//   },
//   emptyStateText: {
//     color: '#CCCCCC',
//     fontSize: 14,
//     textAlign: 'center',
//     paddingHorizontal: 20,
//     lineHeight: 20,
//   },
//   helpSection: {
//     backgroundColor: 'rgba(255,255,255,0.08)',
//     marginHorizontal: 20,
//     marginBottom: 24,
//     borderRadius: 16,
//     padding: 20,
//   },
//   helpTitle: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: 'bold',
//     marginBottom: 12,
//   },
//   helpTips: {
//     gap: 12,
//   },
//   helpTip: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//   },
//   helpText: {
//     color: '#CCCCCC',
//     fontSize: 14,
//     flex: 1,
//     lineHeight: 20,
//   },
// });


// app/pair.tsx
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { clearUserData, getToken, getUserData } from '../services/api';

const { width } = Dimensions.get('window');

interface Device {
  id: string;
  name: string;
  account: number;
  account_name: string;
  pairing_code: string;
  tv_uuid: string;
  is_paired: boolean;
  created_at: string;
  updated_at: string;
}

const BASE_URL = "https://viewsync.cloud/api";

export default function PairScreen() {
  const [showPairModal, setShowPairModal] = useState(false);
  const [pairingCode, setPairingCode] = useState('');
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);
  const [pairing, setPairing] = useState(false);
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    loadUserData();
  }, []);

  useEffect(() => {
    if (userData) {
      fetchDevices();
    }
  }, [userData]);

  const loadUserData = async () => {
    try {
      const data = await getUserData();
      setUserData(data);
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const fetchDevices = async () => {
    setLoading(true);
    try {
      const token = await getToken();
      if (!token) {
        await clearUserData();
        return;
      }

      const response = await fetch(`${BASE_URL}/devices/`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        await clearUserData();
        return;
      }

      const result = await response.json();
      
      if (result.status === 'success' && result.data) {
        // Filter devices by current user's account name
        const userDevices = result.data.filter((device: Device) => 
          device.account_name === userData?.username
        );
        setDevices(userDevices);
      } else {
        Alert.alert('Error', result.message || 'Failed to fetch devices');
      }
    } catch (error) {
      console.error('Fetch devices error:', error);
      Alert.alert('Error', 'Network error occurred');
    } finally {
      setLoading(false);
    }
  };

  const pairDevice = async () => {
    if (!pairingCode.trim()) {
      Alert.alert('Error', 'Please enter a pairing code');
      return;
    }

    if (!userData?.id) {
      Alert.alert('Error', 'User data not found');
      return;
    }

    setPairing(true);
    try {
      const token = await getToken();
      if (!token) {
        await clearUserData();
        return;
      }

      const requestBody = {
        pairing_code: pairingCode.trim(),
        account: userData.id
      };

      const response = await fetch(`${BASE_URL}/devices/pair/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(requestBody),
      });

      if (response.status === 401) {
        await clearUserData();
        return;
      }

      const result = await response.json();
      
      if (result.status === 'success') {
        Alert.alert('Success', 'Device paired successfully!');
        setShowPairModal(false);
        setPairingCode('');
        fetchDevices(); // Refresh the device list
      } else {
        Alert.alert('Error', result.message || 'Failed to pair device');
      }
    } catch (error) {
      console.error('Pair device error:', error);
      Alert.alert('Error', 'Network error occurred');
    } finally {
      setPairing(false);
    }
  };

  const unpairDevice = async (deviceId: string) => {
    Alert.alert(
      'Unpair Device',
      'Are you sure you want to unpair this device?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Unpair',
          style: 'destructive',
          onPress: async () => {
            try {
              const token = await getToken();
              if (!token) {
                await clearUserData();
                return;
              }

              const response = await fetch(`${BASE_URL}/devices/${deviceId}/unpair/`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${token}`,
                },
              });

              if (response.status === 401) {
                await clearUserData();
                return;
              }

              const result = await response.json();
              
              if (result.status === 'success') {
                Alert.alert('Success', 'Device unpaired successfully');
                fetchDevices(); // Refresh the device list
              } else {
                Alert.alert('Error', result.message || 'Failed to unpair device');
              }
            } catch (error) {
              console.error('Unpair device error:', error);
              Alert.alert('Error', 'Network error occurred');
            }
          }
        }
      ]
    );
  };

  const handleBack = () => {
    router.back();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getDeviceIcon = (deviceName: string) => {
    const name = deviceName.toLowerCase();
    if (name.includes('tv') || name.includes('television')) return 'television';
    if (name.includes('phone') || name.includes('mobile')) return 'cellphone';
    if (name.includes('tablet') || name.includes('ipad')) return 'tablet';
    if (name.includes('laptop') || name.includes('macbook')) return 'laptop';
    if (name.includes('speaker')) return 'speaker';
    return 'devices';
  };

  const getDeviceColor = (isPaired: boolean) => {
    return isPaired ? '#4CD964' : '#8E8E93';
  };

  const DeviceCard = ({ device }: { device: Device }) => (
    <View style={styles.deviceCard}>
      <View style={styles.deviceHeader}>
        <View style={styles.deviceInfo}>
          <View style={[
            styles.deviceIcon, 
            { backgroundColor: getDeviceColor(device.is_paired) + '20' }
          ]}>
            <MaterialCommunityIcons 
              name={getDeviceIcon(device.name)} 
              size={24} 
              color={getDeviceColor(device.is_paired)} 
            />
          </View>
          <View style={styles.deviceDetails}>
            <Text style={styles.deviceName}>{device.name}</Text>
            <View style={styles.deviceStatus}>
              <View style={[
                styles.statusDot,
                { backgroundColor: device.is_paired ? '#4CD964' : '#8E8E93' }
              ]} />
              <Text style={[
                styles.connectionStatus,
                { color: device.is_paired ? '#4CD964' : '#8E8E93' }
              ]}>
                {device.is_paired ? 'Paired' : 'Not Paired'}
              </Text>
            </View>
          </View>
        </View>
        
        {device.is_paired && (
          <TouchableOpacity 
            style={styles.unpairButton}
            onPress={() => unpairDevice(device.id.toString())}
          >
            <MaterialCommunityIcons name="link-off" size={20} color="#FF3B30" />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.deviceFooter}>
        <View style={styles.deviceMeta}>
          <Text style={styles.metaLabel}>Pairing Code:</Text>
          <Text style={styles.metaValue}>{device.pairing_code}</Text>
        </View>
        <View style={styles.deviceMeta}>
          <Text style={styles.metaLabel}>Device ID:</Text>
          <Text style={styles.metaValue} numberOfLines={1} ellipsizeMode="middle">
            {device.tv_uuid}
          </Text>
        </View>
        <View style={styles.deviceMeta}>
          <Text style={styles.metaLabel}>Paired on:</Text>
          <Text style={styles.metaValue}>{formatDate(device.created_at)}</Text>
        </View>
      </View>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Pair Devices</Text>
          <View style={styles.headerRight} />
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#3FA9F5" />
          <Text style={styles.loadingText}>Loading devices...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pair Devices</Text>
        <TouchableOpacity 
          style={styles.pairButton}
          onPress={() => setShowPairModal(true)}
        >
          <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Welcome Card */}
        <View style={styles.welcomeCard}>
          <View style={styles.welcomeHeader}>
            <MaterialCommunityIcons name="link-variant" size={32} color="#00C8C8" />
            <Text style={styles.welcomeTitle}>Device Pairing</Text>
          </View>
          <Text style={styles.welcomeText}>
            Pair your devices using pairing codes to enable seamless content sharing 
            and synchronization across all your screens.
          </Text>
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{devices.length}</Text>
              <Text style={styles.statLabel}>Total Devices</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>
                {devices.filter(d => d.is_paired).length}
              </Text>
              <Text style={styles.statLabel}>Paired</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>
                {devices.filter(d => !d.is_paired).length}
              </Text>
              <Text style={styles.statLabel}>Available</Text>
            </View>
          </View>
        </View>

        {/* Quick Action */}
        <TouchableOpacity 
          style={styles.quickActionCard}
          onPress={() => setShowPairModal(true)}
        >
          <View style={styles.quickActionContent}>
            <View style={styles.quickActionIcon}>
              <MaterialCommunityIcons name="qrcode-scan" size={28} color="#FFFFFF" />
            </View>
            <View style={styles.quickActionText}>
              <Text style={styles.quickActionTitle}>Pair New Device</Text>
              <Text style={styles.quickActionSubtitle}>
                Enter pairing code to connect a new device
              </Text>
            </View>
            <MaterialCommunityIcons name="chevron-right" size={24} color="#FFFFFF" />
          </View>
        </TouchableOpacity>

        {/* Devices List */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            My Devices ({devices.length})
          </Text>
          
          {devices.length > 0 ? (
            devices.map(device => (
              <DeviceCard key={device.id} device={device} />
            ))
          ) : (
            <View style={styles.emptyState}>
              <MaterialCommunityIcons name="devices" size={80} color="#666" />
              <Text style={styles.emptyStateTitle}>No Devices Paired</Text>
              <Text style={styles.emptyStateText}>
                Start by pairing your first device to enable content sharing
              </Text>
              <TouchableOpacity 
                style={styles.emptyStateButton}
                onPress={() => setShowPairModal(true)}
              >
                <Text style={styles.emptyStateButtonText}>Pair First Device</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Help Section */}
        <View style={styles.helpSection}>
          <Text style={styles.helpTitle}>How to Pair</Text>
          <View style={styles.helpTips}>
            <View style={styles.helpTip}>
              <View style={styles.helpNumber}>
                <Text style={styles.helpNumberText}>1</Text>
              </View>
              <Text style={styles.helpText}>
                Get the pairing code from your device's settings
              </Text>
            </View>
            <View style={styles.helpTip}>
              <View style={styles.helpNumber}>
                <Text style={styles.helpNumberText}>2</Text>
              </View>
              <Text style={styles.helpText}>
                Enter the code in the pairing form
              </Text>
            </View>
            <View style={styles.helpTip}>
              <View style={styles.helpNumber}>
                <Text style={styles.helpNumberText}>3</Text>
              </View>
              <Text style={styles.helpText}>
                Your device will appear in the list once paired
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Pair Device Modal */}
      <Modal
        visible={showPairModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Pair New Device</Text>
            <TouchableOpacity 
              onPress={() => {
                setShowPairModal(false);
                setPairingCode('');
              }}
            >
              <MaterialCommunityIcons name="close" size={24} color="#000" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            {/* Pairing Code Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Pairing Code *</Text>
              <TextInput
                style={styles.textInput}
                value={pairingCode}
                onChangeText={setPairingCode}
                placeholder="Enter 6-digit pairing code"
                placeholderTextColor="#999"
                maxLength={6}
                autoCapitalize="characters"
                autoCorrect={false}
              />
              <Text style={styles.inputHelp}>
                Enter the pairing code displayed on your device
              </Text>
            </View>

            {/* User Info */}
            <View style={styles.userInfoCard}>
              <Text style={styles.userInfoTitle}>Pairing as</Text>
              <View style={styles.userInfoRow}>
                <MaterialCommunityIcons name="account" size={20} color="#666" />
                <Text style={styles.userInfoText}>
                  {userData?.username || 'Unknown User'}
                </Text>
              </View>
              <View style={styles.userInfoRow}>
                <MaterialCommunityIcons name="identifier" size={20} color="#666" />
                <Text style={styles.userInfoText}>
                  Account ID: {userData?.id || 'N/A'}
                </Text>
              </View>
            </View>

            {/* Instructions */}
            <View style={styles.instructionsCard}>
              <Text style={styles.instructionsTitle}>Where to find pairing code?</Text>
              <View style={styles.instructionStep}>
                <MaterialCommunityIcons name="television" size={20} color="#3FA9F5" />
                <Text style={styles.instructionText}>
                  On your TV: Go to Settings → Device Connection → Pairing Code
                </Text>
              </View>
              <View style={styles.instructionStep}>
                <MaterialCommunityIcons name="cellphone" size={20} color="#3FA9F5" />
                <Text style={styles.instructionText}>
                  On mobile app: Check the device settings or about section
                </Text>
              </View>
              <View style={styles.instructionStep}>
                <MaterialCommunityIcons name="qrcode" size={20} color="#3FA9F5" />
                <Text style={styles.instructionText}>
                  Some devices show QR codes that can be scanned
                </Text>
              </View>
            </View>
          </ScrollView>

          <View style={styles.modalFooter}>
            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={() => {
                setShowPairModal(false);
                setPairingCode('');
              }}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[
                styles.pairSubmitButton,
                (!pairingCode.trim() || pairing) && styles.pairSubmitButtonDisabled
              ]}
              onPress={pairDevice}
              disabled={!pairingCode.trim() || pairing}
            >
              {pairing ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                <>
                  <MaterialCommunityIcons name="link" size={20} color="#FFFFFF" />
                  <Text style={styles.pairSubmitButtonText}>Pair Device</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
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
  pairButton: {
    padding: 8,
  },
  headerRight: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#FFFFFF',
    marginTop: 12,
    fontSize: 16,
  },
  welcomeCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    padding: 20,
  },
  welcomeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  welcomeTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  welcomeText: {
    color: '#CCCCCC',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    color: '#FFDFAF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    color: '#CCCCCC',
    fontSize: 12,
  },
  quickActionCard: {
    backgroundColor: 'rgba(63,169,245,0.1)',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(63,169,245,0.3)',
  },
  quickActionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#3FA9F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  quickActionText: {
    flex: 1,
  },
  quickActionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  quickActionSubtitle: {
    color: '#CCCCCC',
    fontSize: 14,
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  deviceCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  deviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  deviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  deviceIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  deviceDetails: {
    flex: 1,
  },
  deviceName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  deviceStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  connectionStatus: {
    fontSize: 12,
    fontWeight: '500',
  },
  unpairButton: {
    padding: 8,
    backgroundColor: 'rgba(255,59,48,0.1)',
    borderRadius: 8,
  },
  deviceFooter: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    paddingTop: 12,
    gap: 8,
  },
  deviceMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaLabel: {
    color: '#CCCCCC',
    fontSize: 12,
    fontWeight: '500',
  },
  metaValue: {
    color: '#FFFFFF',
    fontSize: 12,
    flex: 1,
    textAlign: 'right',
    marginLeft: 8,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
  },
  emptyStateTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateText: {
    color: '#CCCCCC',
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 20,
    lineHeight: 20,
    marginBottom: 20,
  },
  emptyStateButton: {
    backgroundColor: '#3FA9F5',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  emptyStateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  helpSection: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 16,
    padding: 20,
  },
  helpTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  helpTips: {
    gap: 12,
  },
  helpTip: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  helpNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#3FA9F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  helpNumberText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  helpText: {
    color: '#CCCCCC',
    fontSize: 14,
    flex: 1,
    lineHeight: 20,
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 16,
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 2,
  },
  inputHelp: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
    textAlign: 'center',
  },
  userInfoCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    padding: 16,
    marginBottom: 20,
  },
  userInfoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 8,
  },
  userInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  userInfoText: {
    fontSize: 14,
    color: '#666',
  },
  instructionsCard: {
    backgroundColor: '#F0F8FF',
    borderRadius: 8,
    padding: 16,
    marginBottom: 20,
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 12,
  },
  instructionStep: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  instructionText: {
    fontSize: 14,
    color: '#666',
    flex: 1,
    lineHeight: 20,
  },
  modalFooter: {
    flexDirection: 'row',
    gap: 12,
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
  },
  cancelButton: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  pairSubmitButton: {
    flex: 2,
    padding: 16,
    backgroundColor: '#3FA9F5',
    borderRadius: 8,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  pairSubmitButtonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  pairSubmitButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});