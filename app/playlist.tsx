// // app/playlist.tsx
// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';

// export default function PlaylistScreen() {
//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
//           <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Playlists</Text>
//         <View style={styles.headerRight} />
//       </View>
//       <View style={styles.content}>
//         <Text style={styles.comingSoon}>Playlists Coming Soon!</Text>
//       </View>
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
//   },
//   backButton: {
//     padding: 8,
//   },
//   headerTitle: {
//     color: '#FFFFFF',
//     fontSize: 20,
//     fontWeight: 'bold',
//   },
//   headerRight: {
//     width: 40,
//   },
//   content: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   comingSoon: {
//     color: '#FFFFFF',
//     fontSize: 18,
//   },
// });

// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { useEffect, useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   Dimensions,
//   FlatList,
//   Image,
//   Modal,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import ProtectedRoute from '../components/ProtectedRoute';
// import { useAuth } from '../context/AuthContext';
// import { Playlist, playlistApi, PlaylistItem } from '../services/api';

// const { width } = Dimensions.get('window');

// export default function PlaylistScreen() {
//   const { userData } = useAuth();
//   const [playlists, setPlaylists] = useState<Playlist[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [createModalVisible, setCreateModalVisible] = useState(false);
//   const [viewModalVisible, setViewModalVisible] = useState(false);
//   const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
//   const [playlistName, setPlaylistName] = useState('');
//   const [playlistDescription, setPlaylistDescription] = useState('');
//   const [creating, setCreating] = useState(false);

//   // Load playlists on component mount
//   useEffect(() => {
//     loadPlaylists();
//   }, []);

//   const loadPlaylists = async () => {
//     try {
//       setLoading(true);
//       const result = await playlistApi.getPlaylists();
      
//       if (result.success && result.data) {
//         // Filter playlists to show only current user's playlists
//         const userPlaylists = result.data.filter(
//           (playlist: Playlist) => playlist.account_username === userData?.username
//         );
//         setPlaylists(userPlaylists);
//       } else {
//         Alert.alert('Error', result.message || 'Failed to load playlists');
//       }
//     } catch (error) {
//       console.error('Load playlists error:', error);
//       Alert.alert('Error', 'Failed to load playlists');
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   const handleRefresh = () => {
//     setRefreshing(true);
//     loadPlaylists();
//   };

//   const handleBack = () => {
//     router.back();
//   };

//   const createPlaylist = async () => {
//     if (!playlistName.trim()) {
//       Alert.alert('Error', 'Please enter a playlist name');
//       return;
//     }

//     try {
//       setCreating(true);
//       const result = await playlistApi.createPlaylist(playlistName, playlistDescription);
      
//       if (result.success) {
//         Alert.alert('Success', 'Playlist created successfully!');
//         setCreateModalVisible(false);
//         setPlaylistName('');
//         setPlaylistDescription('');
//         loadPlaylists(); // Refresh the list
//       } else {
//         Alert.alert('Error', result.message || 'Failed to create playlist');
//       }
//     } catch (error) {
//       console.error('Create playlist error:', error);
//       Alert.alert('Error', 'Failed to create playlist');
//     } finally {
//       setCreating(false);
//     }
//   };

//   const deletePlaylist = async (playlistId: string) => {
//     Alert.alert(
//       'Delete Playlist',
//       'Are you sure you want to delete this playlist?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               const result = await playlistApi.deletePlaylist(playlistId);
              
//               if (result.success) {
//                 setPlaylists(prev => prev.filter(playlist => playlist.id !== playlistId));
//                 Alert.alert('Success', 'Playlist deleted successfully');
//               } else {
//                 Alert.alert('Error', result.message || 'Failed to delete playlist');
//               }
//             } catch (error) {
//               console.error('Delete error:', error);
//               Alert.alert('Error', 'Failed to delete playlist');
//             }
//           }
//         }
//       ]
//     );
//   };

//   const removeItemFromPlaylist = async (playlistId: string, itemId: string) => {
//     Alert.alert(
//       'Remove Item',
//       'Are you sure you want to remove this item from the playlist?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Remove',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               const result = await playlistApi.removeItemFromPlaylist(playlistId, itemId);
              
//               if (result.success) {
//                 Alert.alert('Success', 'Item removed from playlist');
//                 // Refresh the playlist view
//                 if (selectedPlaylist) {
//                   const updatedPlaylist = { ...selectedPlaylist };
//                   updatedPlaylist.items = updatedPlaylist.items.filter(item => item.id !== itemId);
//                   updatedPlaylist.items_count = updatedPlaylist.items.length;
//                   setSelectedPlaylist(updatedPlaylist);
//                 }
//                 loadPlaylists(); // Refresh main list
//               } else {
//                 Alert.alert('Error', result.message || 'Failed to remove item');
//               }
//             } catch (error) {
//               console.error('Remove item error:', error);
//               Alert.alert('Error', 'Failed to remove item');
//             }
//           }
//         }
//       ]
//     );
//   };

//   const viewPlaylist = (playlist: Playlist) => {
//     setSelectedPlaylist(playlist);
//     setViewModalVisible(true);
//   };

//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric'
//     });
//   };

//   const formatFileSize = (bytes: number) => {
//     if (bytes === 0) return '0 Bytes';
//     const k = 1024;
//     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(k));
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
//   };

//   const PlaylistCard = ({ item }: { item: Playlist }) => (
//     <View style={styles.playlistCard}>
//       <TouchableOpacity 
//         style={styles.playlistContent}
//         onPress={() => viewPlaylist(item)}
//       >
//         <View style={styles.playlistIcon}>
//           <MaterialCommunityIcons 
//             name="playlist-music" 
//             size={32} 
//             color="#007AFF" 
//           />
//           <View style={styles.itemCount}>
//             <Text style={styles.itemCountText}>{item.items_count}</Text>
//           </View>
//         </View>
        
//         <View style={styles.playlistInfo}>
//           <Text style={styles.playlistName}>{item.name}</Text>
//           <Text style={styles.playlistDescription} numberOfLines={2}>
//             {item.description || 'No description'}
//           </Text>
//           <Text style={styles.playlistMeta}>
//             Created {formatDate(item.created_at)}
//           </Text>
//         </View>
//       </TouchableOpacity>
      
//       <TouchableOpacity 
//         style={styles.deleteButton}
//         onPress={() => deletePlaylist(item.id)}
//       >
//         <MaterialCommunityIcons name="delete-outline" size={20} color="#FF3B30" />
//       </TouchableOpacity>
//     </View>
//   );

//   const PlaylistItemCard = ({ item, playlistId }: { item: PlaylistItem, playlistId: string }) => (
//     <View style={styles.itemCard}>
//       {item.media_details.media_type === 1 ? (
//         <Image 
//           source={{ uri: item.media_details.file }} 
//           style={styles.itemImage} 
//         />
//       ) : (
//         <View style={styles.videoThumbnail}>
//           <MaterialCommunityIcons name="play-circle" size={32} color="#FFFFFF" />
//         </View>
//       )}
      
//       <View style={styles.itemInfo}>
//         <Text style={styles.itemName} numberOfLines={1}>
//           {item.media_details.original_name}
//         </Text>
//         <Text style={styles.itemDetails}>
//           {item.media_details.media_type_name} • {formatFileSize(item.media_details.size)}
//         </Text>
//         <Text style={styles.itemDate}>
//           Added {formatDate(item.added_at)}
//         </Text>
//       </View>
      
//       <TouchableOpacity 
//         style={styles.removeButton}
//         onPress={() => removeItemFromPlaylist(playlistId, item.id)}
//       >
//         <MaterialCommunityIcons name="close" size={20} color="#FF3B30" />
//       </TouchableOpacity>
//     </View>
//   );

//   const EmptyState = () => (
//     <View style={styles.emptyState}>
//       <MaterialCommunityIcons name="playlist-plus" size={80} color="#CCCCCC" />
//       <Text style={styles.emptyStateTitle}>No Playlists Yet</Text>
//       <Text style={styles.emptyStateText}>
//         Create your first playlist to organize your media
//       </Text>
//       <TouchableOpacity 
//         style={styles.createFirstButton}
//         onPress={() => setCreateModalVisible(true)}
//       >
//         <Text style={styles.createFirstButtonText}>Create Playlist</Text>
//       </TouchableOpacity>
//     </View>
//   );

//   const LoadingState = () => (
//     <View style={styles.loadingState}>
//       <ActivityIndicator size="large" color="#007AFF" />
//       <Text style={styles.loadingText}>Loading playlists...</Text>
//     </View>
//   );

//   return (
//     <ProtectedRoute>
//       <SafeAreaView style={styles.container}>
//         {/* Header */}
//         <View style={styles.header}>
//           <TouchableOpacity onPress={handleBack} style={styles.backButton}>
//             <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
//           </TouchableOpacity>
//           <Text style={styles.headerTitle}>Playlists</Text>
//           <TouchableOpacity 
//             style={styles.createButton}
//             onPress={() => setCreateModalVisible(true)}
//           >
//             <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
//           </TouchableOpacity>
//         </View>

//         {/* User Info */}
//         <View style={styles.userInfo}>
//           <Text style={styles.userInfoText}>
//             Welcome, {userData?.name} (@{userData?.username})
//           </Text>
//         </View>

//         {/* Stats Bar */}
//         {playlists.length > 0 && (
//           <View style={styles.statsBar}>
//             <Text style={styles.statsText}>
//               {playlists.length} {playlists.length === 1 ? 'Playlist' : 'Playlists'}
//             </Text>
//             <Text style={styles.statsText}>
//               Total Items: {playlists.reduce((acc, playlist) => acc + playlist.items_count, 0)}
//             </Text>
//           </View>
//         )}

//         {/* Playlists Grid */}
//         {loading ? (
//           <LoadingState />
//         ) : (
//           <FlatList
//             data={playlists}
//             renderItem={({ item }) => <PlaylistCard item={item} />}
//             keyExtractor={item => item.id}
//             contentContainerStyle={styles.listContent}
//             ListEmptyComponent={EmptyState}
//             showsVerticalScrollIndicator={false}
//             refreshing={refreshing}
//             onRefresh={handleRefresh}
//           />
//         )}

//         {/* Create Playlist Modal */}
//         <Modal
//           visible={createModalVisible}
//           animationType="slide"
//           transparent={true}
//           onRequestClose={() => setCreateModalVisible(false)}
//         >
//           <View style={styles.modalOverlay}>
//             <View style={styles.modalContent}>
//               <View style={styles.modalHeader}>
//                 <Text style={styles.modalTitle}>Create Playlist</Text>
//                 <TouchableOpacity onPress={() => setCreateModalVisible(false)}>
//                   <MaterialCommunityIcons name="close" size={24} color="#001A33" />
//                 </TouchableOpacity>
//               </View>

//               <TextInput
//                 style={styles.textInput}
//                 placeholder="Playlist Name"
//                 value={playlistName}
//                 onChangeText={setPlaylistName}
//                 placeholderTextColor="#999"
//               />

//               <TextInput
//                 style={[styles.textInput, styles.textArea]}
//                 placeholder="Description (optional)"
//                 value={playlistDescription}
//                 onChangeText={setPlaylistDescription}
//                 placeholderTextColor="#999"
//                 multiline
//                 numberOfLines={3}
//               />

//               <TouchableOpacity 
//                 style={[styles.createBtn, creating && styles.createBtnDisabled]}
//                 onPress={createPlaylist}
//                 disabled={creating}
//               >
//                 {creating ? (
//                   <ActivityIndicator color="#FFFFFF" />
//                 ) : (
//                   <>
//                     <MaterialCommunityIcons name="playlist-plus" size={20} color="#FFFFFF" />
//                     <Text style={styles.createBtnText}>Create Playlist</Text>
//                   </>
//                 )}
//               </TouchableOpacity>
//             </View>
//           </View>
//         </Modal>

//         {/* View Playlist Modal */}
//         <Modal
//           visible={viewModalVisible}
//           animationType="slide"
//           transparent={true}
//           onRequestClose={() => setViewModalVisible(false)}
//         >
//           <View style={styles.viewModalOverlay}>
//             <View style={styles.viewModalContent}>
//               <View style={styles.viewModalHeader}>
//                 <TouchableOpacity onPress={() => setViewModalVisible(false)}>
//                   <MaterialCommunityIcons name="arrow-left" size={24} color="#001A33" />
//                 </TouchableOpacity>
//                 <Text style={styles.viewModalTitle} numberOfLines={1}>
//                   {selectedPlaylist?.name}
//                 </Text>
//                 <View style={styles.headerSpacer} />
//               </View>

//               {selectedPlaylist?.description && (
//                 <Text style={styles.playlistDescriptionFull}>
//                   {selectedPlaylist.description}
//                 </Text>
//               )}

//               <Text style={styles.itemsCount}>
//                 {selectedPlaylist?.items_count || 0} items
//               </Text>

//               {selectedPlaylist && selectedPlaylist.items.length > 0 ? (
//                 <FlatList
//                   data={selectedPlaylist.items}
//                   renderItem={({ item }) => (
//                     <PlaylistItemCard 
//                       item={item} 
//                       playlistId={selectedPlaylist.id} 
//                     />
//                   )}
//                   keyExtractor={item => item.id}
//                   showsVerticalScrollIndicator={false}
//                   style={styles.itemsList}
//                 />
//               ) : (
//                 <View style={styles.emptyPlaylist}>
//                   <MaterialCommunityIcons name="music-off" size={60} color="#CCCCCC" />
//                   <Text style={styles.emptyPlaylistText}>No items in this playlist</Text>
//                   <Text style={styles.emptyPlaylistSubText}>
//                     Add media files to this playlist to get started
//                   </Text>
//                 </View>
//               )}
//             </View>
//           </View>
//         </Modal>
//       </SafeAreaView>
//     </ProtectedRoute>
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
//     paddingVertical: 15,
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
//   createButton: {
//     padding: 8,
//   },
//   userInfo: {
//     paddingHorizontal: 20,
//     paddingVertical: 8,
//     backgroundColor: 'rgba(52, 199, 89, 0.1)',
//     marginHorizontal: 20,
//     borderRadius: 8,
//     marginBottom: 10,
//   },
//   userInfoText: {
//     color: '#34C759',
//     fontSize: 12,
//     textAlign: 'center',
//     fontWeight: '500',
//   },
//   statsBar: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingHorizontal: 20,
//     paddingVertical: 12,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     marginHorizontal: 20,
//     borderRadius: 12,
//     marginBottom: 10,
//   },
//   statsText: {
//     color: '#FFDFAF',
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   listContent: {
//     padding: 10,
//     flexGrow: 1,
//   },
//   playlistCard: {
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     borderRadius: 16,
//     margin: 8,
//     padding: 16,
//     position: 'relative',
//   },
//   playlistContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   playlistIcon: {
//     position: 'relative',
//     marginRight: 16,
//   },
//   itemCount: {
//     position: 'absolute',
//     top: -5,
//     right: -5,
//     backgroundColor: '#007AFF',
//     borderRadius: 10,
//     width: 20,
//     height: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   itemCountText: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     fontWeight: 'bold',
//   },
//   playlistInfo: {
//     flex: 1,
//   },
//   playlistName: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 4,
//   },
//   playlistDescription: {
//     color: '#CCCCCC',
//     fontSize: 14,
//     marginBottom: 4,
//   },
//   playlistMeta: {
//     color: '#888',
//     fontSize: 12,
//   },
//   deleteButton: {
//     position: 'absolute',
//     top: 12,
//     right: 12,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     borderRadius: 12,
//     padding: 6,
//   },
//   emptyState: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 40,
//     marginTop: 100,
//   },
//   emptyStateTitle: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginTop: 16,
//     marginBottom: 8,
//   },
//   emptyStateText: {
//     color: '#CCCCCC',
//     fontSize: 14,
//     textAlign: 'center',
//     marginBottom: 20,
//   },
//   createFirstButton: {
//     backgroundColor: '#007AFF',
//     paddingHorizontal: 24,
//     paddingVertical: 12,
//     borderRadius: 12,
//   },
//   createFirstButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   loadingState: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   loadingText: {
//     color: '#FFFFFF',
//     marginTop: 12,
//     fontSize: 16,
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalContent: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 20,
//     padding: 24,
//     width: '90%',
//     maxWidth: 400,
//   },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#001A33',
//   },
//   textInput: {
//     borderWidth: 1,
//     borderColor: '#DDDDDD',
//     borderRadius: 12,
//     padding: 16,
//     fontSize: 16,
//     marginBottom: 16,
//     backgroundColor: '#F8F9FA',
//   },
//   textArea: {
//     height: 80,
//     textAlignVertical: 'top',
//   },
//   createBtn: {
//     backgroundColor: '#007AFF',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 16,
//     borderRadius: 12,
//   },
//   createBtnDisabled: {
//     backgroundColor: '#CCCCCC',
//   },
//   createBtnText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//     marginLeft: 8,
//   },
//   viewModalOverlay: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//   },
//   viewModalContent: {
//     flex: 1,
//     padding: 20,
//   },
//   viewModalHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 16,
//   },
//   viewModalTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#001A33',
//     flex: 1,
//     textAlign: 'center',
//     marginHorizontal: 16,
//   },
//   headerSpacer: {
//     width: 40,
//   },
//   playlistDescriptionFull: {
//     color: '#666',
//     fontSize: 16,
//     marginBottom: 12,
//     textAlign: 'center',
//   },
//   itemsCount: {
//     color: '#007AFF',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 16,
//     textAlign: 'center',
//   },
//   itemsList: {
//     flex: 1,
//   },
//   itemCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#F8F9FA',
//     borderRadius: 12,
//     padding: 12,
//     marginBottom: 8,
//     position: 'relative',
//   },
//   itemImage: {
//     width: 50,
//     height: 50,
//     borderRadius: 8,
//     marginRight: 12,
//   },
//   videoThumbnail: {
//     width: 50,
//     height: 50,
//     borderRadius: 8,
//     backgroundColor: '#2a2a2a',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//   },
//   itemInfo: {
//     flex: 1,
//   },
//   itemName: {
//     color: '#001A33',
//     fontSize: 16,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   itemDetails: {
//     color: '#666',
//     fontSize: 12,
//     marginBottom: 2,
//   },
//   itemDate: {
//     color: '#999',
//     fontSize: 11,
//   },
//   removeButton: {
//     position: 'absolute',
//     top: 8,
//     right: 8,
//     backgroundColor: 'rgba(255,59,48,0.1)',
//     borderRadius: 12,
//     padding: 6,
//   },
//   emptyPlaylist: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 40,
//   },
//   emptyPlaylistText: {
//     color: '#001A33',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginTop: 16,
//     marginBottom: 8,
//     textAlign: 'center',
//   },
//   emptyPlaylistSubText: {
//     color: '#666',
//     fontSize: 14,
//     textAlign: 'center',
//   },
// });


// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { useEffect, useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   Dimensions,
//   FlatList,
//   Image,
//   Modal,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import ProtectedRoute from '../components/ProtectedRoute';
// import { useAuth } from '../context/AuthContext';
// import { mediaApi, MediaItem, Playlist, playlistApi, PlaylistItem } from '../services/api';

// const { width } = Dimensions.get('window');

// export default function PlaylistScreen() {
//   const { userData } = useAuth();
//   const [playlists, setPlaylists] = useState<Playlist[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [createModalVisible, setCreateModalVisible] = useState(false);
//   const [viewModalVisible, setViewModalVisible] = useState(false);
//   const [mediaModalVisible, setMediaModalVisible] = useState(false);
//   const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
//   const [playlistName, setPlaylistName] = useState('');
//   const [playlistDescription, setPlaylistDescription] = useState('');
//   const [creating, setCreating] = useState(false);
//   const [userMedia, setUserMedia] = useState<MediaItem[]>([]);
//   const [selectedMedia, setSelectedMedia] = useState<string[]>([]);
//   const [mediaLoading, setMediaLoading] = useState(false);
//   const [currentStep, setCurrentStep] = useState(1); // 1: Details, 2: Media Selection

//   // Load playlists on component mount
//   useEffect(() => {
//     loadPlaylists();
//   }, []);

//   const loadPlaylists = async () => {
//     try {
//       setLoading(true);
//       const result = await playlistApi.getPlaylists();
      
//       if (result.success && result.data) {
//         // Filter playlists to show only current user's playlists
//         const userPlaylists = result.data.filter(
//           (playlist: Playlist) => playlist.account_username === userData?.username
//         );
//         setPlaylists(userPlaylists);
//       } else {
//         Alert.alert('Error', result.message || 'Failed to load playlists');
//       }
//     } catch (error) {
//       console.error('Load playlists error:', error);
//       Alert.alert('Error', 'Failed to load playlists');
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   const loadUserMedia = async () => {
//     if (!userData?.id) return;
    
//     try {
//       setMediaLoading(true);
//       const result = await mediaApi.getUserMedia(userData.id);
      
//       if (result.success && result.data) {
//         setUserMedia(result.data);
//       } else {
//         Alert.alert('Error', result.message || 'Failed to load media');
//       }
//     } catch (error) {
//       console.error('Load media error:', error);
//       Alert.alert('Error', 'Failed to load media');
//     } finally {
//       setMediaLoading(false);
//     }
//   };

//   const handleRefresh = () => {
//     setRefreshing(true);
//     loadPlaylists();
//   };

//   const handleBack = () => {
//     router.back();
//   };

//   const startCreatePlaylist = () => {
//     setCurrentStep(1);
//     setPlaylistName('');
//     setPlaylistDescription('');
//     setSelectedMedia([]);
//     setCreateModalVisible(true);
//   };

//   const nextToMediaSelection = () => {
//     if (!playlistName.trim()) {
//       Alert.alert('Error', 'Please enter a playlist name');
//       return;
//     }
//     loadUserMedia();
//     setCurrentStep(2);
//   };

//   const backToDetails = () => {
//     setCurrentStep(1);
//   };

//   const toggleMediaSelection = (mediaId: string) => {
//     setSelectedMedia(prev => {
//       if (prev.includes(mediaId)) {
//         return prev.filter(id => id !== mediaId);
//       } else {
//         return [...prev, mediaId];
//       }
//     });
//   };

//   const createPlaylistWithMedia = async () => {
//     if (selectedMedia.length === 0) {
//       Alert.alert('Error', 'Please select at least one media item for your playlist');
//       return;
//     }

//     try {
//       setCreating(true);
      
//       // Step 1: Create the playlist
//       const createResult = await playlistApi.createPlaylist(playlistName, playlistDescription);
//       console.log()
      
//       if (createResult.success) {
//         const playlistId = createResult.data.id;
        
//         // Step 2: Add selected media items to the playlist
//         let successCount = 0;
//         let errorCount = 0;
        
//         for (const mediaId of selectedMedia) {
//           const addResult = await playlistApi.addItemToPlaylist(playlistId, mediaId);
//           if (addResult.success) {
//             successCount++;
//           } else {
//             errorCount++;
//           }
//         }
        
//         if (successCount > 0) {
//           Alert.alert(
//             'Success', 
//             `Playlist created successfully with ${successCount} item${successCount > 1 ? 's' : ''}!${
//               errorCount > 0 ? ` (${errorCount} items failed to add)` : ''
//             }`
//           );
//           setCreateModalVisible(false);
//           setPlaylistName('');
//           setPlaylistDescription('');
//           setSelectedMedia([]);
//           setCurrentStep(1);
//           loadPlaylists(); // Refresh the list
//         } else {
//           Alert.alert('Error', 'Playlist created but no items could be added');
//         }
//       } else {
//         Alert.alert('Error', createResult.message || 'Failed to create playlist');
//       }
//     } catch (error) {
//       console.error('Create playlist error:', error);
//       Alert.alert('Error', 'Failed to create playlist');
//     } finally {
//       setCreating(false);
//     }
//   };

//   const deletePlaylist = async (playlistId: string) => {
//     Alert.alert(
//       'Delete Playlist',
//       'Are you sure you want to delete this playlist?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               const result = await playlistApi.deletePlaylist(playlistId);
              
//               if (result.success) {
//                 setPlaylists(prev => prev.filter(playlist => playlist.id !== playlistId));
//                 Alert.alert('Success', 'Playlist deleted successfully');
//               } else {
//                 Alert.alert('Error', result.message || 'Failed to delete playlist');
//               }
//             } catch (error) {
//               console.error('Delete error:', error);
//               Alert.alert('Error', 'Failed to delete playlist');
//             }
//           }
//         }
//       ]
//     );
//   };

//   const removeItemFromPlaylist = async (playlistId: string, itemId: string) => {
//     Alert.alert(
//       'Remove Item',
//       'Are you sure you want to remove this item from the playlist?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Remove',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               const result = await playlistApi.removeItemFromPlaylist(playlistId, itemId);
              
//               if (result.success) {
//                 Alert.alert('Success', 'Item removed from playlist');
//                 // Refresh the playlist view
//                 if (selectedPlaylist) {
//                   const updatedPlaylist = { ...selectedPlaylist };
//                   updatedPlaylist.items = updatedPlaylist.items.filter(item => item.id !== itemId);
//                   updatedPlaylist.items_count = updatedPlaylist.items.length;
//                   setSelectedPlaylist(updatedPlaylist);
//                 }
//                 loadPlaylists(); // Refresh main list
//               } else {
//                 Alert.alert('Error', result.message || 'Failed to remove item');
//               }
//             } catch (error) {
//               console.error('Remove item error:', error);
//               Alert.alert('Error', 'Failed to remove item');
//             }
//           }
//         }
//       ]
//     );
//   };

//   const viewPlaylist = (playlist: Playlist) => {
//     setSelectedPlaylist(playlist);
//     setViewModalVisible(true);
//   };

//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric'
//     });
//   };

//   const formatFileSize = (bytes: number) => {
//     if (bytes === 0) return '0 Bytes';
//     const k = 1024;
//     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(k));
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
//   };

//   const MediaSelectionItem = ({ item }: { item: MediaItem }) => {
//     const isSelected = selectedMedia.includes(item.id);
    
//     return (
//       <TouchableOpacity 
//         style={[styles.mediaItem, isSelected && styles.mediaItemSelected]}
//         onPress={() => toggleMediaSelection(item.id)}
//       >
//         {item.media_type === 1 ? (
//           <Image 
//             source={{ uri: item.file }} 
//             style={styles.mediaThumbnail} 
//           />
//         ) : (
//           <View style={styles.videoThumbnail}>
//             <MaterialCommunityIcons name="play" size={24} color="#FFFFFF" />
//             <View style={styles.videoBadge}>
//               <Text style={styles.videoBadgeText}>VIDEO</Text>
//             </View>
//           </View>
//         )}
        
//         <View style={styles.mediaInfo}>
//           <Text style={styles.mediaName} numberOfLines={1}>
//             {item.original_name}
//           </Text>
//           <Text style={styles.mediaDetails}>
//             {item.media_type_name} • {formatFileSize(item.size)}
//           </Text>
//           <Text style={styles.mediaDate}>
//             {formatDate(item.uploaded_at)}
//           </Text>
//         </View>
        
//         {isSelected && (
//           <View style={styles.selectedCheck}>
//             <MaterialCommunityIcons name="check-circle" size={24} color="#007AFF" />
//           </View>
//         )}
//       </TouchableOpacity>
//     );
//   };

//   const PlaylistCard = ({ item }: { item: Playlist }) => (
//     <View style={styles.playlistCard}>
//       <TouchableOpacity 
//         style={styles.playlistContent}
//         onPress={() => viewPlaylist(item)}
//       >
//         <View style={styles.playlistIcon}>
//           <MaterialCommunityIcons 
//             name="playlist-music" 
//             size={32} 
//             color="#007AFF" 
//           />
//           <View style={styles.itemCount}>
//             <Text style={styles.itemCountText}>{item.items_count}</Text>
//           </View>
//         </View>
        
//         <View style={styles.playlistInfo}>
//           <Text style={styles.playlistName}>{item.name}</Text>
//           <Text style={styles.playlistDescription} numberOfLines={2}>
//             {item.description || 'No description'}
//           </Text>
//           <Text style={styles.playlistMeta}>
//             Created {formatDate(item.created_at)}
//           </Text>
//         </View>
//       </TouchableOpacity>
      
//       <TouchableOpacity 
//         style={styles.deleteButton}
//         onPress={() => deletePlaylist(item.id)}
//       >
//         <MaterialCommunityIcons name="delete-outline" size={20} color="#FF3B30" />
//       </TouchableOpacity>
//     </View>
//   );

//   const PlaylistItemCard = ({ item, playlistId }: { item: PlaylistItem, playlistId: string }) => (
//     <View style={styles.itemCard}>
//       {item.media_details.media_type === 1 ? (
//         <Image 
//           source={{ uri: item.media_details.file }} 
//           style={styles.itemImage} 
//         />
//       ) : (
//         <View style={styles.videoThumbnail}>
//           <MaterialCommunityIcons name="play-circle" size={32} color="#FFFFFF" />
//         </View>
//       )}
      
//       <View style={styles.itemInfo}>
//         <Text style={styles.itemName} numberOfLines={1}>
//           {item.media_details.original_name}
//         </Text>
//         <Text style={styles.itemDetails}>
//           {item.media_details.media_type_name} • {formatFileSize(item.media_details.size)}
//         </Text>
//         <Text style={styles.itemDate}>
//           Added {formatDate(item.added_at)}
//         </Text>
//       </View>
      
//       <TouchableOpacity 
//         style={styles.removeButton}
//         onPress={() => removeItemFromPlaylist(playlistId, item.id)}
//       >
//         <MaterialCommunityIcons name="close" size={20} color="#FF3B30" />
//       </TouchableOpacity>
//     </View>
//   );

//   const EmptyState = () => (
//     <View style={styles.emptyState}>
//       <MaterialCommunityIcons name="playlist-plus" size={80} color="#CCCCCC" />
//       <Text style={styles.emptyStateTitle}>No Playlists Yet</Text>
//       <Text style={styles.emptyStateText}>
//         Create your first playlist to organize your media
//       </Text>
//       <TouchableOpacity 
//         style={styles.createFirstButton}
//         onPress={startCreatePlaylist}
//       >
//         <Text style={styles.createFirstButtonText}>Create Playlist</Text>
//       </TouchableOpacity>
//     </View>
//   );

//   const LoadingState = () => (
//     <View style={styles.loadingState}>
//       <ActivityIndicator size="large" color="#007AFF" />
//       <Text style={styles.loadingText}>Loading playlists...</Text>
//     </View>
//   );

//   const renderCreateModalContent = () => {
//     if (currentStep === 1) {
//       return (
//         <>
//           <View style={styles.modalHeader}>
//             <Text style={styles.modalTitle}>Create Playlist</Text>
//             <TouchableOpacity onPress={() => setCreateModalVisible(false)}>
//               <MaterialCommunityIcons name="close" size={24} color="#001A33" />
//             </TouchableOpacity>
//           </View>

//           <TextInput
//             style={styles.textInput}
//             placeholder="Playlist Name"
//             value={playlistName}
//             onChangeText={setPlaylistName}
//             placeholderTextColor="#999"
//           />

//           <TextInput
//             style={[styles.textInput, styles.textArea]}
//             placeholder="Description (optional)"
//             value={playlistDescription}
//             onChangeText={setPlaylistDescription}
//             placeholderTextColor="#999"
//             multiline
//             numberOfLines={3}
//           />

//           <TouchableOpacity 
//             style={styles.nextBtn}
//             onPress={nextToMediaSelection}
//           >
//             <Text style={styles.nextBtnText}>Next: Select Media</Text>
//             <MaterialCommunityIcons name="arrow-right" size={20} color="#FFFFFF" />
//           </TouchableOpacity>
//         </>
//       );
//     } else {
//       return (
//         <>
//           <View style={styles.modalHeader}>
//             <TouchableOpacity onPress={backToDetails}>
//               <MaterialCommunityIcons name="arrow-left" size={24} color="#001A33" />
//             </TouchableOpacity>
//             <Text style={styles.modalTitle}>Select Media</Text>
//             <TouchableOpacity onPress={() => setCreateModalVisible(false)}>
//               <MaterialCommunityIcons name="close" size={24} color="#001A33" />
//             </TouchableOpacity>
//           </View>

//           <Text style={styles.selectionInfo}>
//             Selected: {selectedMedia.length} item{selectedMedia.length !== 1 ? 's' : ''}
//           </Text>

//           {mediaLoading ? (
//             <View style={styles.mediaLoading}>
//               <ActivityIndicator size="large" color="#007AFF" />
//               <Text style={styles.mediaLoadingText}>Loading your media...</Text>
//             </View>
//           ) : userMedia.length > 0 ? (
//             <FlatList
//               data={userMedia}
//               renderItem={({ item }) => <MediaSelectionItem item={item} />}
//               keyExtractor={item => item.id}
//               style={styles.mediaList}
//               showsVerticalScrollIndicator={false}
//               numColumns={2}
//             />
//           ) : (
//             <View style={styles.noMedia}>
//               <MaterialCommunityIcons name="image-off" size={60} color="#CCCCCC" />
//               <Text style={styles.noMediaText}>No media found</Text>
//               <Text style={styles.noMediaSubText}>
//                 Upload some photos or videos first to add to playlists
//               </Text>
//             </View>
//           )}

//           <TouchableOpacity 
//             style={[styles.createBtn, creating && styles.createBtnDisabled]}
//             onPress={createPlaylistWithMedia}
//             disabled={creating || selectedMedia.length === 0}
//           >
//             {creating ? (
//               <ActivityIndicator color="#FFFFFF" />
//             ) : (
//               <>
//                 <MaterialCommunityIcons name="playlist-plus" size={20} color="#FFFFFF" />
//                 <Text style={styles.createBtnText}>
//                   Create Playlist ({selectedMedia.length})
//                 </Text>
//               </>
//             )}
//           </TouchableOpacity>
//         </>
//       );
//     }
//   };

//   return (
//     <ProtectedRoute>
//       <SafeAreaView style={styles.container}>
//         {/* Header */}
//         <View style={styles.header}>
//           <TouchableOpacity onPress={handleBack} style={styles.backButton}>
//             <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
//           </TouchableOpacity>
//           <Text style={styles.headerTitle}>Playlists</Text>
//           <TouchableOpacity 
//             style={styles.createButton}
//             onPress={startCreatePlaylist}
//           >
//             <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
//           </TouchableOpacity>
//         </View>

//         {/* User Info */}
//         <View style={styles.userInfo}>
//           <Text style={styles.userInfoText}>
//             Welcome, {userData?.name} (@{userData?.username})
//           </Text>
//         </View>

//         {/* Stats Bar */}
//         {playlists.length > 0 && (
//           <View style={styles.statsBar}>
//             <Text style={styles.statsText}>
//               {playlists.length} {playlists.length === 1 ? 'Playlist' : 'Playlists'}
//             </Text>
//             <Text style={styles.statsText}>
//               Total Items: {playlists.reduce((acc, playlist) => acc + playlist.items_count, 0)}
//             </Text>
//           </View>
//         )}

//         {/* Playlists Grid */}
//         {loading ? (
//           <LoadingState />
//         ) : (
//           <FlatList
//             data={playlists}
//             renderItem={({ item }) => <PlaylistCard item={item} />}
//             keyExtractor={item => item.id}
//             contentContainerStyle={styles.listContent}
//             ListEmptyComponent={EmptyState}
//             showsVerticalScrollIndicator={false}
//             refreshing={refreshing}
//             onRefresh={handleRefresh}
//           />
//         )}

//         {/* Create Playlist Modal */}
//         <Modal
//           visible={createModalVisible}
//           animationType="slide"
//           transparent={true}
//           onRequestClose={() => setCreateModalVisible(false)}
//         >
//           <View style={styles.modalOverlay}>
//             <View style={[styles.modalContent, currentStep === 2 && styles.mediaModalContent]}>
//               {renderCreateModalContent()}
//             </View>
//           </View>
//         </Modal>

//         {/* View Playlist Modal */}
//         <Modal
//           visible={viewModalVisible}
//           animationType="slide"
//           transparent={true}
//           onRequestClose={() => setViewModalVisible(false)}
//         >
//           <View style={styles.viewModalOverlay}>
//             <View style={styles.viewModalContent}>
//               <View style={styles.viewModalHeader}>
//                 <TouchableOpacity onPress={() => setViewModalVisible(false)}>
//                   <MaterialCommunityIcons name="arrow-left" size={24} color="#001A33" />
//                 </TouchableOpacity>
//                 <Text style={styles.viewModalTitle} numberOfLines={1}>
//                   {selectedPlaylist?.name}
//                 </Text>
//                 <View style={styles.headerSpacer} />
//               </View>

//               {selectedPlaylist?.description && (
//                 <Text style={styles.playlistDescriptionFull}>
//                   {selectedPlaylist.description}
//                 </Text>
//               )}

//               <Text style={styles.itemsCount}>
//                 {selectedPlaylist?.items_count || 0} items
//               </Text>

//               {selectedPlaylist && selectedPlaylist.items.length > 0 ? (
//                 <FlatList
//                   data={selectedPlaylist.items}
//                   renderItem={({ item }) => (
//                     <PlaylistItemCard 
//                       item={item} 
//                       playlistId={selectedPlaylist.id} 
//                     />
//                   )}
//                   keyExtractor={item => item.id}
//                   showsVerticalScrollIndicator={false}
//                   style={styles.itemsList}
//                 />
//               ) : (
//                 <View style={styles.emptyPlaylist}>
//                   <MaterialCommunityIcons name="music-off" size={60} color="#CCCCCC" />
//                   <Text style={styles.emptyPlaylistText}>No items in this playlist</Text>
//                   <Text style={styles.emptyPlaylistSubText}>
//                     Add media files to this playlist to get started
//                   </Text>
//                 </View>
//               )}
//             </View>
//           </View>
//         </Modal>
//       </SafeAreaView>
//     </ProtectedRoute>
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
//     paddingVertical: 15,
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
//   createButton: {
//     padding: 8,
//   },
//   userInfo: {
//     paddingHorizontal: 20,
//     paddingVertical: 8,
//     backgroundColor: 'rgba(52, 199, 89, 0.1)',
//     marginHorizontal: 20,
//     borderRadius: 8,
//     marginBottom: 10,
//   },
//   userInfoText: {
//     color: '#34C759',
//     fontSize: 12,
//     textAlign: 'center',
//     fontWeight: '500',
//   },
//   statsBar: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingHorizontal: 20,
//     paddingVertical: 12,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     marginHorizontal: 20,
//     borderRadius: 12,
//     marginBottom: 10,
//   },
//   statsText: {
//     color: '#FFDFAF',
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   listContent: {
//     padding: 10,
//     flexGrow: 1,
//   },
//   playlistCard: {
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     borderRadius: 16,
//     margin: 8,
//     padding: 16,
//     position: 'relative',
//   },
//   playlistContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   playlistIcon: {
//     position: 'relative',
//     marginRight: 16,
//   },
//   itemCount: {
//     position: 'absolute',
//     top: -5,
//     right: -5,
//     backgroundColor: '#007AFF',
//     borderRadius: 10,
//     width: 20,
//     height: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   itemCountText: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     fontWeight: 'bold',
//   },
//   playlistInfo: {
//     flex: 1,
//   },
//   playlistName: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 4,
//   },
//   playlistDescription: {
//     color: '#CCCCCC',
//     fontSize: 14,
//     marginBottom: 4,
//   },
//   playlistMeta: {
//     color: '#888',
//     fontSize: 12,
//   },
//   deleteButton: {
//     position: 'absolute',
//     top: 12,
//     right: 12,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     borderRadius: 12,
//     padding: 6,
//   },
//   emptyState: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 40,
//     marginTop: 100,
//   },
//   emptyStateTitle: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginTop: 16,
//     marginBottom: 8,
//   },
//   emptyStateText: {
//     color: '#CCCCCC',
//     fontSize: 14,
//     textAlign: 'center',
//     marginBottom: 20,
//   },
//   createFirstButton: {
//     backgroundColor: '#007AFF',
//     paddingHorizontal: 24,
//     paddingVertical: 12,
//     borderRadius: 12,
//   },
//   createFirstButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   loadingState: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   loadingText: {
//     color: '#FFFFFF',
//     marginTop: 12,
//     fontSize: 16,
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalContent: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 20,
//     padding: 24,
//     width: '90%',
//     maxWidth: 400,
//     maxHeight: '80%',
//   },
//   mediaModalContent: {
//     width: '95%',
//     maxWidth: 500,
//     height: '90%',
//   },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#001A33',
//   },
//   textInput: {
//     borderWidth: 1,
//     borderColor: '#DDDDDD',
//     borderRadius: 12,
//     padding: 16,
//     fontSize: 16,
//     marginBottom: 16,
//     backgroundColor: '#F8F9FA',
//   },
//   textArea: {
//     height: 80,
//     textAlignVertical: 'top',
//   },
//   nextBtn: {
//     backgroundColor: '#007AFF',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 16,
//     borderRadius: 12,
//   },
//   nextBtnText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//     marginRight: 8,
//   },
//   selectionInfo: {
//     color: '#007AFF',
//     fontSize: 16,
//     fontWeight: '600',
//     marginBottom: 16,
//     textAlign: 'center',
//   },
//   mediaList: {
//     flex: 1,
//     marginBottom: 16,
//   },
//   mediaItem: {
//     width: (width - 120) / 2,
//     margin: 8,
//     backgroundColor: '#F8F9FA',
//     borderRadius: 12,
//     padding: 12,
//     position: 'relative',
//   },
//   mediaItemSelected: {
//     backgroundColor: '#E3F2FD',
//     borderColor: '#007AFF',
//     borderWidth: 2,
//   },
//   mediaThumbnail: {
//     width: '100%',
//     height: 100,
//     borderRadius: 8,
//     marginBottom: 8,
//   },
//   videoThumbnail: {
//     width: '100%',
//     height: 100,
//     borderRadius: 8,
//     backgroundColor: '#2a2a2a',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 8,
//     position: 'relative',
//   },
//   videoBadge: {
//     position: 'absolute',
//     top: 8,
//     right: 8,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     paddingHorizontal: 6,
//     paddingVertical: 2,
//     borderRadius: 4,
//   },
//   videoBadgeText: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     fontWeight: 'bold',
//   },
//   mediaInfo: {
//     flex: 1,
//   },
//   mediaName: {
//     color: '#001A33',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   mediaDetails: {
//     color: '#666',
//     fontSize: 12,
//     marginBottom: 2,
//   },
//   mediaDate: {
//     color: '#999',
//     fontSize: 11,
//   },
//   selectedCheck: {
//     position: 'absolute',
//     top: 8,
//     right: 8,
//   },
//   mediaLoading: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 40,
//   },
//   mediaLoadingText: {
//     color: '#666',
//     fontSize: 16,
//     marginTop: 12,
//   },
//   noMedia: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 40,
//   },
//   noMediaText: {
//     color: '#001A33',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginTop: 16,
//     marginBottom: 8,
//     textAlign: 'center',
//   },
//   noMediaSubText: {
//     color: '#666',
//     fontSize: 14,
//     textAlign: 'center',
//   },
//   createBtn: {
//     backgroundColor: '#007AFF',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 16,
//     borderRadius: 12,
//   },
//   createBtnDisabled: {
//     backgroundColor: '#CCCCCC',
//   },
//   createBtnText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//     marginLeft: 8,
//   },
//   viewModalOverlay: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//   },
//   viewModalContent: {
//     flex: 1,
//     padding: 20,
//   },
//   viewModalHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 16,
//   },
//   viewModalTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#001A33',
//     flex: 1,
//     textAlign: 'center',
//     marginHorizontal: 16,
//   },
//   headerSpacer: {
//     width: 40,
//   },
//   playlistDescriptionFull: {
//     color: '#666',
//     fontSize: 16,
//     marginBottom: 12,
//     textAlign: 'center',
//   },
//   itemsCount: {
//     color: '#007AFF',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 16,
//     textAlign: 'center',
//   },
//   itemsList: {
//     flex: 1,
//   },
//   itemCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#F8F9FA',
//     borderRadius: 12,
//     padding: 12,
//     marginBottom: 8,
//     position: 'relative',
//   },
//   itemImage: {
//     width: 50,
//     height: 50,
//     borderRadius: 8,
//     marginRight: 12,
//   },
//   itemInfo: {
//     flex: 1,
//   },
//   itemName: {
//     color: '#001A33',
//     fontSize: 16,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   itemDetails: {
//     color: '#666',
//     fontSize: 12,
//     marginBottom: 2,
//   },
//   itemDate: {
//     color: '#999',
//     fontSize: 11,
//   },
//   removeButton: {
//     position: 'absolute',
//     top: 8,
//     right: 8,
//     backgroundColor: 'rgba(255,59,48,0.1)',
//     borderRadius: 12,
//     padding: 6,
//   },
//   emptyPlaylist: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 40,
//   },
//   emptyPlaylistText: {
//     color: '#001A33',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginTop: 16,
//     marginBottom: 8,
//     textAlign: 'center',
//   },
//   emptyPlaylistSubText: {
//     color: '#666',
//     fontSize: 14,
//     textAlign: 'center',
//   },
// });



























// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { useEffect, useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   Dimensions,
//   FlatList,
//   Image,
//   Modal,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import ProtectedRoute from '../components/ProtectedRoute';
// import { useAuth } from '../context/AuthContext';
// import { mediaApi, MediaItem, Playlist, playlistApi, PlaylistItem } from '../services/api';

// const { width } = Dimensions.get('window');

// export default function PlaylistScreen() {
//   const { userData, logout } = useAuth();
//   const [playlists, setPlaylists] = useState<Playlist[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
  
//   // Create Playlist Modal States
//   const [createModalVisible, setCreateModalVisible] = useState(false);
//   const [playlistName, setPlaylistName] = useState('');
//   const [playlistDescription, setPlaylistDescription] = useState('');
//   const [creating, setCreating] = useState(false);
  
//   // Add Media Modal States
//   const [addMediaModalVisible, setAddMediaModalVisible] = useState(false);
//   const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
//   const [userMedia, setUserMedia] = useState<MediaItem[]>([]);
//   const [selectedMedia, setSelectedMedia] = useState<string[]>([]);
//   const [mediaLoading, setMediaLoading] = useState(false);
//   const [addingMedia, setAddingMedia] = useState(false);
  
//   // View Playlist Modal States
//   const [viewModalVisible, setViewModalVisible] = useState(false);
//   const [viewingPlaylist, setViewingPlaylist] = useState<Playlist | null>(null);

//   // Load playlists on component mount
//   useEffect(() => {
//     loadPlaylists();
//   }, []);

//   const loadPlaylists = async () => {
//     try {
//       setLoading(true);
//       const result = await playlistApi.getPlaylists();
      
//       if (result.success && result.data) {
//         // Filter playlists to show only current user's playlists
//         const userPlaylists = result.data.filter(
//           (playlist: Playlist) => playlist.account_username === userData?.username
//         );
//         setPlaylists(userPlaylists);
//       } else {
//         if (result.shouldLogout) {
//           Alert.alert('Session Expired', 'Please login again');
//           logout();
//         } else {
//           Alert.alert('Error', result.message || 'Failed to load playlists');
//         }
//       }
//     } catch (error) {
//       console.error('Load playlists error:', error);
//       Alert.alert('Error', 'Failed to load playlists');
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   const loadUserMedia = async () => {
//     if (!userData?.id) return;
    
//     try {
//       setMediaLoading(true);
//       const result = await mediaApi.getUserMedia(userData.id);
      
//       if (result.success && result.data) {
//         setUserMedia(result.data);
//       } else {
//         if (result.shouldLogout) {
//           Alert.alert('Session Expired', 'Please login again');
//           logout();
//         } else {
//           Alert.alert('Error', result.message || 'Failed to load media');
//         }
//       }
//     } catch (error) {
//       console.error('Load media error:', error);
//       Alert.alert('Error', 'Failed to load media');
//     } finally {
//       setMediaLoading(false);
//     }
//   };

//   const handleRefresh = () => {
//     setRefreshing(true);
//     loadPlaylists();
//   };

//   const handleBack = () => {
//     router.back();
//   };

//   // Step 1: Create Playlist
//   const startCreatePlaylist = () => {
//     setPlaylistName('');
//     setPlaylistDescription('');
//     setCreateModalVisible(true);
//   };

//   const createPlaylist = async () => {
//     if (!playlistName.trim()) {
//       Alert.alert('Error', 'Please enter a playlist name');
//       return;
//     }

//     try {
//       setCreating(true);
      
//       const createResult = await playlistApi.createPlaylist(playlistName, playlistDescription);
      
//       if (createResult.success) {
//         Alert.alert('Success', 'Playlist created successfully!');
//         setCreateModalVisible(false);
//         setPlaylistName('');
//         setPlaylistDescription('');
//         loadPlaylists(); // Refresh the list
        
//         // Ask if user wants to add media now
//         Alert.alert(
//           'Add Media',
//           'Do you want to add media to this playlist now?',
//           [
//             { text: 'Later', style: 'cancel' },
//             {
//               text: 'Add Media',
//               onPress: () => {
//                 setSelectedPlaylist(createResult.data);
//                 openAddMediaModal();
//               }
//             }
//           ]
//         );
//       } else {
//         if (createResult.shouldLogout) {
//           Alert.alert('Session Expired', 'Please login again');
//           logout();
//         } else {
//           Alert.alert('Error', createResult.message || 'Failed to create playlist');
//         }
//       }
//     } catch (error) {
//       console.error('Create playlist error:', error);
//       Alert.alert('Error', 'Failed to create playlist');
//     } finally {
//       setCreating(false);
//     }
//   };

//   // Step 2: Add Media to Playlist
//   const openAddMediaModal = async () => {
//     if (!selectedPlaylist) return;
    
//     setSelectedMedia([]);
//     await loadUserMedia();
//     setAddMediaModalVisible(true);
//   };

//   const toggleMediaSelection = (mediaId: string) => {
//     setSelectedMedia(prev => {
//       if (prev.includes(mediaId)) {
//         return prev.filter(id => id !== mediaId);
//       } else {
//         return [...prev, mediaId];
//       }
//     });
//   };

//   const addMediaToPlaylist = async () => {
//     if (!selectedPlaylist || selectedMedia.length === 0) {
//       Alert.alert('Error', 'Please select at least one media item');
//       return;
//     }

//     try {
//       setAddingMedia(true);
      
//       let successCount = 0;
//       let errorCount = 0;
      
//       // Get current items count to determine starting order
//       const playlistResult = await playlistApi.getPlaylistDetails(selectedPlaylist.id);
//       let startOrder = 0;
//       if (playlistResult.success) {
//         startOrder = playlistResult.data.items?.length || 0;
//       }
      
//       // Add selected media items with order
//       for (let i = 0; i < selectedMedia.length; i++) {
//         const mediaId = selectedMedia[i];
//         const addResult = await playlistApi.addItemToPlaylist(
//           selectedPlaylist.id, 
//           parseInt(mediaId), 
//           startOrder + i
//         );
        
//         if (addResult.success) {
//           successCount++;
//         } else {
//           errorCount++;
//           console.error('Failed to add media:', mediaId, addResult.message);
//         }
//       }
      
//       if (successCount > 0) {
//         Alert.alert(
//           'Success', 
//           `Added ${successCount} item${successCount > 1 ? 's' : ''} to playlist!${
//             errorCount > 0 ? ` (${errorCount} items failed)` : ''
//           }`
//         );
//         setAddMediaModalVisible(false);
//         setSelectedMedia([]);
//         loadPlaylists(); // Refresh the list
//       } else {
//         Alert.alert('Error', 'No items could be added to the playlist');
//       }
//     } catch (error) {
//       console.error('Add media error:', error);
//       Alert.alert('Error', 'Failed to add media to playlist');
//     } finally {
//       setAddingMedia(false);
//     }
//   };

//   // Step 3: View Playlist
//   const viewPlaylist = async (playlist: Playlist) => {
//     try {
//       // Load fresh playlist details
//       const result = await playlistApi.getPlaylistDetails(playlist.id);
//       if (result.success) {
//         setViewingPlaylist(result.data);
//         setViewModalVisible(true);
//       } else {
//         Alert.alert('Error', result.message || 'Failed to load playlist details');
//       }
//     } catch (error) {
//       console.error('View playlist error:', error);
//       Alert.alert('Error', 'Failed to load playlist details');
//     }
//   };

//   const deletePlaylist = async (playlistId: string) => {
//     Alert.alert(
//       'Delete Playlist',
//       'Are you sure you want to delete this playlist?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               const result = await playlistApi.deletePlaylist(playlistId);
              
//               if (result.success) {
//                 setPlaylists(prev => prev.filter(playlist => playlist.id !== playlistId));
//                 Alert.alert('Success', 'Playlist deleted successfully');
//               } else {
//                 if (result.shouldLogout) {
//                   Alert.alert('Session Expired', 'Please login again');
//                   logout();
//                 } else {
//                   Alert.alert('Error', result.message || 'Failed to delete playlist');
//                 }
//               }
//             } catch (error) {
//               console.error('Delete error:', error);
//               Alert.alert('Error', 'Failed to delete playlist');
//             }
//           }
//         }
//       ]
//     );
//   };

//   const removeItemFromPlaylist = async (playlistId: string, itemId: string) => {
//     Alert.alert(
//       'Remove Item',
//       'Are you sure you want to remove this item from the playlist?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Remove',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               const result = await playlistApi.removeItemFromPlaylist(playlistId, itemId);
              
//               if (result.success) {
//                 Alert.alert('Success', 'Item removed from playlist');
//                 // Refresh the playlist view
//                 if (viewingPlaylist && viewingPlaylist.id === playlistId) {
//                   const updatedPlaylist = { ...viewingPlaylist };
//                   updatedPlaylist.items = updatedPlaylist.items.filter(item => item.id !== itemId);
//                   updatedPlaylist.items_count = updatedPlaylist.items.length;
//                   setViewingPlaylist(updatedPlaylist);
//                 }
//                 loadPlaylists(); // Refresh main list
//               } else {
//                 if (result.shouldLogout) {
//                   Alert.alert('Session Expired', 'Please login again');
//                   logout();
//                 } else {
//                   Alert.alert('Error', result.message || 'Failed to remove item');
//                 }
//               }
//             } catch (error) {
//               console.error('Remove item error:', error);
//               Alert.alert('Error', 'Failed to remove item');
//             }
//           }
//         }
//       ]
//     );
//   };

//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric'
//     });
//   };

//   const formatFileSize = (bytes: number) => {
//     if (bytes === 0) return '0 Bytes';
//     const k = 1024;
//     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(k));
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
//   };

//   const getMediaTypeName = (mediaType: number) => {
//     switch (mediaType) {
//       case 1: return 'Image';
//       case 2: return 'Video';
//       case 5: return 'Image';
//       case 6: return 'Video';
//       case 7: return 'PDF';
//       default: return 'File';
//     }
//   };

//   const getMediaUrl = (uri: string) => {
//     if (uri.startsWith('http')) return uri;
//     return `https://viewsync.cloud${uri}`;
//   };

//   // Media Selection Item Component
//   const MediaSelectionItem = ({ item }: { item: MediaItem }) => {
//     const isSelected = selectedMedia.includes(item.id);
    
//     return (
//       <TouchableOpacity 
//         style={[styles.mediaItem, isSelected && styles.mediaItemSelected]}
//         onPress={() => toggleMediaSelection(item.id)}
//       >
//         {item.media_type === 1 || item.media_type === 5 ? (
//           <Image 
//             source={{ uri: getMediaUrl(item.file) }} 
//             style={styles.mediaThumbnail} 
//           />
//         ) : item.media_type === 2 || item.media_type === 6 ? (
//           <View style={styles.videoThumbnail}>
//             <MaterialCommunityIcons name="play" size={24} color="#FFFFFF" />
//             <View style={styles.videoBadge}>
//               <Text style={styles.videoBadgeText}>VIDEO</Text>
//             </View>
//           </View>
//         ) : (
//           <View style={styles.pdfThumbnail}>
//             <MaterialCommunityIcons name="file-pdf-box" size={32} color="#FF4C4C" />
//             <View style={styles.pdfBadge}>
//               <Text style={styles.pdfBadgeText}>PDF</Text>
//             </View>
//           </View>
//         )}
        
//         <View style={styles.mediaInfo}>
//           <Text style={styles.mediaName} numberOfLines={2}>
//             {item.original_name}
//           </Text>
//           <Text style={styles.mediaDetails}>
//             {getMediaTypeName(item.media_type)} • {formatFileSize(item.size)}
//           </Text>
//           <Text style={styles.mediaDate}>
//             {formatDate(item.uploaded_at)}
//           </Text>
//         </View>
        
//         {isSelected && (
//           <View style={styles.selectedCheck}>
//             <MaterialCommunityIcons name="check-circle" size={24} color="#007AFF" />
//           </View>
//         )}
//       </TouchableOpacity>
//     );
//   };

//   // Playlist Card Component
//   const PlaylistCard = ({ item }: { item: Playlist }) => (
//     <View style={styles.playlistCard}>
//       <TouchableOpacity 
//         style={styles.playlistContent}
//         onPress={() => viewPlaylist(item)}
//       >
//         <View style={styles.playlistIcon}>
//           <MaterialCommunityIcons 
//             name="playlist-music" 
//             size={32} 
//             color="#007AFF" 
//           />
//           <View style={styles.itemCount}>
//             <Text style={styles.itemCountText}>{item.items_count}</Text>
//           </View>
//         </View>
        
//         <View style={styles.playlistInfo}>
//           <Text style={styles.playlistName}>{item.name}</Text>
//           <Text style={styles.playlistDescription} numberOfLines={2}>
//             {item.description || 'No description'}
//           </Text>
//           <Text style={styles.playlistMeta}>
//             Created {formatDate(item.created_at)}
//           </Text>
//         </View>
//       </TouchableOpacity>
      
//       <View style={styles.playlistActions}>
//         <TouchableOpacity 
//           style={styles.addMediaButton}
//           onPress={() => {
//             setSelectedPlaylist(item);
//             openAddMediaModal();
//           }}
//         >
//           <MaterialCommunityIcons name="plus" size={16} color="#007AFF" />
//           <Text style={styles.addMediaButtonText}>Add Media</Text>
//         </TouchableOpacity>
        
//         <TouchableOpacity 
//           style={styles.deleteButton}
//           onPress={() => deletePlaylist(item.id)}
//         >
//           <MaterialCommunityIcons name="delete-outline" size={20} color="#FF3B30" />
//         </TouchableOpacity>
//       </View>
//     </View>
//   );

//   // Playlist Item Card Component
//   const PlaylistItemCard = ({ item, playlistId }: { item: PlaylistItem, playlistId: string }) => (
//     <View style={styles.itemCard}>
//       {item.media_details.media_type === 1 || item.media_details.media_type === 5 ? (
//         <Image 
//           source={{ uri: getMediaUrl(item.media_details.file) }} 
//           style={styles.itemImage} 
//         />
//       ) : item.media_details.media_type === 2 || item.media_details.media_type === 6 ? (
//         <View style={styles.videoThumbnail}>
//           <MaterialCommunityIcons name="play-circle" size={32} color="#FFFFFF" />
//         </View>
//       ) : (
//         <View style={styles.pdfThumbnail}>
//           <MaterialCommunityIcons name="file-pdf-box" size={32} color="#FF4C4C" />
//         </View>
//       )}
      
//       <View style={styles.itemInfo}>
//         <Text style={styles.itemName} numberOfLines={1}>
//           {item.media_details.original_name}
//         </Text>
//         <Text style={styles.itemDetails}>
//           {getMediaTypeName(item.media_details.media_type)} • {formatFileSize(item.media_details.size)}
//         </Text>
//         <Text style={styles.itemDate}>
//           Added {formatDate(item.added_at)}
//         </Text>
//         <Text style={styles.itemOrder}>
//           Order: {item.order}
//         </Text>
//       </View>
      
//       <TouchableOpacity 
//         style={styles.removeButton}
//         onPress={() => removeItemFromPlaylist(playlistId, item.id)}
//       >
//         <MaterialCommunityIcons name="close" size={20} color="#FF3B30" />
//       </TouchableOpacity>
//     </View>
//   );

//   const EmptyState = () => (
//     <View style={styles.emptyState}>
//       <MaterialCommunityIcons name="playlist-plus" size={80} color="#CCCCCC" />
//       <Text style={styles.emptyStateTitle}>No Playlists Yet</Text>
//       <Text style={styles.emptyStateText}>
//         Create your first playlist to organize your media
//       </Text>
//       <TouchableOpacity 
//         style={styles.createFirstButton}
//         onPress={startCreatePlaylist}
//       >
//         <Text style={styles.createFirstButtonText}>Create Playlist</Text>
//       </TouchableOpacity>
//     </View>
//   );

//   const LoadingState = () => (
//     <View style={styles.loadingState}>
//       <ActivityIndicator size="large" color="#007AFF" />
//       <Text style={styles.loadingText}>Loading playlists...</Text>
//     </View>
//   );

//   return (
//     <ProtectedRoute>
//       <SafeAreaView style={styles.container}>
//         {/* Header */}
//         <View style={styles.header}>
//           <TouchableOpacity onPress={handleBack} style={styles.backButton}>
//             <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
//           </TouchableOpacity>
//           <Text style={styles.headerTitle}>Playlists</Text>
//           {/* <TouchableOpacity 
//             style={styles.createButton}
//             onPress={startCreatePlaylist}
//           >
//             <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
//           </TouchableOpacity> */}
//         </View>

//         {/* User Info */}
//         <View style={styles.userInfo}>
//           <Text style={styles.userInfoText}>
//             Welcome, {userData?.name} 
//           </Text>
//         </View>

//         {/* Stats Bar */}
//         {playlists.length > 0 && (
//           <View style={styles.statsBar}>
//             <Text style={styles.statsText}>
//               {playlists.length} {playlists.length === 1 ? 'Playlist' : 'Playlists'}
//             </Text>
//             <Text style={styles.statsText}>
//               Total Items: {playlists.reduce((acc, playlist) => acc + playlist.items_count, 0)}
//             </Text>
//           </View>
//         )}

//         {/* Playlists Grid */}
//         {loading ? (
//           <LoadingState />
//         ) : (
//           <FlatList
//             data={playlists}
//             renderItem={({ item }) => <PlaylistCard item={item} />}
//             keyExtractor={item => item.id}
//             contentContainerStyle={styles.listContent}
//             ListEmptyComponent={EmptyState}
//             showsVerticalScrollIndicator={false}
//             refreshing={refreshing}
//             onRefresh={handleRefresh}
//           />
//         )}

//         {/* Create Playlist Modal */}
//         <Modal
//           visible={createModalVisible}
//           animationType="slide"
//           transparent={true}
//           onRequestClose={() => setCreateModalVisible(false)}
//         >
//           <View style={styles.modalOverlay}>
//             <View style={styles.modalContent}>
//               <View style={styles.modalHeader}>
//                 <Text style={styles.modalTitle}>Create Playlist</Text>
//                 <TouchableOpacity onPress={() => setCreateModalVisible(false)}>
//                   <MaterialCommunityIcons name="close" size={24} color="#001A33" />
//                 </TouchableOpacity>
//               </View>

//               <TextInput
//                 style={styles.textInput}
//                 placeholder="Playlist Name *"
//                 value={playlistName}
//                 onChangeText={setPlaylistName}
//                 placeholderTextColor="#999"
//               />

//               <TextInput
//                 style={[styles.textInput, styles.textArea]}
//                 placeholder="Description (optional)"
//                 value={playlistDescription}
//                 onChangeText={setPlaylistDescription}
//                 placeholderTextColor="#999"
//                 multiline
//                 numberOfLines={3}
//               />

//               <TouchableOpacity 
//                 style={[styles.createBtn, creating && styles.createBtnDisabled]}
//                 onPress={createPlaylist}
//                 disabled={creating}
//               >
//                 {creating ? (
//                   <ActivityIndicator color="#FFFFFF" />
//                 ) : (
//                   <>
//                     <MaterialCommunityIcons name="playlist-plus" size={20} color="#FFFFFF" />
//                     <Text style={styles.createBtnText}>Create Playlist</Text>
//                   </>
//                 )}
//               </TouchableOpacity>
//             </View>
//           </View>
//         </Modal>

//         {/* Add Media Modal */}
//         <Modal
//           visible={addMediaModalVisible}
//           animationType="slide"
//           transparent={true}
//           onRequestClose={() => setAddMediaModalVisible(false)}
//         >
//           <View style={styles.modalOverlay}>
//             <View style={[styles.modalContent, styles.mediaModalContent]}>
//               <View style={styles.modalHeader}>
//                 <Text style={styles.modalTitle}>
//                   Add Media to {selectedPlaylist?.name}
//                 </Text>
//                 <TouchableOpacity onPress={() => setAddMediaModalVisible(false)}>
//                   <MaterialCommunityIcons name="close" size={24} color="#001A33" />
//                 </TouchableOpacity>
//               </View>

//               <Text style={styles.selectionInfo}>
//                 Selected: {selectedMedia.length} item{selectedMedia.length !== 1 ? 's' : ''}
//               </Text>

//               {mediaLoading ? (
//                 <View style={styles.mediaLoading}>
//                   <ActivityIndicator size="large" color="#007AFF" />
//                   <Text style={styles.mediaLoadingText}>Loading your media...</Text>
//                 </View>
//               ) : userMedia.length > 0 ? (
//                 <FlatList
//                   data={userMedia}
//                   renderItem={({ item }) => <MediaSelectionItem item={item} />}
//                   keyExtractor={item => item.id}
//                   style={styles.mediaList}
//                   showsVerticalScrollIndicator={false}
//                   numColumns={2}
//                 />
//               ) : (
//                 <View style={styles.noMedia}>
//                   <MaterialCommunityIcons name="image-off" size={60} color="#CCCCCC" />
//                   <Text style={styles.noMediaText}>No media found</Text>
//                   <Text style={styles.noMediaSubText}>
//                     Upload some photos, videos, or PDFs first to add to playlists
//                   </Text>
//                 </View>
//               )}

//               <TouchableOpacity 
//                 style={[styles.addMediaBtn, (addingMedia || selectedMedia.length === 0) && styles.addMediaBtnDisabled]}
//                 onPress={addMediaToPlaylist}
//                 disabled={addingMedia || selectedMedia.length === 0}
//               >
//                 {addingMedia ? (
//                   <ActivityIndicator color="#FFFFFF" />
//                 ) : (
//                   <>
//                     <MaterialCommunityIcons name="plus" size={20} color="#FFFFFF" />
//                     <Text style={styles.addMediaBtnText}>
//                       Add Selected ({selectedMedia.length})
//                     </Text>
//                   </>
//                 )}
//               </TouchableOpacity>
//             </View>
//           </View>
//         </Modal>

//         {/* View Playlist Modal */}
//         <Modal
//           visible={viewModalVisible}
//           animationType="slide"
//           transparent={true}
//           onRequestClose={() => setViewModalVisible(false)}
//         >
//           <View style={styles.viewModalOverlay}>
//             <View style={styles.viewModalContent}>
//               <View style={styles.viewModalHeader}>
//                 <TouchableOpacity onPress={() => setViewModalVisible(false)}>
//                   <MaterialCommunityIcons name="arrow-left" size={24} color="#001A33" />
//                 </TouchableOpacity>
//                 <Text style={styles.viewModalTitle} numberOfLines={1}>
//                   {viewingPlaylist?.name}
//                 </Text>
//                 <TouchableOpacity 
//                   onPress={() => {
//                     setSelectedPlaylist(viewingPlaylist);
//                     setViewModalVisible(false);
//                     setTimeout(() => setAddMediaModalVisible(true), 300);
//                   }}
//                 >
//                   <MaterialCommunityIcons name="plus" size={24} color="#007AFF" />
//                 </TouchableOpacity>
//               </View>

//               {viewingPlaylist?.description && (
//                 <Text style={styles.playlistDescriptionFull}>
//                   {viewingPlaylist.description}
//                 </Text>
//               )}

//               <Text style={styles.itemsCount}>
//                 {viewingPlaylist?.items_count || 0} items
//               </Text>

//               {viewingPlaylist && viewingPlaylist.items.length > 0 ? (
//                 <FlatList
//                   data={viewingPlaylist.items}
//                   renderItem={({ item }) => (
//                     <PlaylistItemCard 
//                       item={item} 
//                       playlistId={viewingPlaylist.id} 
//                     />
//                   )}
//                   keyExtractor={item => item.id}
//                   showsVerticalScrollIndicator={false}
//                   style={styles.itemsList}
//                 />
//               ) : (
//                 <View style={styles.emptyPlaylist}>
//                   <MaterialCommunityIcons name="music-off" size={60} color="#CCCCCC" />
//                   <Text style={styles.emptyPlaylistText}>No items in this playlist</Text>
//                   <Text style={styles.emptyPlaylistSubText}>
//                     Add media files to this playlist to get started
//                   </Text>
//                   <TouchableOpacity 
//                     style={styles.addToEmptyButton}
//                     onPress={() => {
//                       setSelectedPlaylist(viewingPlaylist);
//                       setViewModalVisible(false);
//                       setTimeout(() => setAddMediaModalVisible(true), 300);
//                     }}
//                   >
//                     <Text style={styles.addToEmptyButtonText}>Add Media</Text>
//                   </TouchableOpacity>
//                 </View>
//               )}
//             </View>
//           </View>
//         </Modal>
//       </SafeAreaView>
//     </ProtectedRoute>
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
//     paddingVertical: 15,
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
//   createButton: {
//     padding: 8,
//   },
//   userInfo: {
//     paddingHorizontal: 20,
//     paddingVertical: 8,
//     backgroundColor: 'rgba(52, 199, 89, 0.1)',
//     marginHorizontal: 20,
//     borderRadius: 8,
//     marginBottom: 10,
//   },
//   userInfoText: {
//     color: '#34C759',
//     fontSize: 12,
//     textAlign: 'center',
//     fontWeight: '500',
//   },
//   statsBar: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingHorizontal: 20,
//     paddingVertical: 12,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     marginHorizontal: 20,
//     borderRadius: 12,
//     marginBottom: 10,
//   },
//   statsText: {
//     color: '#FFDFAF',
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   listContent: {
//     padding: 10,
//     flexGrow: 1,
//   },
//   playlistCard: {
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     borderRadius: 16,
//     margin: 8,
//     padding: 16,
//   },
//   playlistContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   playlistIcon: {
//     position: 'relative',
//     marginRight: 16,
//   },
//   itemCount: {
//     position: 'absolute',
//     top: -5,
//     right: -5,
//     backgroundColor: '#007AFF',
//     borderRadius: 10,
//     width: 20,
//     height: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   itemCountText: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     fontWeight: 'bold',
//   },
//   playlistInfo: {
//     flex: 1,
//   },
//   playlistName: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 4,
//   },
//   playlistDescription: {
//     color: '#CCCCCC',
//     fontSize: 14,
//     marginBottom: 4,
//   },
//   playlistMeta: {
//     color: '#888',
//     fontSize: 12,
//   },
//   playlistActions: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   addMediaButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0,122,255,0.2)',
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 8,
//     gap: 4,
//   },
//   addMediaButtonText: {
//     color: '#007AFF',
//     fontSize: 12,
//     fontWeight: '600',
//   },
//   deleteButton: {
//     backgroundColor: 'rgba(255,59,48,0.2)',
//     padding: 6,
//     borderRadius: 8,
//   },
//   emptyState: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 40,
//     marginTop: 100,
//   },
//   emptyStateTitle: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginTop: 16,
//     marginBottom: 8,
//   },
//   emptyStateText: {
//     color: '#CCCCCC',
//     fontSize: 14,
//     textAlign: 'center',
//     marginBottom: 20,
//   },
//   createFirstButton: {
//     backgroundColor: '#007AFF',
//     paddingHorizontal: 24,
//     paddingVertical: 12,
//     borderRadius: 12,
//   },
//   createFirstButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   loadingState: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   loadingText: {
//     color: '#FFFFFF',
//     marginTop: 12,
//     fontSize: 16,
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalContent: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 20,
//     padding: 24,
//     width: '90%',
//     maxWidth: 400,
//     maxHeight: '80%',
//   },
//   mediaModalContent: {
//     width: '95%',
//     maxWidth: 500,
//     height: '90%',
//   },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#001A33',
//   },
//   textInput: {
//     borderWidth: 1,
//     borderColor: '#DDDDDD',
//     borderRadius: 12,
//     padding: 16,
//     fontSize: 16,
//     marginBottom: 16,
//     backgroundColor: '#F8F9FA',
//   },
//   textArea: {
//     height: 80,
//     textAlignVertical: 'top',
//   },
//   createBtn: {
//     backgroundColor: '#007AFF',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 16,
//     borderRadius: 12,
//   },
//   createBtnDisabled: {
//     backgroundColor: '#CCCCCC',
//   },
//   createBtnText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//     marginLeft: 8,
//   },
//   selectionInfo: {
//     color: '#007AFF',
//     fontSize: 16,
//     fontWeight: '600',
//     marginBottom: 16,
//     textAlign: 'center',
//   },
//   mediaList: {
//     flex: 1,
//     marginBottom: 16,
//   },
//   mediaItem: {
//     width: (width - 120) / 2,
//     margin: 8,
//     backgroundColor: '#F8F9FA',
//     borderRadius: 12,
//     padding: 12,
//     position: 'relative',
//   },
//   mediaItemSelected: {
//     backgroundColor: '#E3F2FD',
//     borderColor: '#007AFF',
//     borderWidth: 2,
//   },
//   mediaThumbnail: {
//     width: '100%',
//     height: 100,
//     borderRadius: 8,
//     marginBottom: 8,
//   },
//   videoThumbnail: {
//     width: '100%',
//     height: 100,
//     borderRadius: 8,
//     backgroundColor: '#2a2a2a',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 8,
//     position: 'relative',
//   },
//   pdfThumbnail: {
//     width: '100%',
//     height: 100,
//     borderRadius: 8,
//     backgroundColor: '#1a1a1a',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 8,
//     position: 'relative',
//   },
//   videoBadge: {
//     position: 'absolute',
//     top: 8,
//     right: 8,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     paddingHorizontal: 6,
//     paddingVertical: 2,
//     borderRadius: 4,
//   },
//   videoBadgeText: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     fontWeight: 'bold',
//   },
//   pdfBadge: {
//     position: 'absolute',
//     top: 8,
//     right: 8,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     paddingHorizontal: 6,
//     paddingVertical: 2,
//     borderRadius: 4,
//   },
//   pdfBadgeText: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     fontWeight: 'bold',
//   },
//   mediaInfo: {
//     flex: 1,
//   },
//   mediaName: {
//     color: '#001A33',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   mediaDetails: {
//     color: '#666',
//     fontSize: 12,
//     marginBottom: 2,
//   },
//   mediaDate: {
//     color: '#999',
//     fontSize: 11,
//   },
//   selectedCheck: {
//     position: 'absolute',
//     top: 8,
//     right: 8,
//   },
//   mediaLoading: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 40,
//   },
//   mediaLoadingText: {
//     color: '#666',
//     fontSize: 16,
//     marginTop: 12,
//   },
//   noMedia: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 40,
//   },
//   noMediaText: {
//     color: '#001A33',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginTop: 16,
//     marginBottom: 8,
//     textAlign: 'center',
//   },
//   noMediaSubText: {
//     color: '#666',
//     fontSize: 14,
//     textAlign: 'center',
//   },
//   addMediaBtn: {
//     backgroundColor: '#007AFF',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 16,
//     borderRadius: 12,
//   },
//   addMediaBtnDisabled: {
//     backgroundColor: '#CCCCCC',
//   },
//   addMediaBtnText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//     marginLeft: 8,
//   },
//   viewModalOverlay: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//   },
//   viewModalContent: {
//     flex: 1,
//     padding: 20,
//   },
//   viewModalHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 16,
//   },
//   viewModalTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#001A33',
//     flex: 1,
//     textAlign: 'center',
//     marginHorizontal: 16,
//   },
//   playlistDescriptionFull: {
//     color: '#666',
//     fontSize: 16,
//     marginBottom: 12,
//     textAlign: 'center',
//   },
//   itemsCount: {
//     color: '#007AFF',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 16,
//     textAlign: 'center',
//   },
//   itemsList: {
//     flex: 1,
//   },
//   itemCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#F8F9FA',
//     borderRadius: 12,
//     padding: 12,
//     marginBottom: 8,
//     position: 'relative',
//   },
//   itemImage: {
//     width: 50,
//     height: 50,
//     borderRadius: 8,
//     marginRight: 12,
//   },
//   itemInfo: {
//     flex: 1,
//   },
//   itemName: {
//     color: '#001A33',
//     fontSize: 16,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   itemDetails: {
//     color: '#666',
//     fontSize: 12,
//     marginBottom: 2,
//   },
//   itemDate: {
//     color: '#999',
//     fontSize: 11,
//     marginBottom: 2,
//   },
//   itemOrder: {
//     color: '#007AFF',
//     fontSize: 11,
//     fontWeight: '600',
//   },
//   removeButton: {
//     position: 'absolute',
//     top: 8,
//     right: 8,
//     backgroundColor: 'rgba(255,59,48,0.1)',
//     borderRadius: 12,
//     padding: 6,
//   },
//   emptyPlaylist: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 40,
//   },
//   emptyPlaylistText: {
//     color: '#001A33',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginTop: 16,
//     marginBottom: 8,
//     textAlign: 'center',
//   },
//   emptyPlaylistSubText: {
//     color: '#666',
//     fontSize: 14,
//     textAlign: 'center',
//     marginBottom: 20,
//   },
//   addToEmptyButton: {
//     backgroundColor: '#007AFF',
//     paddingHorizontal: 20,
//     paddingVertical: 10,
//     borderRadius: 8,
//   },
//   addToEmptyButtonText: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '600',
//   },
// });

















import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { mediaApi, MediaItem, Playlist, playlistApi, PlaylistItem } from '../services/api';

const { width } = Dimensions.get('window');

export default function PlaylistScreen() {
  const { userData, logout } = useAuth();
  const [playlist, setPlaylist] = useState<Playlist | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  
  // Add Media Modal States
  const [addMediaModalVisible, setAddMediaModalVisible] = useState(false);
  const [userMedia, setUserMedia] = useState<MediaItem[]>([]);
  const [selectedMedia, setSelectedMedia] = useState<string[]>([]);
  const [mediaLoading, setMediaLoading] = useState(false);
  const [addingMedia, setAddingMedia] = useState(false);

  // Load playlist on component mount
  useEffect(() => {
    loadPlaylist();
  }, []);

  const loadPlaylist = async () => {
    try {
      setLoading(true);
      const result = await playlistApi.getPlaylists();
      
      if (result.success && result.data) {
        // Get the first playlist for the current user
        const userPlaylist = result.data.find(
          (playlist: Playlist) => playlist.account_username === userData?.username
        );
        
        if (userPlaylist) {
          // Load full playlist details with items
          const detailsResult = await playlistApi.getPlaylistDetails(userPlaylist.id);
          if (detailsResult.success) {
            setPlaylist(detailsResult.data);
          } else {
            setPlaylist(userPlaylist);
          }
        } else {
          // No playlist exists yet
          setPlaylist(null);
        }
      } else {
        if (result.shouldLogout) {
          Alert.alert('Session Expired', 'Please login again');
          logout();
        } else {
          Alert.alert('Error', result.message || 'Failed to load playlist');
        }
      }
    } catch (error) {
      console.error('Load playlist error:', error);
      Alert.alert('Error', 'Failed to load playlist');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const loadUserMedia = async () => {
    if (!userData?.id) return;
    
    try {
      setMediaLoading(true);
      const result = await mediaApi.getUserMedia(userData.id);
      
      if (result.success && result.data) {
        setUserMedia(result.data);
      } else {
        if (result.shouldLogout) {
          Alert.alert('Session Expired', 'Please login again');
          logout();
        } else {
          Alert.alert('Error', result.message || 'Failed to load media');
        }
      }
    } catch (error) {
      console.error('Load media error:', error);
      Alert.alert('Error', 'Failed to load media');
    } finally {
      setMediaLoading(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadPlaylist();
  };

  const handleBack = () => {
    router.back();
  };

  // Create playlist if doesn't exist
  const createDefaultPlaylist = async () => {
    try {
      const createResult = await playlistApi.createPlaylist(
        `${userData?.name || 'My'}'s Playlist`,
        'My personal media collection'
      );
      
      if (createResult.success) {
        Alert.alert('Success', 'Playlist created successfully!');
        loadPlaylist(); // Refresh to load the new playlist
        return createResult.data;
      } else {
        Alert.alert('Error', createResult.message || 'Failed to create playlist');
        return null;
      }
    } catch (error) {
      console.error('Create playlist error:', error);
      Alert.alert('Error', 'Failed to create playlist');
      return null;
    }
  };

  // Add Media to Playlist
  const openAddMediaModal = async () => {
    // If no playlist exists, create one first
    if (!playlist) {
      const newPlaylist = await createDefaultPlaylist();
      if (!newPlaylist) return;
    }
    
    setSelectedMedia([]);
    await loadUserMedia();
    setAddMediaModalVisible(true);
  };

  const toggleMediaSelection = (mediaId: string) => {
    setSelectedMedia(prev => {
      if (prev.includes(mediaId)) {
        return prev.filter(id => id !== mediaId);
      } else {
        return [...prev, mediaId];
      }
    });
  };

  const addMediaToPlaylist = async () => {
    if (!playlist || selectedMedia.length === 0) {
      Alert.alert('Error', 'Please select at least one media item');
      return;
    }

    try {
      setAddingMedia(true);
      
      let successCount = 0;
      let errorCount = 0;
      
      // Get current items count to determine starting order
      const playlistResult = await playlistApi.getPlaylistDetails(playlist.id);
      let startOrder = 0;
      if (playlistResult.success) {
        startOrder = playlistResult.data.items?.length || 0;
      }
      
      // Add selected media items with order
      for (let i = 0; i < selectedMedia.length; i++) {
        const mediaId = selectedMedia[i];
        const addResult = await playlistApi.addItemToPlaylist(
          playlist.id, 
          parseInt(mediaId), 
          startOrder + i
        );
        
        if (addResult.success) {
          successCount++;
        } else {
          errorCount++;
          console.error('Failed to add media:', mediaId, addResult.message);
        }
      }
      
      if (successCount > 0) {
        Alert.alert(
          'Success', 
          `Added ${successCount} item${successCount > 1 ? 's' : ''} to playlist!${
            errorCount > 0 ? ` (${errorCount} items failed)` : ''
          }`
        );
        setAddMediaModalVisible(false);
        setSelectedMedia([]);
        loadPlaylist(); // Refresh the playlist
      } else {
        Alert.alert('Error', 'No items could be added to the playlist');
      }
    } catch (error) {
      console.error('Add media error:', error);
      Alert.alert('Error', 'Failed to add media to playlist');
    } finally {
      setAddingMedia(false);
    }
  };

  const removeItemFromPlaylist = async (itemId: string) => {
    if (!playlist) return;

    Alert.alert(
      'Remove Item',
      'Are you sure you want to remove this item from your playlist?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            try {
              const result = await playlistApi.removeItemFromPlaylist(playlist.id, itemId);
              
              if (result.success) {
                Alert.alert('Success', 'Item removed from playlist');
                // Update local state
                if (playlist.items) {
                  const updatedPlaylist = { ...playlist };
                  updatedPlaylist.items = updatedPlaylist.items.filter(item => item.id !== itemId);
                  updatedPlaylist.items_count = updatedPlaylist.items.length;
                  setPlaylist(updatedPlaylist);
                }
              } else {
                if (result.shouldLogout) {
                  Alert.alert('Session Expired', 'Please login again');
                  logout();
                } else {
                  Alert.alert('Error', result.message || 'Failed to remove item');
                }
              }
            } catch (error) {
              console.error('Remove item error:', error);
              Alert.alert('Error', 'Failed to remove item');
            }
          }
        }
      ]
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getMediaTypeName = (mediaType: number) => {
    switch (mediaType) {
      case 1: return 'Image';
      case 2: return 'Video';
      case 5: return 'Image';
      case 6: return 'Video';
      case 7: return 'PDF';
      default: return 'File';
    }
  };

  const getMediaUrl = (uri: string) => {
    if (uri.startsWith('http')) return uri;
    return `https://viewsync.cloud${uri}`;
  };

  // Media Grid Item Component
  const MediaGridItem = ({ item }: { item: PlaylistItem }) => (
    <View style={styles.mediaGridItem}>
      <TouchableOpacity 
        style={styles.mediaGridContent}
        onPress={() => {
          // You can add media preview functionality here
          Alert.alert('Media', `Viewing: ${item.media_details.original_name}`);
        }}
      >
        {item.media_details.media_type === 1 || item.media_details.media_type === 5 ? (
          <Image 
            source={{ uri: getMediaUrl(item.media_details.file) }} 
            style={styles.mediaGridImage} 
          />
        ) : item.media_details.media_type === 2 || item.media_details.media_type === 6 ? (
          <View style={styles.mediaGridVideo}>
            <MaterialCommunityIcons name="play-circle" size={32} color="#FFFFFF" />
            <View style={styles.mediaTypeBadge}>
              <Text style={styles.mediaTypeBadgeText}>VIDEO</Text>
            </View>
          </View>
        ) : (
          <View style={styles.mediaGridPdf}>
            <MaterialCommunityIcons name="file-pdf-box" size={32} color="#FF4C4C" />
            <View style={styles.mediaTypeBadge}>
              <Text style={styles.mediaTypeBadgeText}>PDF</Text>
            </View>
          </View>
        )}
        
        <View style={styles.mediaGridInfo}>
          <Text style={styles.mediaGridName} numberOfLines={2}>
            {item.media_details.original_name}
          </Text>
          <Text style={styles.mediaGridDetails}>
            {getMediaTypeName(item.media_details.media_type)}
          </Text>
        </View>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.removeGridButton}
        onPress={() => removeItemFromPlaylist(item.id)}
      >
        <MaterialCommunityIcons name="close" size={16} color="#FF3B30" />
      </TouchableOpacity>
    </View>
  );

  // Media Selection Item Component for Add Modal
  const MediaSelectionItem = ({ item }: { item: MediaItem }) => {
    const isSelected = selectedMedia.includes(item.id);
    
    return (
      <TouchableOpacity 
        style={[styles.mediaItem, isSelected && styles.mediaItemSelected]}
        onPress={() => toggleMediaSelection(item.id)}
      >
        {item.media_type === 1 || item.media_type === 5 ? (
          <Image 
            source={{ uri: getMediaUrl(item.file) }} 
            style={styles.mediaThumbnail} 
          />
        ) : item.media_type === 2 || item.media_type === 6 ? (
          <View style={styles.videoThumbnail}>
            <MaterialCommunityIcons name="play" size={24} color="#FFFFFF" />
            <View style={styles.videoBadge}>
              <Text style={styles.videoBadgeText}>VIDEO</Text>
            </View>
          </View>
        ) : (
          <View style={styles.pdfThumbnail}>
            <MaterialCommunityIcons name="file-pdf-box" size={32} color="#FF4C4C" />
            <View style={styles.pdfBadge}>
              <Text style={styles.pdfBadgeText}>PDF</Text>
            </View>
          </View>
        )}
        
        <View style={styles.mediaInfo}>
          <Text style={styles.mediaName} numberOfLines={2}>
            {item.original_name}
          </Text>
          <Text style={styles.mediaDetails}>
            {getMediaTypeName(item.media_type)} • {formatFileSize(item.size)}
          </Text>
          <Text style={styles.mediaDate}>
            {formatDate(item.uploaded_at)}
          </Text>
        </View>
        
        {isSelected && (
          <View style={styles.selectedCheck}>
            <MaterialCommunityIcons name="check-circle" size={24} color="#007AFF" />
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <MaterialCommunityIcons name="playlist-music" size={80} color="#CCCCCC" />
      <Text style={styles.emptyStateTitle}>No Media in Playlist</Text>
      <Text style={styles.emptyStateText}>
        Add your first media item to get started
      </Text>
      <TouchableOpacity 
        style={styles.addFirstButton}
        onPress={openAddMediaModal}
      >
        <MaterialCommunityIcons name="plus" size={20} color="#FFFFFF" />
        <Text style={styles.addFirstButtonText}>Add Media</Text>
      </TouchableOpacity>
    </View>
  );

  const LoadingState = () => (
    <View style={styles.loadingState}>
      <ActivityIndicator size="large" color="#007AFF" />
      <Text style={styles.loadingText}>Loading your playlist...</Text>
    </View>
  );

  return (
    // <ProtectedRoute>
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {`${playlist?.name}` || 'My Playlist'} 
          </Text>
          <TouchableOpacity 
            style={styles.addButton}
            onPress={openAddMediaModal}
          >
            <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Playlist Info */}
        <View style={styles.playlistInfo}>
          <Text style={styles.playlistName}>{playlist?.name || 'My Playlist'}</Text>
          {playlist?.description && (
            <Text style={styles.playlistDescription}>
              {playlist.description}
            </Text>
          )}
          <View style={styles.statsRow}>
            <Text style={styles.statsText}>
              {playlist?.items_count || 0} items
            </Text>
            {playlist?.created_at && (
              <Text style={styles.statsText}>
                Created {formatDate(playlist.created_at)}
              </Text>
            )}
          </View>
        </View>

        {/* Media Grid */}
        {loading ? (
          <LoadingState />
        ) : playlist && playlist.items && playlist.items.length > 0 ? (
          <FlatList
            data={playlist.items}
            renderItem={({ item }) => <MediaGridItem item={item} />}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.gridContent}
            numColumns={2}
            showsVerticalScrollIndicator={false}
            refreshing={refreshing}
            onRefresh={handleRefresh}
          />
        ) : (
          <EmptyState />
        )}

        {/* Add Media Modal */}
        <Modal
          visible={addMediaModalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setAddMediaModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContent, styles.mediaModalContent]}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  Add Media to {playlist?.name || 'Playlist'}
                </Text>
                <TouchableOpacity onPress={() => setAddMediaModalVisible(false)}>
                  <MaterialCommunityIcons name="close" size={24} color="#001A33" />
                </TouchableOpacity>
              </View>

              <Text style={styles.selectionInfo}>
                Selected: {selectedMedia.length} item{selectedMedia.length !== 1 ? 's' : ''}
              </Text>

              {mediaLoading ? (
                <View style={styles.mediaLoading}>
                  <ActivityIndicator size="large" color="#007AFF" />
                  <Text style={styles.mediaLoadingText}>Loading your media...</Text>
                </View>
              ) : userMedia.length > 0 ? (
                <FlatList
                  data={userMedia}
                  renderItem={({ item }) => <MediaSelectionItem item={item} />}
                  keyExtractor={item => item.id}
                  style={styles.mediaList}
                  showsVerticalScrollIndicator={false}
                  numColumns={2}
                />
              ) : (
                <View style={styles.noMedia}>
                  <MaterialCommunityIcons name="image-off" size={60} color="#CCCCCC" />
                  <Text style={styles.noMediaText}>No media found</Text>
                  <Text style={styles.noMediaSubText}>
                    Upload some photos, videos, or PDFs first to add to your playlist
                  </Text>
                </View>
              )}

              <TouchableOpacity 
                style={[styles.addMediaBtn, (addingMedia || selectedMedia.length === 0) && styles.addMediaBtnDisabled]}
                onPress={addMediaToPlaylist}
                disabled={addingMedia || selectedMedia.length === 0}
              >
                {addingMedia ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <>
                    <MaterialCommunityIcons name="plus" size={20} color="#FFFFFF" />
                    <Text style={styles.addMediaBtnText}>
                      Add Selected ({selectedMedia.length})
                    </Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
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
    paddingVertical: 15,
    backgroundColor: '#001A33',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  addButton: {
    padding: 8,
  },
  playlistInfo: {
    padding: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    margin: 16,
    borderRadius: 16,
  },
  playlistName: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  playlistDescription: {
    color: '#CCCCCC',
    fontSize: 16,
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statsText: {
    color: '#FFDFAF',
    fontSize: 14,
    fontWeight: '600',
  },
  gridContent: {
    padding: 8,
  },
  mediaGridItem: {
    width: (width - 40) / 2,
    margin: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    padding: 12,
    position: 'relative',
  },
  mediaGridContent: {
    alignItems: 'center',
  },
  mediaGridImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 8,
  },
  mediaGridVideo: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    position: 'relative',
  },
  mediaGridPdf: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    position: 'relative',
  },
  mediaTypeBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  mediaTypeBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  mediaGridInfo: {
    width: '100%',
  },
  mediaGridName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
  },
  mediaGridDetails: {
    color: '#CCCCCC',
    fontSize: 12,
    textAlign: 'center',
  },
  removeGridButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: 'rgba(255,59,48,0.9)',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyStateTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateText: {
    color: '#CCCCCC',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },
  addFirstButton: {
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  addFirstButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#FFFFFF',
    marginTop: 12,
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    width: '90%',
    maxWidth: 400,
    maxHeight: '80%',
  },
  mediaModalContent: {
    width: '95%',
    maxWidth: 500,
    height: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#001A33',
  },
  selectionInfo: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
    textAlign: 'center',
  },
  mediaList: {
    flex: 1,
    marginBottom: 16,
  },
  mediaItem: {
    width: (width - 120) / 2,
    margin: 8,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 12,
    position: 'relative',
  },
  mediaItemSelected: {
    backgroundColor: '#E3F2FD',
    borderColor: '#007AFF',
    borderWidth: 2,
  },
  mediaThumbnail: {
    width: '100%',
    height: 100,
    borderRadius: 8,
    marginBottom: 8,
  },
  videoThumbnail: {
    width: '100%',
    height: 100,
    borderRadius: 8,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    position: 'relative',
  },
  pdfThumbnail: {
    width: '100%',
    height: 100,
    borderRadius: 8,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    position: 'relative',
  },
  videoBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  videoBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  pdfBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  pdfBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  mediaInfo: {
    flex: 1,
  },
  mediaName: {
    color: '#001A33',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  mediaDetails: {
    color: '#666',
    fontSize: 12,
    marginBottom: 2,
  },
  mediaDate: {
    color: '#999',
    fontSize: 11,
  },
  selectedCheck: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  mediaLoading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  mediaLoadingText: {
    color: '#666',
    fontSize: 16,
    marginTop: 12,
  },
  noMedia: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  noMediaText: {
    color: '#001A33',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  noMediaSubText: {
    color: '#666',
    fontSize: 14,
    textAlign: 'center',
  },
  addMediaBtn: {
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
  },
  addMediaBtnDisabled: {
    backgroundColor: '#CCCCCC',
  },
  addMediaBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});