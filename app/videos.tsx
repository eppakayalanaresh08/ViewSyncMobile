// // app/videos.tsx
// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import * as ImagePicker from 'expo-image-picker';
// import { router } from 'expo-router';
// import { useState } from 'react';
// import { 
//   Alert, 
//   FlatList, 
//   Image, 
//   Modal, 
//   StyleSheet, 
//   Text, 
//   TouchableOpacity, 
//   View,
//   Dimensions,
//   ActivityIndicator
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';

// const { width } = Dimensions.get('window');

// interface VideoItem {
//   id: string;
//   uri: string;
//   name: string;
//   size: number;
//   date: string;
//   duration?: string;
// }

// export default function VideosScreen() {
//   const [videos, setVideos] = useState<VideoItem[]>([]);
//   const [uploadModalVisible, setUploadModalVisible] = useState(false);
//   const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
//   const [viewModalVisible, setViewModalVisible] = useState(false);
//   const [uploading, setUploading] = useState(false);

//   const handleBack = () => {
//     router.back();
//   };

//   const pickVideo = async () => {
//     try {
//       const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
//       if (status !== 'granted') {
//         Alert.alert('Permission required', 'Sorry, we need camera roll permissions to make this work!');
//         return;
//       }

//       const result = await ImagePicker.launchImageLibraryAsync({
//         mediaTypes: ImagePicker.MediaTypeOptions.Videos,
//         allowsEditing: true,
//         aspect: [16, 9],
//         quality: 0.8,
//       });

//       if (!result.canceled && result.assets[0]) {
//         const asset = result.assets[0];
//         const newVideo: VideoItem = {
//           id: Date.now().toString(),
//           uri: asset.uri,
//           name: `Video_${Date.now()}`,
//           size: asset.fileSize || 0,
//           date: new Date().toLocaleDateString(),
//           duration: asset.duration ? `${Math.round(asset.duration)}s` : 'Unknown',
//         };
        
//         setUploading(true);
//         // Simulate upload delay
//         setTimeout(() => {
//           setVideos(prev => [newVideo, ...prev]);
//           setUploadModalVisible(false);
//           setUploading(false);
//           Alert.alert('Success', 'Video uploaded successfully!');
//         }, 1500);
//       }
//     } catch (error) {
//       console.error('Error picking video:', error);
//       Alert.alert('Error', 'Failed to pick video');
//       setUploading(false);
//     }
//   };

//   const deleteVideo = (id: string) => {
//     Alert.alert(
//       'Delete Video',
//       'Are you sure you want to delete this video?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: () => {
//             setVideos(prev => prev.filter(video => video.id !== id));
//           }
//         }
//       ]
//     );
//   };

//   const viewVideo = (video: VideoItem) => {
//     setSelectedVideo(video);
//     setViewModalVisible(true);
//   };

//   const formatFileSize = (bytes: number) => {
//     if (bytes === 0) return '0 Bytes';
//     const k = 1024;
//     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(k));
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
//   };

//   const VideoCard = ({ item }: { item: VideoItem }) => (
//     <View style={styles.videoCard}>
//       <TouchableOpacity onPress={() => viewVideo(item)}>
//         <View style={styles.videoThumbnail}>
//           <Image 
//             source={{ uri: item.uri }} 
//             style={styles.videoImage} 
//             resizeMode="cover"
//           />
//           <View style={styles.playButtonOverlay}>
//             <MaterialCommunityIcons name="play-circle" size={40} color="#FFFFFF" />
//           </View>
//           {item.duration && (
//             <View style={styles.durationBadge}>
//               <Text style={styles.durationText}>{item.duration}</Text>
//             </View>
//           )}
//         </View>
//       </TouchableOpacity>
      
//       <View style={styles.videoInfo}>
//         <Text style={styles.videoName} numberOfLines={1}>{item.name}</Text>
//         <Text style={styles.videoDetails}>
//           {formatFileSize(item.size)} • {item.date}
//         </Text>
//       </View>
      
//       <TouchableOpacity 
//         style={styles.deleteButton}
//         onPress={() => deleteVideo(item.id)}
//       >
//         <MaterialCommunityIcons name="delete-outline" size={20} color="#FF3B30" />
//       </TouchableOpacity>
//     </View>
//   );

//   const EmptyState = () => (
//     <View style={styles.emptyState}>
//       <MaterialCommunityIcons name="video" size={80} color="#CCCCCC" />
//       <Text style={styles.emptyStateTitle}>No Videos Yet</Text>
//       <Text style={styles.emptyStateText}>
//         Upload your first video to get started
//       </Text>
//       <TouchableOpacity 
//         style={styles.uploadFirstButton}
//         onPress={() => setUploadModalVisible(true)}
//       >
//         <Text style={styles.uploadFirstButtonText}>Upload Video</Text>
//       </TouchableOpacity>
//     </View>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={handleBack} style={styles.backButton}>
//           <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Videos</Text>
//         <TouchableOpacity 
//           style={styles.uploadButton}
//           onPress={() => setUploadModalVisible(true)}
//         >
//           <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
//         </TouchableOpacity>
//       </View>

//       {/* Stats Bar */}
//       {videos.length > 0 && (
//         <View style={styles.statsBar}>
//           <Text style={styles.statsText}>
//             {videos.length} {videos.length === 1 ? 'Video' : 'Videos'}
//           </Text>
//           <Text style={styles.statsText}>
//             Total Size: {formatFileSize(videos.reduce((acc, video) => acc + video.size, 0))}
//           </Text>
//         </View>
//       )}

//       {/* Videos Grid */}
//       <FlatList
//         data={videos}
//         renderItem={VideoCard}
//         keyExtractor={item => item.id}
//         numColumns={2}
//         contentContainerStyle={styles.listContent}
//         ListEmptyComponent={EmptyState}
//         showsVerticalScrollIndicator={false}
//       />

//       {/* Upload Modal */}
//       <Modal
//         visible={uploadModalVisible}
//         animationType="slide"
//         transparent={true}
//         onRequestClose={() => setUploadModalVisible(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <View style={styles.modalHeader}>
//               <Text style={styles.modalTitle}>Upload Video</Text>
//               <TouchableOpacity onPress={() => setUploadModalVisible(false)}>
//                 <MaterialCommunityIcons name="close" size={24} color="#001A33" />
//               </TouchableOpacity>
//             </View>

//             <TouchableOpacity 
//               style={styles.pickVideoButton}
//               onPress={pickVideo}
//               disabled={uploading}
//             >
//               {uploading ? (
//                 <ActivityIndicator color="#FFFFFF" />
//               ) : (
//                 <>
//                   <MaterialCommunityIcons name="video-outline" size={24} color="#FFFFFF" />
//                   <Text style={styles.pickVideoButtonText}>Choose from Gallery</Text>
//                 </>
//               )}
//             </TouchableOpacity>

//             <Text style={styles.uploadHint}>
//               Supported formats: MP4, MOV, AVI
//             </Text>
//           </View>
//         </View>
//       </Modal>

//       {/* Video View Modal */}
//       <Modal
//         visible={viewModalVisible}
//         animationType="fade"
//         transparent={true}
//         onRequestClose={() => setViewModalVisible(false)}
//       >
//         <View style={styles.viewModalOverlay}>
//           <TouchableOpacity 
//             style={styles.viewModalClose}
//             onPress={() => setViewModalVisible(false)}
//           >
//             <MaterialCommunityIcons name="close" size={28} color="#FFFFFF" />
//           </TouchableOpacity>
          
//           {selectedVideo && (
//             <>
//               <View style={styles.videoPlayer}>
//                 <Image 
//                   source={{ uri: selectedVideo.uri }} 
//                   style={styles.fullVideo}
//                   resizeMode="contain"
//                 />
//                 <View style={styles.videoPlayButton}>
//                   <MaterialCommunityIcons name="play-circle" size={60} color="#FFFFFF" />
//                 </View>
//               </View>
              
//               <View style={styles.videoDetailsPanel}>
//                 <Text style={styles.detailName}>{selectedVideo.name}</Text>
//                 <Text style={styles.detailText}>
//                   Size: {formatFileSize(selectedVideo.size)}
//                 </Text>
//                 <Text style={styles.detailText}>
//                   Duration: {selectedVideo.duration}
//                 </Text>
//                 <Text style={styles.detailText}>
//                   Date: {selectedVideo.date}
//                 </Text>
//               </View>
//             </>
//           )}
//         </View>
//       </Modal>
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
//   uploadButton: {
//     padding: 8,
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
//   videoCard: {
//     flex: 1,
//     margin: 8,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     borderRadius: 16,
//     overflow: 'hidden',
//     maxWidth: (width - 48) / 2,
//   },
//   videoThumbnail: {
//     width: '100%',
//     height: 150,
//     backgroundColor: '#f0f0f0',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   videoImage: {
//     width: '100%',
//     height: '100%',
//   },
//   playButtonOverlay: {
//     position: 'absolute',
//     backgroundColor: 'rgba(0,0,0,0.3)',
//     borderRadius: 30,
//     padding: 8,
//   },
//   durationBadge: {
//     position: 'absolute',
//     bottom: 8,
//     right: 8,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     borderRadius: 8,
//     paddingHorizontal: 6,
//     paddingVertical: 2,
//   },
//   durationText: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     fontWeight: '600',
//   },
//   videoInfo: {
//     padding: 12,
//   },
//   videoName: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   videoDetails: {
//     color: '#CCCCCC',
//     fontSize: 12,
//   },
//   deleteButton: {
//     position: 'absolute',
//     top: 8,
//     right: 8,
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
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginTop: 16,
//     marginBottom: 8,
//   },
//   emptyStateText: {
//     color: '#CCCCCC',
//     fontSize: 16,
//     textAlign: 'center',
//     marginBottom: 24,
//   },
//   uploadFirstButton: {
//     backgroundColor: '#007AFF',
//     paddingHorizontal: 24,
//     paddingVertical: 12,
//     borderRadius: 12,
//   },
//   uploadFirstButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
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
//     width: '85%',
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
//   pickVideoButton: {
//     backgroundColor: '#007AFF',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 12,
//   },
//   pickVideoButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//     marginLeft: 8,
//   },
//   uploadHint: {
//     color: '#666',
//     fontSize: 12,
//     textAlign: 'center',
//   },
//   viewModalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.9)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   viewModalClose: {
//     position: 'absolute',
//     top: 60,
//     right: 20,
//     zIndex: 10,
//     padding: 8,
//   },
//   videoPlayer: {
//     width: width * 0.9,
//     height: width * 0.6,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#000',
//     borderRadius: 12,
//     overflow: 'hidden',
//   },
//   fullVideo: {
//     width: '100%',
//     height: '100%',
//   },
//   videoPlayButton: {
//     position: 'absolute',
//   },
//   videoDetailsPanel: {
//     position: 'absolute',
//     bottom: 40,
//     left: 20,
//     right: 20,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     borderRadius: 12,
//     padding: 16,
//   },
//   detailName: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 8,
//   },
//   detailText: {
//     color: '#CCCCCC',
//     fontSize: 14,
//     marginBottom: 4,
//   },
// });



// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import * as ImagePicker from 'expo-image-picker';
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
// import { VideoItem, videosApi } from '../services/api';

// const { width } = Dimensions.get('window');

// export default function VideosScreen() {
//   const { userData } = useAuth();
//   const [videos, setVideos] = useState<VideoItem[]>([]);
//   const [uploadModalVisible, setUploadModalVisible] = useState(false);
//   const [videoName, setVideoName] = useState('');
//   const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
//   const [viewModalVisible, setViewModalVisible] = useState(false);
//   const [uploading, setUploading] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);

//   // Get user ID from AuthContext
//   const userId = userData?.id;

//   // Load videos on component mount or when userId changes
//   useEffect(() => {
//     if (userId) {
//       loadVideos();
//     }
//   }, [userId]);
  
//   console.log(videos, 'videos');

//   const loadVideos = async () => {
//     if (!userId) {
//       Alert.alert('Error', 'User not authenticated');
//       setLoading(false);
//       return;
//     }

//     try {
//       setLoading(true);
//       const result = await videosApi.getVideos(userId);
      
//       if (result.success && result.data) {
//         setVideos(result.data);
//       } else {
//         Alert.alert('Error', result.message || 'Failed to load videos');
//       }
//     } catch (error) {
//       console.error('Load videos error:', error);
//       Alert.alert('Error', 'Failed to load videos');
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   const handleRefresh = () => {
//     setRefreshing(true);
//     loadVideos();
//   };

//   const handleBack = () => {
//     router.back();
//   };

//   const pickVideo = async () => {
//     try {
//       const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
//       if (status !== 'granted') {
//         Alert.alert('Permission required', 'Sorry, we need camera roll permissions to make this work!');
//         return;
//       }

//       const result = await ImagePicker.launchImageLibraryAsync({
//         mediaTypes: ImagePicker.MediaTypeOptions.Videos,
//         allowsEditing: true,
//         aspect: [16, 9],
//         quality: 0.8,
//         videoMaxDuration: 60, // 1 minute max
//       });

//       if (!result.canceled && result.assets[0]) {
//         await uploadVideo(result.assets[0]);
//       }
//     } catch (error) {
//       console.error('Error picking video:', error);
//       Alert.alert('Error', 'Failed to pick video');
//       setUploading(false);
//     }
//   };

//   const uploadVideo = async (asset: ImagePicker.ImagePickerAsset) => {
//     if (!userId) {
//       Alert.alert('Error', 'User not authenticated');
//       return;
//     }

//     try {
//       setUploading(true);

//       // Validate file type
//       const fileExtension = asset.uri.split('.').pop()?.toLowerCase() || '';
//       const allowedExtensions = ['mp4', 'mov', 'avi', 'mkv', 'webm'];
      
//       if (!allowedExtensions.includes(fileExtension)) {
//         Alert.alert('Invalid File Type', 'Please select a MP4, MOV, AVI, MKV, or WEBM video.');
//         setUploading(false);
//         return;
//       }

//       // Create FormData according to your API requirements
//       const formData = new FormData();
      
//       const fileName = videoName || `video_${Date.now()}.${fileExtension}`;
      
//       // Append file with proper MIME type
//       const mimeType = fileExtension === 'mp4' 
//         ? 'video/mp4' 
//         : fileExtension === 'mov'
//         ? 'video/quicktime'
//         : fileExtension === 'avi'
//         ? 'video/x-msvideo'
//         : fileExtension === 'mkv'
//         ? 'video/x-matroska'
//         : 'video/webm';

//       formData.append('file', {
//         uri: asset.uri,
//         type: mimeType,
//         name: fileName,
//       } as any);
      
//       // Append account ID and media type as 2 for videos
//       formData.append('account', userId.toString());
//       formData.append('media_type', '7');

//       console.log('Uploading video for account:', userId);
//       console.log('File details:', { fileName, fileExtension, mimeType });
      
//       const result = await videosApi.uploadVideo(formData);
//       console.log('Upload result:', result);  

//       if (result.success) {
//         Alert.alert('Success', 'Video uploaded successfully!');
//         setUploadModalVisible(false);
//         setVideoName('');
//         // Reload videos to show the new one
//         loadVideos();
//       } else {
//         Alert.alert('Upload Failed', result.message || 'Please try again');
//       }
//     } catch (error) {
//       console.error('Upload error:', error);
//       Alert.alert('Error', 'Failed to upload video');
//     } finally {
//       setUploading(false);
//     }
//   };

//   const deleteVideo = async (id: string) => {
//     Alert.alert(
//       'Delete Video',
//       'Are you sure you want to delete this video?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               const result = await videosApi.deleteVideo(id);
              
//               if (result.success) {
//                 setVideos(prev => prev.filter(video => video.id !== id));
//                 Alert.alert('Success', 'Video deleted successfully');
//               } else {
//                 Alert.alert('Error', result.message || 'Failed to delete video');
//               }
//             } catch (error) {
//               console.error('Delete error:', error);
//               Alert.alert('Error', 'Failed to delete video');
//             }
//           }
//         }
//       ]
//     );
//   };

//   const viewVideo = (video: VideoItem) => {
//     setSelectedVideo(video);
//     setViewModalVisible(true);
//   };

//   const formatFileSize = (bytes: number) => {
//     if (bytes === 0) return '0 Bytes';
//     const k = 1024;
//     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(k));
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
//   };

//   const formatDuration = (seconds: number) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = Math.floor(seconds % 60);
//     return `${mins}:${secs.toString().padStart(2, '0')}`;
//   };

//   const VideoCard = ({ item }: { item: VideoItem }) => (
//     <View style={styles.videoCard}>
//       <TouchableOpacity onPress={() => viewVideo(item)}>
//         <View style={styles.videoThumbnail}>
//           {item.thumbnail ? (
//             <Image source={{ uri: `https://viewsync.cloud/${item.thumbnail}` }} style={styles.thumbnailImage} />
//           ) : (
//             <View style={styles.videoPlaceholder}>
//               <MaterialCommunityIcons name="play-circle" size={40} color="#FFFFFF" />
//             </View>
//           )}
//           <View style={styles.durationBadge}>
//             <Text style={styles.durationText}>
//               {formatDuration(item.duration)}
//             </Text>
//           </View>
//           <View style={styles.playButton}>
//             <MaterialCommunityIcons name="play" size={24} color="#FFFFFF" />
//           </View>
//         </View>
//         {uploading && item.id === 'uploading' && (
//           <View style={styles.uploadingOverlay}>
//             <ActivityIndicator size="large" color="#FFFFFF" />
//             <Text style={styles.uploadingText}>Uploading...</Text>
//           </View>
//         )}
//       </TouchableOpacity>
      
//       <View style={styles.videoInfo}>
//         <Text style={styles.videoName} numberOfLines={1}>{item.name}</Text>
//         <Text style={styles.videoDetails}>
//           {formatFileSize(item.size)} • {item.date}
//         </Text>
//       </View>
      
//       <TouchableOpacity 
//         style={styles.deleteButton}
//         onPress={() => deleteVideo(item.id)}
//       >
//         <MaterialCommunityIcons name="delete-outline" size={20} color="#FF3B30" />
//       </TouchableOpacity>
//     </View>
//   );

//   const EmptyState = () => (
//     <View style={styles.emptyState}>
//       <MaterialCommunityIcons name="video" size={80} color="#CCCCCC" />
//       <Text style={styles.emptyStateTitle}>No Videos Yet</Text>
//       <Text style={styles.emptyStateText}>
//         Upload your first video to get started
//       </Text>
//       <TouchableOpacity 
//         style={styles.uploadFirstButton}
//         onPress={() => setUploadModalVisible(true)}
//       >
//         <Text style={styles.uploadFirstButtonText}>Upload Video</Text>
//       </TouchableOpacity>
//     </View>
//   );

//   const LoadingState = () => (
//     <View style={styles.loadingState}>
//       <ActivityIndicator size="large" color="#007AFF" />
//       <Text style={styles.loadingText}>Loading videos...</Text>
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
//           <Text style={styles.headerTitle}>Videos</Text>
//           <TouchableOpacity 
//             style={styles.uploadButton}
//             onPress={() => setUploadModalVisible(true)}
//           >
//             <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
//           </TouchableOpacity>
//         </View>

//         {/* User Info */}
//         <View style={styles.userInfo}>
//           <Text style={styles.userInfoText}>
//             Uploading as: {userData?.name} (ID: {userId})
//           </Text>
//         </View>

//         {/* Stats Bar */}
//         {videos.length > 0 && (
//           <View style={styles.statsBar}>
//             <Text style={styles.statsText}>
//               {videos.length} {videos.length === 1 ? 'Video' : 'Videos'}
//             </Text>
//             <Text style={styles.statsText}>
//               Total Size: {formatFileSize(videos.reduce((acc, video) => acc + video.size, 0))}
//             </Text>
//           </View>
//         )}

//         {/* Videos Grid */}
//         {loading ? (
//           <LoadingState />
//         ) : (
//           <FlatList
//             data={videos}
//             renderItem={VideoCard}
//             keyExtractor={item => item.id}
//             numColumns={2}
//             contentContainerStyle={styles.listContent}
//             ListEmptyComponent={EmptyState}
//             showsVerticalScrollIndicator={false}
//             refreshing={refreshing}
//             onRefresh={handleRefresh}
//           />
//         )}

//         {/* Upload Modal */}
//         <Modal
//           visible={uploadModalVisible}
//           animationType="slide"
//           transparent={true}
//           onRequestClose={() => setUploadModalVisible(false)}
//         >
//           <View style={styles.modalOverlay}>
//             <View style={styles.modalContent}>
//               <View style={styles.modalHeader}>
//                 <Text style={styles.modalTitle}>Upload Video</Text>
//                 <TouchableOpacity onPress={() => setUploadModalVisible(false)}>
//                   <MaterialCommunityIcons name="close" size={24} color="#001A33" />
//                 </TouchableOpacity>
//               </View>

//               <Text style={styles.uploadInfo}>
//                 Account: {userData?.name} (ID: {userId})
//               </Text>

//               <TextInput
//                 style={styles.textInput}
//                 placeholder="Video name (optional)"
//                 value={videoName}
//                 onChangeText={setVideoName}
//                 placeholderTextColor="#999"
//               />

//               <TouchableOpacity 
//                 style={[styles.pickVideoButton, uploading && styles.pickVideoButtonDisabled]}
//                 onPress={pickVideo}
//                 disabled={uploading}
//               >
//                 {uploading ? (
//                   <ActivityIndicator color="#FFFFFF" />
//                 ) : (
//                   <>
//                     <MaterialCommunityIcons name="video-outline" size={24} color="#FFFFFF" />
//                     <Text style={styles.pickVideoButtonText}>Choose from Gallery</Text>
//                   </>
//                 )}
//               </TouchableOpacity>

//               <Text style={styles.uploadHint}>
//                 Supported formats: MP4, MOV, AVI, MKV, WEBM
//               </Text>
//               <Text style={styles.uploadHint}>
//                 Max duration: 1 minute
//               </Text>
//             </View>
//           </View>
//         </Modal>

//         {/* Video View Modal */}
//         <Modal
//           visible={viewModalVisible}
//           animationType="fade"
//           transparent={true}
//           onRequestClose={() => setViewModalVisible(false)}
//         >
//           <View style={styles.viewModalOverlay}>
//             <TouchableOpacity 
//               style={styles.viewModalClose}
//               onPress={() => setViewModalVisible(false)}
//             >
//               <MaterialCommunityIcons name="close" size={28} color="#FFFFFF" />
//             </TouchableOpacity>
            
//             {selectedVideo && (
//               <>
//                 <View style={styles.videoPlayer}>
//                   <MaterialCommunityIcons name="play-circle" size={80} color="#FFFFFF" />
//                   <Text style={styles.videoPlayerText}>Video Player</Text>
//                   <Text style={styles.videoPlayerHint}>Tap to play</Text>
//                 </View>
                
//                 <View style={styles.videoDetailsPanel}>
//                   <Text style={styles.detailName}>{selectedVideo.name}</Text>
//                   <Text style={styles.detailText}>
//                     Size: {formatFileSize(selectedVideo.size)}
//                   </Text>
//                   <Text style={styles.detailText}>
//                     Duration: {formatDuration(selectedVideo.duration)}
//                   </Text>
//                   <Text style={styles.detailText}>
//                     Date: {selectedVideo.date}
//                   </Text>
//                   <Text style={styles.detailText}>
//                     Account ID: {selectedVideo.account}
//                   </Text>
//                 </View>
//               </>
//             )}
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
//   uploadButton: {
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
//   videoCard: {
//     flex: 1,
//     margin: 8,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     borderRadius: 16,
//     overflow: 'hidden',
//     maxWidth: (width - 48) / 2,
//   },
//   videoThumbnail: {
//     width: '100%',
//     height: 120,
//     backgroundColor: '#1a1a1a',
//     justifyContent: 'center',
//     alignItems: 'center',
//     position: 'relative',
//   },
//   thumbnailImage: {
//     width: '100%',
//     height: '100%',
//   },
//   videoPlaceholder: {
//     width: '100%',
//     height: '100%',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#2a2a2a',
//   },
//   durationBadge: {
//     position: 'absolute',
//     bottom: 8,
//     right: 8,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     paddingHorizontal: 6,
//     paddingVertical: 2,
//     borderRadius: 4,
//   },
//   durationText: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     fontWeight: '600',
//   },
//   playButton: {
//     position: 'absolute',
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   videoInfo: {
//     padding: 12,
//   },
//   videoName: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   videoDetails: {
//     color: '#CCCCCC',
//     fontSize: 12,
//   },
//   deleteButton: {
//     position: 'absolute',
//     top: 8,
//     right: 8,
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
//   uploadFirstButton: {
//     backgroundColor: '#007AFF',
//     paddingHorizontal: 24,
//     paddingVertical: 12,
//     borderRadius: 12,
//   },
//   uploadFirstButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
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
//     width: '85%',
//     maxWidth: 400,
//   },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 16,
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#001A33',
//   },
//   uploadInfo: {
//     color: '#007AFF',
//     fontSize: 14,
//     fontWeight: '500',
//     marginBottom: 16,
//     textAlign: 'center',
//   },
//   textInput: {
//     borderWidth: 1,
//     borderColor: '#DDDDDD',
//     borderRadius: 12,
//     padding: 16,
//     fontSize: 16,
//     marginBottom: 20,
//     backgroundColor: '#F8F9FA',
//   },
//   pickVideoButton: {
//     backgroundColor: '#FF3B30',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 12,
//   },
//   pickVideoButtonDisabled: {
//     backgroundColor: '#CCCCCC',
//   },
//   pickVideoButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//     marginLeft: 8,
//   },
//   uploadHint: {
//     color: '#666',
//     fontSize: 12,
//     textAlign: 'center',
//     marginBottom: 4,
//   },
//   viewModalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.9)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   viewModalClose: {
//     position: 'absolute',
//     top: 60,
//     right: 20,
//     zIndex: 10,
//     padding: 8,
//   },
//   videoPlayer: {
//     width: width * 0.9,
//     height: width * 0.6,
//     backgroundColor: '#1a1a1a',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderRadius: 12,
//     marginBottom: 20,
//   },
//   videoPlayerText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//     marginTop: 12,
//   },
//   videoPlayerHint: {
//     color: '#CCCCCC',
//     fontSize: 14,
//     marginTop: 4,
//   },
//   videoDetailsPanel: {
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     borderRadius: 12,
//     padding: 16,
//     width: width * 0.9,
//   },
//   detailName: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 8,
//   },
//   detailText: {
//     color: '#CCCCCC',
//     fontSize: 14,
//     marginBottom: 4,
//   },
//   uploadingOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   uploadingText: {
//     color: '#FFFFFF',
//     marginTop: 8,
//     fontSize: 12,
//   },
// });









// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import { AVPlaybackStatus, Video } from 'expo-av';
// import * as ImagePicker from 'expo-image-picker';
// import { router } from 'expo-router';
// import { useEffect, useRef, useState } from 'react';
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
// import { VideoItem, videosApi } from '../services/api';

// const { width } = Dimensions.get('window');

// export default function VideosScreen() {
//   const { userData } = useAuth();
//   const [videos, setVideos] = useState<VideoItem[]>([]);
//   const [uploadModalVisible, setUploadModalVisible] = useState(false);
//   const [videoName, setVideoName] = useState('');
//   const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
//   const [viewModalVisible, setViewModalVisible] = useState(false);
//   const [uploading, setUploading] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [videoStatus, setVideoStatus] = useState<AVPlaybackStatus | null>(null);

//   const videoRef = useRef<Video>(null);

//   // Get user ID from AuthContext
//   const userId = userData?.id;

//   // Load videos on component mount or when userId changes
//   useEffect(() => {
//     if (userId) {
//       loadVideos();
//     }
//   }, [userId]);
  
//   console.log(videos, 'videos');

//   const loadVideos = async () => {
//     if (!userId) {
//       Alert.alert('Error', 'User not authenticated');
//       setLoading(false);
//       return;
//     }

//     try {
//       setLoading(true);
//       const result = await videosApi.getVideos(userId);
      
//       if (result.success && result.data) {
//         setVideos(result.data);
//       } else {
//         Alert.alert('Error', result.message || 'Failed to load videos');
//       }
//     } catch (error) {
//       console.error('Load videos error:', error);
//       Alert.alert('Error', 'Failed to load videos');
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   const handleRefresh = () => {
//     setRefreshing(true);
//     loadVideos();
//   };

//   const handleBack = () => {
//     router.back();
//   };

//   const pickVideo = async () => {
//     try {
//       const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
//       if (status !== 'granted') {
//         Alert.alert('Permission required', 'Sorry, we need camera roll permissions to make this work!');
//         return;
//       }

//       const result = await ImagePicker.launchImageLibraryAsync({
//         mediaTypes: ImagePicker.MediaTypeOptions.Videos,
//         allowsEditing: true,
//         aspect: [16, 9],
//         quality: 0.8,
//         videoMaxDuration: 60, // 1 minute max
//       });

//       if (!result.canceled && result.assets[0]) {
//         await uploadVideo(result.assets[0]);
//       }
//     } catch (error) {
//       console.error('Error picking video:', error);
//       Alert.alert('Error', 'Failed to pick video');
//       setUploading(false);
//     }
//   };

//   const uploadVideo = async (asset: ImagePicker.ImagePickerAsset) => {
//     if (!userId) {
//       Alert.alert('Error', 'User not authenticated');
//       return;
//     }

//     try {
//       setUploading(true);

//       // Validate file type
//       const fileExtension = asset.uri.split('.').pop()?.toLowerCase() || '';
//       const allowedExtensions = ['mp4', 'mov', 'avi', 'mkv', 'webm'];
      
//       if (!allowedExtensions.includes(fileExtension)) {
//         Alert.alert('Invalid File Type', 'Please select a MP4, MOV, AVI, MKV, or WEBM video.');
//         setUploading(false);
//         return;
//       }

//       // Create FormData according to your API requirements
//       const formData = new FormData();
      
//       const fileName = videoName || `video_${Date.now()}.${fileExtension}`;
      
//       // Append file with proper MIME type
//       const mimeType = fileExtension === 'mp4' 
//         ? 'video/mp4' 
//         : fileExtension === 'mov'
//         ? 'video/quicktime'
//         : fileExtension === 'avi'
//         ? 'video/x-msvideo'
//         : fileExtension === 'mkv'
//         ? 'video/x-matroska'
//         : 'video/webm';

//       formData.append('file', {
//         uri: asset.uri,
//         type: mimeType,
//         name: fileName,
//       } as any);
      
//       // Append account ID and media type as 2 for videos
//       formData.append('account', userId.toString());
//       formData.append('media_type', '2');

//       console.log('Uploading video for account:', userId);
//       console.log('File details:', { fileName, fileExtension, mimeType });
      
//       const result = await videosApi.uploadVideo(formData);
//       console.log('Upload result:', result);  

//       if (result.success) {
//         Alert.alert('Success', 'Video uploaded successfully!');
//         setUploadModalVisible(false);
//         setVideoName('');
//         // Reload videos to show the new one
//         loadVideos();
//       } else {
//         Alert.alert('Upload Failed', result.message || 'Please try again');
//       }
//     } catch (error) {
//       console.error('Upload error:', error);
//       Alert.alert('Error', 'Failed to upload video');
//     } finally {
//       setUploading(false);
//     }
//   };

//   const deleteVideo = async (id: string) => {
//     Alert.alert(
//       'Delete Video',
//       'Are you sure you want to delete this video?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               const result = await videosApi.deleteVideo(id);
              
//               if (result.success) {
//                 setVideos(prev => prev.filter(video => video.id !== id));
//                 Alert.alert('Success', 'Video deleted successfully');
//               } else {
//                 Alert.alert('Error', result.message || 'Failed to delete video');
//               }
//             } catch (error) {
//               console.error('Delete error:', error);
//               Alert.alert('Error', 'Failed to delete video');
//             }
//           }
//         }
//       ]
//     );
//   };

//   const viewVideo = (video: VideoItem) => {
//     setSelectedVideo(video);
//     setViewModalVisible(true);
//     setIsPlaying(false);
//   };

//   const playVideo = async () => {
//     if (videoRef.current) {
//       if (isPlaying) {
//         await videoRef.current.pauseAsync();
//         setIsPlaying(false);
//       } else {
//         await videoRef.current.playAsync();
//         setIsPlaying(true);
//       }
//     }
//   };

//   const handlePlaybackStatusUpdate = (status: AVPlaybackStatus) => {
//     setVideoStatus(status);
//     if (status.isLoaded) {
//       setIsPlaying(status.isPlaying);
//       if (status.didJustFinish) {
//         setIsPlaying(false);
//       }
//     }
//   };

//   const closeVideoModal = async () => {
//     if (videoRef.current) {
//       await videoRef.current.stopAsync();
//       setIsPlaying(false);
//     }
//     setViewModalVisible(false);
//     setSelectedVideo(null);
//   };

//   const formatFileSize = (bytes: number) => {
//     if (bytes === 0) return '0 Bytes';
//     const k = 1024;
//     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(k));
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
//   };

//   const formatDuration = (seconds: number) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = Math.floor(seconds % 60);
//     return `${mins}:${secs.toString().padStart(2, '0')}`;
//   };

//   const formatVideoTime = (milliseconds: number) => {
//     const totalSeconds = Math.floor(milliseconds / 1000);
//     const mins = Math.floor(totalSeconds / 60);
//     const secs = Math.floor(totalSeconds % 60);
//     return `${mins}:${secs.toString().padStart(2, '0')}`;
//   };

//   const VideoCard = ({ item }: { item: VideoItem }) => (
//     <View style={styles.videoCard}>
//       <TouchableOpacity onPress={() => viewVideo(item)}>
//         <View style={styles.videoThumbnail}>
//           {item.thumbnail ? (
//             <Image source={{ uri: `https://viewsync.cloud/${item.thumbnail}` }} style={styles.thumbnailImage} />
//           ) : (
//             <View style={styles.videoPlaceholder}>
//               <MaterialCommunityIcons name="play-circle" size={40} color="#FFFFFF" />
//             </View>
//           )}
//           <View style={styles.durationBadge}>
//             <Text style={styles.durationText}>
//               {formatDuration(item.duration)}
//             </Text>
//           </View>
//           <View style={styles.playButton}>
//             <MaterialCommunityIcons name="play" size={24} color="#FFFFFF" />
//           </View>
//         </View>
//         {uploading && item.id === 'uploading' && (
//           <View style={styles.uploadingOverlay}>
//             <ActivityIndicator size="large" color="#FFFFFF" />
//             <Text style={styles.uploadingText}>Uploading...</Text>
//           </View>
//         )}
//       </TouchableOpacity>
      
//       <View style={styles.videoInfo}>
//         <Text style={styles.videoName} numberOfLines={1}>{item.name}</Text>
//         <Text style={styles.videoDetails}>
//           {formatFileSize(item.size)} • {item.date}
//         </Text>
//       </View>
      
//       <TouchableOpacity 
//         style={styles.deleteButton}
//         onPress={() => deleteVideo(item.id)}
//       >
//         <MaterialCommunityIcons name="delete-outline" size={20} color="#FF3B30" />
//       </TouchableOpacity>
//     </View>
//   );

//   const EmptyState = () => (
//     <View style={styles.emptyState}>
//       <MaterialCommunityIcons name="video" size={80} color="#CCCCCC" />
//       <Text style={styles.emptyStateTitle}>No Videos Yet</Text>
//       <Text style={styles.emptyStateText}>
//         Upload your first video to get started
//       </Text>
//       <TouchableOpacity 
//         style={styles.uploadFirstButton}
//         onPress={() => setUploadModalVisible(true)}
//       >
//         <Text style={styles.uploadFirstButtonText}>Upload Video</Text>
//       </TouchableOpacity>
//     </View>
//   );

//   const LoadingState = () => (
//     <View style={styles.loadingState}>
//       <ActivityIndicator size="large" color="#007AFF" />
//       <Text style={styles.loadingText}>Loading videos...</Text>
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
//           <Text style={styles.headerTitle}>Videos</Text>
//           <TouchableOpacity 
//             style={styles.uploadButton}
//             onPress={() => setUploadModalVisible(true)}
//           >
//             <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
//           </TouchableOpacity>
//         </View>

//         {/* User Info */}
//         <View style={styles.userInfo}>
//           <Text style={styles.userInfoText}>
//             Uploading as: {userData?.name} (ID: {userId})
//           </Text>
//         </View>

//         {/* Stats Bar */}
//         {videos.length > 0 && (
//           <View style={styles.statsBar}>
//             <Text style={styles.statsText}>
//               {videos.length} {videos.length === 1 ? 'Video' : 'Videos'}
//             </Text>
//             <Text style={styles.statsText}>
//               Total Size: {formatFileSize(videos.reduce((acc, video) => acc + video.size, 0))}
//             </Text>
//           </View>
//         )}

//         {/* Videos Grid */}
//         {loading ? (
//           <LoadingState />
//         ) : (
//           <FlatList
//             data={videos}
//             renderItem={VideoCard}
//             keyExtractor={item => item.id}
//             numColumns={2}
//             contentContainerStyle={styles.listContent}
//             ListEmptyComponent={EmptyState}
//             showsVerticalScrollIndicator={false}
//             refreshing={refreshing}
//             onRefresh={handleRefresh}
//           />
//         )}

//         {/* Upload Modal */}
//         <Modal
//           visible={uploadModalVisible}
//           animationType="slide"
//           transparent={true}
//           onRequestClose={() => setUploadModalVisible(false)}
//         >
//           <View style={styles.modalOverlay}>
//             <View style={styles.modalContent}>
//               <View style={styles.modalHeader}>
//                 <Text style={styles.modalTitle}>Upload Video</Text>
//                 <TouchableOpacity onPress={() => setUploadModalVisible(false)}>
//                   <MaterialCommunityIcons name="close" size={24} color="#001A33" />
//                 </TouchableOpacity>
//               </View>

//               <Text style={styles.uploadInfo}>
//                 Account: {userData?.name} (ID: {userId})
//               </Text>

//               <TextInput
//                 style={styles.textInput}
//                 placeholder="Video name (optional)"
//                 value={videoName}
//                 onChangeText={setVideoName}
//                 placeholderTextColor="#999"
//               />

//               <TouchableOpacity 
//                 style={[styles.pickVideoButton, uploading && styles.pickVideoButtonDisabled]}
//                 onPress={pickVideo}
//                 disabled={uploading}
//               >
//                 {uploading ? (
//                   <ActivityIndicator color="#FFFFFF" />
//                 ) : (
//                   <>
//                     <MaterialCommunityIcons name="video-outline" size={24} color="#FFFFFF" />
//                     <Text style={styles.pickVideoButtonText}>Choose from Gallery</Text>
//                   </>
//                 )}
//               </TouchableOpacity>

//               <Text style={styles.uploadHint}>
//                 Supported formats: MP4, MOV, AVI, MKV, WEBM
//               </Text>
//               <Text style={styles.uploadHint}>
//                 Max duration: 1 minute
//               </Text>
//             </View>
//           </View>
//         </Modal>

//         {/* Video View Modal */}
//         <Modal
//           visible={viewModalVisible}
//           animationType="fade"
//           transparent={true}
//           onRequestClose={closeVideoModal}
//         >
//           <View style={styles.viewModalOverlay}>
//             <TouchableOpacity 
//               style={styles.viewModalClose}
//               onPress={closeVideoModal}
//             >
//               <MaterialCommunityIcons name="close" size={28} color="#FFFFFF" />
//             </TouchableOpacity>
            
//             {selectedVideo && (
//               <View style={styles.videoContainer}>
//                 <Video
//                   ref={videoRef}
//                   style={styles.videoPlayer}
//                   source={{
//                     uri: `https://viewsync.cloud/${selectedVideo.uri}`,
//                   }}
//                   useNativeControls={false}
//                   resizeMode="contain"
//                   isLooping={false}
//                   onPlaybackStatusUpdate={handlePlaybackStatusUpdate}
//                 />
                
//                 {/* Custom Video Controls */}
//                 <View style={styles.videoControls}>
//                   <TouchableOpacity style={styles.controlButton} onPress={playVideo}>
//                     <MaterialCommunityIcons 
//                       name={isPlaying ? "pause" : "play"} 
//                       size={32} 
//                       color="#FFFFFF" 
//                     />
//                   </TouchableOpacity>
                  
//                   <View style={styles.progressContainer}>
//                     <Text style={styles.timeText}>
//                       {videoStatus?.isLoaded ? formatVideoTime(videoStatus.positionMillis) : '0:00'}
//                     </Text>
//                     <View style={styles.progressBar}>
//                       <View 
//                         style={[
//                           styles.progressFill,
//                           {
//                             width: videoStatus?.isLoaded 
//                               ? `${(videoStatus.positionMillis / videoStatus.durationMillis!) * 100}%`
//                               : '0%'
//                           }
//                         ]} 
//                       />
//                     </View>
//                     <Text style={styles.timeText}>
//                       {videoStatus?.isLoaded ? formatVideoTime(videoStatus.durationMillis!) : formatDuration(selectedVideo.duration)}
//                     </Text>
//                   </View>
//                 </View>
                
//                 <View style={styles.videoDetailsPanel}>
//                   <Text style={styles.detailName}>{selectedVideo.name}</Text>
//                   <Text style={styles.detailText}>
//                     Size: {formatFileSize(selectedVideo.size)}
//                   </Text>
//                   <Text style={styles.detailText}>
//                     Duration: {formatDuration(selectedVideo.duration)}
//                   </Text>
//                   <Text style={styles.detailText}>
//                     Date: {selectedVideo.date}
//                   </Text>
//                   <Text style={styles.detailText}>
//                     Account ID: {selectedVideo.account}
//                   </Text>
//                 </View>
//               </View>
//             )}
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
//   uploadButton: {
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
//   videoCard: {
//     flex: 1,
//     margin: 8,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     borderRadius: 16,
//     overflow: 'hidden',
//     maxWidth: (width - 48) / 2,
//   },
//   videoThumbnail: {
//     width: '100%',
//     height: 120,
//     backgroundColor: '#1a1a1a',
//     justifyContent: 'center',
//     alignItems: 'center',
//     position: 'relative',
//   },
//   thumbnailImage: {
//     width: '100%',
//     height: '100%',
//   },
//   videoPlaceholder: {
//     width: '100%',
//     height: '100%',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#2a2a2a',
//   },
//   durationBadge: {
//     position: 'absolute',
//     bottom: 8,
//     right: 8,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     paddingHorizontal: 6,
//     paddingVertical: 2,
//     borderRadius: 4,
//   },
//   durationText: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     fontWeight: '600',
//   },
//   playButton: {
//     position: 'absolute',
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   videoInfo: {
//     padding: 12,
//   },
//   videoName: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   videoDetails: {
//     color: '#CCCCCC',
//     fontSize: 12,
//   },
//   deleteButton: {
//     position: 'absolute',
//     top: 8,
//     right: 8,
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
//   uploadFirstButton: {
//     backgroundColor: '#007AFF',
//     paddingHorizontal: 24,
//     paddingVertical: 12,
//     borderRadius: 12,
//   },
//   uploadFirstButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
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
//     width: '85%',
//     maxWidth: 400,
//   },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 16,
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#001A33',
//   },
//   uploadInfo: {
//     color: '#007AFF',
//     fontSize: 14,
//     fontWeight: '500',
//     marginBottom: 16,
//     textAlign: 'center',
//   },
//   textInput: {
//     borderWidth: 1,
//     borderColor: '#DDDDDD',
//     borderRadius: 12,
//     padding: 16,
//     fontSize: 16,
//     marginBottom: 20,
//     backgroundColor: '#F8F9FA',
//   },
//   pickVideoButton: {
//     backgroundColor: '#FF3B30',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 12,
//   },
//   pickVideoButtonDisabled: {
//     backgroundColor: '#CCCCCC',
//   },
//   pickVideoButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//     marginLeft: 8,
//   },
//   uploadHint: {
//     color: '#666',
//     fontSize: 12,
//     textAlign: 'center',
//     marginBottom: 4,
//   },
//   viewModalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.9)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   viewModalClose: {
//     position: 'absolute',
//     top: 60,
//     right: 20,
//     zIndex: 10,
//     padding: 8,
//   },
//   videoContainer: {
//     width: width * 0.95,
//     maxWidth: 500,
//   },
//   videoPlayer: {
//     width: '100%',
//     height: width * 0.6,
//     backgroundColor: '#000000',
//     borderRadius: 12,
//   },
//   videoControls: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     padding: 16,
//     borderBottomLeftRadius: 12,
//     borderBottomRightRadius: 12,
//   },
//   controlButton: {
//     padding: 8,
//     marginRight: 16,
//   },
//   progressContainer: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   progressBar: {
//     flex: 1,
//     height: 4,
//     backgroundColor: 'rgba(255,255,255,0.3)',
//     borderRadius: 2,
//     marginHorizontal: 12,
//     overflow: 'hidden',
//   },
//   progressFill: {
//     height: '100%',
//     backgroundColor: '#007AFF',
//     borderRadius: 2,
//   },
//   timeText: {
//     color: '#FFFFFF',
//     fontSize: 12,
//     fontWeight: '500',
//     minWidth: 40,
//     textAlign: 'center',
//   },
//   videoDetailsPanel: {
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     borderRadius: 12,
//     padding: 16,
//     marginTop: 12,
//   },
//   detailName: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 8,
//   },
//   detailText: {
//     color: '#CCCCCC',
//     fontSize: 14,
//     marginBottom: 4,
//   },
//   uploadingOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   uploadingText: {
//     color: '#FFFFFF',
//     marginTop: 8,
//     fontSize: 12,
//   },
// });



















// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import { ResizeMode, Video } from 'expo-av';

// import * as ImagePicker from 'expo-image-picker';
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
// import { VideoItem, videosApi } from '../services/api';

// const { width } = Dimensions.get('window');

// export default function VideosScreen() {
//   const { userData, logout } = useAuth();
//   const [videos, setVideos] = useState<VideoItem[]>([]);
//   const [uploadModalVisible, setUploadModalVisible] = useState(false);
//   const [videoName, setVideoName] = useState('');
//   const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
//   const [viewModalVisible, setViewModalVisible] = useState(false);
//   const [uploading, setUploading] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [videoRef, setVideoRef] = useState<Video | null>(null);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [videoStatus, setVideoStatus] = useState<any>({});

//   // Get user ID from AuthContext
//   const accountId = userData?.account_id || userData?.id;

//   // Load videos on component mount or when accountId changes
//   useEffect(() => {
//     if (accountId) {
//       loadVideos();
//     }
//   }, [accountId]);
  
//   console.log('Videos (media_type 6 only):', videos);
//   console.log('Account ID:', accountId);

//   const loadVideos = async () => {
//     if (!accountId) {
//       Alert.alert('Error', 'User account not found');
//       setLoading(false);
//       return;
//     }

//     try {
//       setLoading(true);
//       const result = await videosApi.getVideos(accountId);
      
//       if (result.success && result.data) {
//         setVideos(result.data);
//         console.log(`Loaded ${result.data.length} videos with media_type 6`);
//       } else {
//         if (result.shouldLogout) {
//           Alert.alert('Session Expired', 'Please login again');
//           logout();
//         } else {
//           Alert.alert('Error', result.message || 'Failed to load videos');
//         }
//       }
//     } catch (error) {
//       console.error('Load videos error:', error);
//       Alert.alert('Error', 'Failed to load videos');
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   const handleRefresh = () => {
//     setRefreshing(true);
//     loadVideos();
//   };

//   const handleBack = () => {
//     router.back();
//   };

//   const pickVideo = async () => {
//     try {
//       const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
//       if (status !== 'granted') {
//         Alert.alert('Permission required', 'Sorry, we need camera roll permissions to make this work!');
//         return;
//       }

//       const result = await ImagePicker.launchImageLibraryAsync({
//         mediaTypes: ImagePicker.MediaTypeOptions.Videos,
//         allowsEditing: true,
//         aspect: [16, 9],
//         quality: 0.8,
//         videoMaxDuration: 60, // 1 minute max
//       });

//       if (!result.canceled && result.assets[0]) {
//         await uploadVideo(result.assets[0]);
//       }
//     } catch (error) {
//       console.error('Error picking video:', error);
//       Alert.alert('Error', 'Failed to pick video');
//       setUploading(false);
//     }
//   };

//   const uploadVideo = async (asset: ImagePicker.ImagePickerAsset) => {
//     if (!accountId) {
//       Alert.alert('Error', 'User account not found');
//       return;
//     }

//     try {
//       setUploading(true);

//       // Validate file type
//       const fileExtension = asset.uri.split('.').pop()?.toLowerCase() || '';
//       const allowedExtensions = ['mp4', 'mov', 'avi', 'wmv', 'flv', 'webm'];
      
//       if (!allowedExtensions.includes(fileExtension)) {
//         Alert.alert('Invalid File Type', 'Please select a MP4, MOV, AVI, WMV, FLV, or WEBM video.');
//         setUploading(false);
//         return;
//       }

//       // Create FormData according to your API requirements
//       const formData = new FormData();
      
//       const fileName = videoName || `video_${Date.now()}.${fileExtension}`;
      
//       // Get MIME type based on extension
//       const mimeTypes = {
//         'mp4': 'video/mp4',
//         'mov': 'video/quicktime',
//         'avi': 'video/x-msvideo',
//         'wmv': 'video/x-ms-wmv',
//         'flv': 'video/x-flv',
//         'webm': 'video/webm'
//       };

//       const mimeType = mimeTypes[fileExtension] || 'video/mp4';

//       // Append file with proper MIME type
//       formData.append('file', {
//         uri: asset.uri,
//         type: mimeType,
//         name: fileName,
//       } as any);
      
//       // Append account ID and media type as 6 for videos
//       formData.append('account', accountId.toString());
//       formData.append('media_type', '6'); // Set to 6 for videos

//       console.log('Uploading video for account:', accountId);
//       console.log('File details:', { fileName, fileExtension, mimeType, media_type: 6 });
      
//       const result = await videosApi.uploadVideo(formData);
//       console.log('Upload result:', result);  

//       if (result.success) {
//         Alert.alert('Success', 'Video uploaded successfully!');
//         setUploadModalVisible(false);
//         setVideoName('');
//         // Reload videos to show the new one
//         loadVideos();
//       } else {
//         if (result.shouldLogout) {
//           Alert.alert('Session Expired', 'Please login again');
//           logout();
//         } else {
//           Alert.alert('Upload Failed', result.message || 'Please try again');
//         }
//       }
//     } catch (error) {
//       console.error('Upload error:', error);
//       Alert.alert('Error', 'Failed to upload video');
//     } finally {
//       setUploading(false);
//     }
//   };

//   const deleteVideo = async (id: string) => {
//     Alert.alert(
//       'Delete Video',
//       'Are you sure you want to delete this video?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               const result = await videosApi.deleteVideo(id);
              
//               if (result.success) {
//                 setVideos(prev => prev.filter(video => video.id !== id));
//                 Alert.alert('Success', 'Video deleted successfully');
//               } else {
//                 if (result.shouldLogout) {
//                   Alert.alert('Session Expired', 'Please login again');
//                   logout();
//                 } else {
//                   Alert.alert('Error', result.message || 'Failed to delete video');
//                 }
//               }
//             } catch (error) {
//               console.error('Delete error:', error);
//               Alert.alert('Error', 'Failed to delete video');
//             }
//           }
//         }
//       ]
//     );
//   };

//   const viewVideo = (video: VideoItem) => {
//     setSelectedVideo(video);
//     setViewModalVisible(true);
//     setIsPlaying(false);
//   };

//   const playVideo = async () => {
//     if (videoRef) {
//       if (isPlaying) {
//         await videoRef.pauseAsync();
//         setIsPlaying(false);
//       } else {
//         await videoRef.playAsync();
//         setIsPlaying(true);
//       }
//     }
//   };

//   const handlePlaybackStatusUpdate = (status: any) => {
//     setVideoStatus(status);
//     if (status.didJustFinish) {
//       setIsPlaying(false);
//     }
//   };

//   const closeVideoModal = async () => {
//     if (videoRef) {
//       await videoRef.stopAsync();
//       setVideoRef(null);
//     }
//     setIsPlaying(false);
//     setViewModalVisible(false);
//     setSelectedVideo(null);
//   };

//   const formatFileSize = (bytes: number) => {
//     if (bytes === 0) return '0 Bytes';
//     const k = 1024;
//     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(k));
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
//   };

//   const formatDuration = (seconds: number) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = Math.floor(seconds % 60);
//     return `${mins}:${secs.toString().padStart(2, '0')}`;
//   };

//   const formatVideoTime = (milliseconds: number) => {
//     const seconds = Math.floor(milliseconds / 1000);
//     const mins = Math.floor(seconds / 60);
//     const secs = Math.floor(seconds % 60);
//     return `${mins}:${secs.toString().padStart(2, '0')}`;
//   };

//   const getVideoUrl = (uri: string) => {
//     if (uri.startsWith('http')) {
//       return uri;
//     }
//     // If it's a relative path, construct the full URL
//     return `https://viewsync.cloud${uri}`;
//   };

//   const VideoCard = ({ item }: { item: VideoItem }) => (
//     <View style={styles.videoCard}>
//       <TouchableOpacity onPress={() => viewVideo(item)}>
//         <View style={styles.videoThumbnail}>
//           {item.thumbnail ? (
//             <Image source={{ uri: getVideoUrl(item.thumbnail) }} style={styles.thumbnailImage} />
//           ) : (
//             <View style={styles.videoPlaceholder}>
//               <MaterialCommunityIcons name="play-circle" size={40} color="#FFFFFF" />
//             </View>
//           )}
//           <View style={styles.durationBadge}>
//             <Text style={styles.durationText}>
//               {formatDuration(item.duration)}
//             </Text>
//           </View>
//           <View style={styles.playButton}>
//             <MaterialCommunityIcons name="play" size={24} color="#FFFFFF" />
//           </View>
//         </View>
//       </TouchableOpacity>
      
//       <View style={styles.videoInfo}>
//         <Text style={styles.videoName} numberOfLines={1}>{item.name}</Text>
//         <Text style={styles.videoDetails}>
//           {formatFileSize(item.size)} 
//         </Text>
//         {/* <Text style={styles.mediaTypeBadge}>
//           Media Type: {item.media_type}
//         </Text> */}
//       </View>
      
//       <TouchableOpacity 
//         style={styles.deleteButton}
//         onPress={() => deleteVideo(item.id)}
//       >
//         <MaterialCommunityIcons name="delete-outline" size={20} color="#FF3B30" />
//       </TouchableOpacity>
//     </View>
//   );

//   const EmptyState = () => (
//     <View style={styles.emptyState}>
//       <MaterialCommunityIcons name="video" size={80} color="#CCCCCC" />
//       <Text style={styles.emptyStateTitle}>No Videos Yet</Text>
//       <Text style={styles.emptyStateText}>
//         Upload your first video to get started
//       </Text>
//       <Text style={styles.emptyStateSubText}>
//         Only videos with media type 6 will be shown here
//       </Text>
//       <TouchableOpacity 
//         style={styles.uploadFirstButton}
//         onPress={() => setUploadModalVisible(true)}
//       >
//         <Text style={styles.uploadFirstButtonText}>Upload Video</Text>
//       </TouchableOpacity>
//     </View>
//   );

//   const LoadingState = () => (
//     <View style={styles.loadingState}>
//       <ActivityIndicator size="large" color="#007AFF" />
//       <Text style={styles.loadingText}>Loading videos...</Text>
//       <Text style={styles.loadingSubText}>Filtering media type 6</Text>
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
//           <Text style={styles.headerTitle}>Videos</Text>
//           <TouchableOpacity 
//             style={styles.uploadButton}
//             onPress={() => setUploadModalVisible(true)}
//           >
//             <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
//           </TouchableOpacity>
//         </View>

//         {/* User Info */}
//         <View style={styles.userInfo}>
//           <Text style={styles.userInfoText}>
//             Uploading as: {userData?.name}
//              {/* (Account ID: {accountId}) */}
//           </Text>
//           {/* <Text style={styles.mediaTypeInfo}>
//             Showing only media type 6 videos
//           </Text> */}
//         </View>

//         {/* Stats Bar */}
//         {videos.length > 0 && (
//           <View style={styles.statsBar}>
//             <Text style={styles.statsText}>
//               {videos.length} {videos.length === 1 ? 'Video' : 'Videos'} (Type 6)
//             </Text>
//             <Text style={styles.statsText}>
//               Total Size: {formatFileSize(videos.reduce((acc, video) => acc + video.size, 0))}
//             </Text>
//           </View>
//         )}

//         {/* Videos Grid */}
//         {loading ? (
//           <LoadingState />
//         ) : (
//           <FlatList
//             data={videos}
//             renderItem={VideoCard}
//             keyExtractor={item => item.id}
//             numColumns={2}
//             contentContainerStyle={styles.listContent}
//             ListEmptyComponent={EmptyState}
//             showsVerticalScrollIndicator={false}
//             refreshing={refreshing}
//             onRefresh={handleRefresh}
//           />
//         )}

//         {/* Upload Modal */}
//         <Modal
//           visible={uploadModalVisible}
//           animationType="slide"
//           transparent={true}
//           onRequestClose={() => setUploadModalVisible(false)}
//         >
//           <View style={styles.modalOverlay}>
//             <View style={styles.modalContent}>
//               <View style={styles.modalHeader}>
//                 <Text style={styles.modalTitle}>Upload Video</Text>
//                 <TouchableOpacity onPress={() => setUploadModalVisible(false)}>
//                   <MaterialCommunityIcons name="close" size={24} color="#001A33" />
//                 </TouchableOpacity>
//               </View>

//               <Text style={styles.uploadInfo}>
//                 Account: {userData?.name} (ID: {accountId})
//               </Text>
//               <Text style={styles.mediaTypeNotice}>
//                 Video will be saved as media type 6
//               </Text>

//               <TextInput
//                 style={styles.textInput}
//                 placeholder="Video name (optional)"
//                 value={videoName}
//                 onChangeText={setVideoName}
//                 placeholderTextColor="#999"
//               />

//               <TouchableOpacity 
//                 style={[styles.pickVideoButton, uploading && styles.pickVideoButtonDisabled]}
//                 onPress={pickVideo}
//                 disabled={uploading}
//               >
//                 {uploading ? (
//                   <ActivityIndicator color="#FFFFFF" />
//                 ) : (
//                   <>
//                     <MaterialCommunityIcons name="video-outline" size={24} color="#FFFFFF" />
//                     <Text style={styles.pickVideoButtonText}>Choose from Gallery</Text>
//                   </>
//                 )}
//               </TouchableOpacity>

//               <Text style={styles.uploadHint}>
//                 Supported formats: MP4, MOV, AVI, WMV, FLV, WEBM
//               </Text>
//               <Text style={styles.uploadHint}>
//                 Max duration: 1 minute • Media Type: 6
//               </Text>
//             </View>
//           </View>
//         </Modal>

//         {/* Video Player Modal */}
//         <Modal
//           visible={viewModalVisible}
//           animationType="fade"
//           transparent={true}
//           onRequestClose={closeVideoModal}
//           statusBarTranslucent={true}
//         >
//           <View style={styles.viewModalOverlay}>
//             {/* Close Button */}
//             <TouchableOpacity 
//               style={styles.viewModalClose}
//               onPress={closeVideoModal}
//             >
//               <MaterialCommunityIcons name="close" size={28} color="#FFFFFF" />
//             </TouchableOpacity>

//             {/* Video Player */}
//             {selectedVideo && (
//               <View style={styles.videoPlayerContainer}>
//                 <Video
//                   ref={setVideoRef}
//                   style={styles.videoPlayer}
//                   source={{
//                     uri: getVideoUrl(selectedVideo.uri),
//                   }}
//                   useNativeControls
//                   resizeMode={ResizeMode.CONTAIN}
//                   isLooping={false}
//                   onPlaybackStatusUpdate={handlePlaybackStatusUpdate}
//                 />
                
//                 {/* Custom Play/Pause Button (optional) */}
//                 <TouchableOpacity 
//                   style={styles.customPlayButton}
//                   onPress={playVideo}
//                 >
//                   <MaterialCommunityIcons 
//                     name={isPlaying ? "pause" : "play"} 
//                     size={40} 
//                     color="#FFFFFF" 
//                   />
//                 </TouchableOpacity>

//                 {/* Video Details */}
//                 <View style={styles.videoDetailsPanel}>
//                   <Text style={styles.detailName}>{selectedVideo.name}</Text>
                  
//                   {/* Progress Bar */}
//                   {videoStatus.positionMillis !== undefined && videoStatus.durationMillis !== undefined && (
//                     <View style={styles.progressContainer}>
//                       <View style={styles.progressBar}>
//                         <View 
//                           style={[
//                             styles.progressFill,
//                             { 
//                               width: `${(videoStatus.positionMillis / videoStatus.durationMillis) * 100}%` 
//                             }
//                           ]} 
//                         />
//                       </View>
//                       <View style={styles.timeContainer}>
//                         <Text style={styles.timeText}>
//                           {formatVideoTime(videoStatus.positionMillis)}
//                         </Text>
//                         <Text style={styles.timeText}>
//                           {formatVideoTime(videoStatus.durationMillis)}
//                         </Text>
//                       </View>
//                     </View>
//                   )}

//                   <View style={styles.detailsGrid}>
//                     <View style={styles.detailRow}>
//                       <MaterialCommunityIcons name="harddisk" size={16} color="#CCCCCC" />
//                       <Text style={styles.detailText}>
//                         Size: {formatFileSize(selectedVideo.size)}
//                       </Text>
//                     </View>
//                     <View style={styles.detailRow}>
//                       <MaterialCommunityIcons name="clock-outline" size={16} color="#CCCCCC" />
//                       <Text style={styles.detailText}>
//                         Duration: {formatDuration(selectedVideo.duration)}
//                       </Text>
//                     </View>
//                     <View style={styles.detailRow}>
//                       <MaterialCommunityIcons name="calendar" size={16} color="#CCCCCC" />
//                       <Text style={styles.detailText}>
//                         Date: {selectedVideo.date}
//                       </Text>
//                     </View>
//                     <View style={styles.detailRow}>
//                       <MaterialCommunityIcons name="account" size={16} color="#CCCCCC" />
//                       <Text style={styles.detailText}>
//                         Account ID: {selectedVideo.account}
//                       </Text>
//                     </View>
//                     <View style={styles.detailRow}>
//                       <MaterialCommunityIcons name="type" size={16} color="#CCCCCC" />
//                       <Text style={styles.detailText}>
//                         Media Type: {selectedVideo.media_type}
//                       </Text>
//                     </View>
//                   </View>
//                 </View>
//               </View>
//             )}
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
//   uploadButton: {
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
//   mediaTypeInfo: {
//     color: '#FF9500',
//     fontSize: 11,
//     textAlign: 'center',
//     fontWeight: '500',
//     marginTop: 2,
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
//   videoCard: {
//     flex: 1,
//     margin: 8,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     borderRadius: 16,
//     overflow: 'hidden',
//     maxWidth: (width - 48) / 2,
//   },
//   videoThumbnail: {
//     width: '100%',
//     height: 120,
//     backgroundColor: '#1a1a1a',
//     justifyContent: 'center',
//     alignItems: 'center',
//     position: 'relative',
//   },
//   thumbnailImage: {
//     width: '100%',
//     height: '100%',
//   },
//   videoPlaceholder: {
//     width: '100%',
//     height: '100%',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#2a2a2a',
//   },
//   durationBadge: {
//     position: 'absolute',
//     bottom: 8,
//     right: 8,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     paddingHorizontal: 6,
//     paddingVertical: 2,
//     borderRadius: 4,
//   },
//   durationText: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     fontWeight: '600',
//   },
//   playButton: {
//     position: 'absolute',
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   videoInfo: {
//     padding: 12,
//   },
//   videoName: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   videoDetails: {
//     color: '#CCCCCC',
//     fontSize: 12,
//     marginBottom: 2,
//   },
//   mediaTypeBadge: {
//     color: '#FF9500',
//     fontSize: 10,
//     fontWeight: '500',
//   },
//   deleteButton: {
//     position: 'absolute',
//     top: 8,
//     right: 8,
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
//     marginBottom: 8,
//   },
//   emptyStateSubText: {
//     color: '#FF9500',
//     fontSize: 12,
//     textAlign: 'center',
//     marginBottom: 20,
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
//   loadingSubText: {
//     color: '#FF9500',
//     marginTop: 4,
//     fontSize: 12,
//   },
//   uploadFirstButton: {
//     backgroundColor: '#007AFF',
//     paddingHorizontal: 24,
//     paddingVertical: 12,
//     borderRadius: 12,
//   },
//   uploadFirstButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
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
//     width: '85%',
//     maxWidth: 400,
//   },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 16,
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#001A33',
//   },
//   uploadInfo: {
//     color: '#007AFF',
//     fontSize: 14,
//     fontWeight: '500',
//     marginBottom: 4,
//     textAlign: 'center',
//   },
//   mediaTypeNotice: {
//     color: '#FF9500',
//     fontSize: 12,
//     fontWeight: '500',
//     marginBottom: 16,
//     textAlign: 'center',
//   },
//   textInput: {
//     borderWidth: 1,
//     borderColor: '#DDDDDD',
//     borderRadius: 12,
//     padding: 16,
//     fontSize: 16,
//     marginBottom: 20,
//     backgroundColor: '#F8F9FA',
//   },
//   pickVideoButton: {
//     backgroundColor: '#FF3B30',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 12,
//   },
//   pickVideoButtonDisabled: {
//     backgroundColor: '#CCCCCC',
//   },
//   pickVideoButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//     marginLeft: 8,
//   },
//   uploadHint: {
//     color: '#666',
//     fontSize: 12,
//     textAlign: 'center',
//     marginBottom: 4,
//   },
//   viewModalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.95)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   viewModalClose: {
//     position: 'absolute',
//     top: 50,
//     right: 20,
//     zIndex: 10,
//     padding: 12,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     borderRadius: 20,
//   },
//   videoPlayerContainer: {
//     width: width * 0.95,
//     maxWidth: 500,
//     backgroundColor: '#000000',
//     borderRadius: 12,
//     overflow: 'hidden',
//   },
//   videoPlayer: {
//     width: '100%',
//     height: width * 0.6,
//     backgroundColor: '#000000',
//   },
//   customPlayButton: {
//     position: 'absolute',
//     top: '50%',
//     left: '50%',
//     marginLeft: -30,
//     marginTop: -30,
//     backgroundColor: 'rgba(0,0,0,0.6)',
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   videoDetailsPanel: {
//     backgroundColor: 'rgba(0,0,0,0.8)',
//     padding: 16,
//   },
//   detailName: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 12,
//     textAlign: 'center',
//   },
//   progressContainer: {
//     marginBottom: 12,
//   },
//   progressBar: {
//     height: 4,
//     backgroundColor: 'rgba(255,255,255,0.3)',
//     borderRadius: 2,
//     overflow: 'hidden',
//   },
//   progressFill: {
//     height: '100%',
//     backgroundColor: '#007AFF',
//   },
//   timeContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 4,
//   },
//   timeText: {
//     color: '#CCCCCC',
//     fontSize: 12,
//   },
//   detailsGrid: {
//     gap: 8,
//   },
//   detailRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   detailText: {
//     color: '#CCCCCC',
//     fontSize: 14,
//   },
// });



















// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import * as ImagePicker from 'expo-image-picker';
// import { router } from 'expo-router';
// import { useVideoPlayer, VideoView } from 'expo-video';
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
// import { useAuth } from '../context/AuthContext';
// import { VideoItem, videosApi } from '../services/api';

// const { width } = Dimensions.get('window');

// export default function VideosScreen() {
//   const { userData, logout } = useAuth();
//   const [videos, setVideos] = useState<VideoItem[]>([]);
//   const [uploadModalVisible, setUploadModalVisible] = useState(false);
//   const [videoName, setVideoName] = useState('');
//   const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
//   const [viewModalVisible, setViewModalVisible] = useState(false);
//   const [uploading, setUploading] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [videoStatus, setVideoStatus] = useState<any>({});

//   // Get user ID from AuthContext
//   const accountId = userData?.account_id || userData?.id;

//   // Load videos on component mount or when accountId changes
//   useEffect(() => {
//     if (accountId) {
//       loadVideos();
//     }
//   }, [accountId]);
  
//   console.log('Videos (media_type 6 only):', videos);
//   console.log('Account ID:', accountId);

//   const loadVideos = async () => {
//     if (!accountId) {
//       Alert.alert('Error', 'User account not found');
//       setLoading(false);
//       return;
//     }

//     try {
//       setLoading(true);
//       const result = await videosApi.getVideos(accountId);
      
//       if (result.success && result.data) {
//         setVideos(result.data);
//         console.log(`Loaded ${result.data.length} videos with media_type 6`);
//       } else {
//         if (result.shouldLogout) {
//           Alert.alert('Session Expired', 'Please login again');
//           logout();
//         } else {
//           Alert.alert('Error', result.message || 'Failed to load videos');
//         }
//       }
//     } catch (error) {
//       console.error('Load videos error:', error);
//       Alert.alert('Error', 'Failed to load videos');
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   const handleRefresh = () => {
//     setRefreshing(true);
//     loadVideos();
//   };

//   const handleBack = () => {
//     router.back();
//   };

//   const pickVideo = async () => {
//     try {
//       const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
//       if (status !== 'granted') {
//         Alert.alert('Permission required', 'Sorry, we need camera roll permissions to make this work!');
//         return;
//       }

//       const result = await ImagePicker.launchImageLibraryAsync({
//         mediaTypes: ImagePicker.MediaTypeOptions.Videos,
//         allowsEditing: true,
//         aspect: [16, 9],
//         quality: 0.8,
//         videoMaxDuration: 60, // 1 minute max
//       });

//       if (!result.canceled && result.assets[0]) {
//         await uploadVideo(result.assets[0]);
//       }
//     } catch (error) {
//       console.error('Error picking video:', error);
//       Alert.alert('Error', 'Failed to pick video');
//       setUploading(false);
//     }
//   };

//   const uploadVideo = async (asset: ImagePicker.ImagePickerAsset) => {
//     if (!accountId) {
//       Alert.alert('Error', 'User account not found');
//       return;
//     }

//     try {
//       setUploading(true);

//       // Validate file type
//       const fileExtension = asset.uri.split('.').pop()?.toLowerCase() || '';
//       const allowedExtensions = ['mp4', 'mov', 'avi', 'wmv', 'flv', 'webm'];
      
//       if (!allowedExtensions.includes(fileExtension)) {
//         Alert.alert('Invalid File Type', 'Please select a MP4, MOV, AVI, WMV, FLV, or WEBM video.');
//         setUploading(false);
//         return;
//       }

//       // Create FormData according to your API requirements
//       const formData = new FormData();
      
//       const fileName = videoName || `video_${Date.now()}.${fileExtension}`;
      
//       // Get MIME type based on extension
//       const mimeTypes = {
//         'mp4': 'video/mp4',
//         'mov': 'video/quicktime',
//         'avi': 'video/x-msvideo',
//         'wmv': 'video/x-ms-wmv',
//         'flv': 'video/x-flv',
//         'webm': 'video/webm'
//       };

//       const mimeType = mimeTypes[fileExtension] || 'video/mp4';

//       // Append file with proper MIME type
//       formData.append('file', {
//         uri: asset.uri,
//         type: mimeType,
//         name: fileName,
//       } as any);
      
//       // Append account ID and media type as 6 for videos
//       formData.append('account', accountId.toString());
//       formData.append('media_type', '6'); // Set to 6 for videos

//       console.log('Uploading video for account:', accountId);
//       console.log('File details:', { fileName, fileExtension, mimeType, media_type: 6 });
      
//       const result = await videosApi.uploadVideo(formData);
//       console.log('Upload result:', result);  

//       if (result.success) {
//         Alert.alert('Success', 'Video uploaded successfully!');
//         setUploadModalVisible(false);
//         setVideoName('');
//         // Reload videos to show the new one
//         loadVideos();
//       } else {
//         if (result.shouldLogout) {
//           Alert.alert('Session Expired', 'Please login again');
//           logout();
//         } else {
//           Alert.alert('Upload Failed', result.message || 'Please try again');
//         }
//       }
//     } catch (error) {
//       console.error('Upload error:', error);
//       Alert.alert('Error', 'Failed to upload video');
//     } finally {
//       setUploading(false);
//     }
//   };

//   const deleteVideo = async (id: string) => {
//     Alert.alert(
//       'Delete Video',
//       'Are you sure you want to delete this video?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               const result = await videosApi.deleteVideo(id);
              
//               if (result.success) {
//                 setVideos(prev => prev.filter(video => video.id !== id));
//                 Alert.alert('Success', 'Video deleted successfully');
//               } else {
//                 if (result.shouldLogout) {
//                   Alert.alert('Session Expired', 'Please login again');
//                   logout();
//                 } else {
//                   Alert.alert('Error', result.message || 'Failed to delete video');
//                 }
//               }
//             } catch (error) {
//               console.error('Delete error:', error);
//               Alert.alert('Error', 'Failed to delete video');
//             }
//           }
//         }
//       ]
//     );
//   };

//   const viewVideo = (video: VideoItem) => {
//     setSelectedVideo(video);
//     setViewModalVisible(true);
//     setIsPlaying(false);
//   };

//   const getVideoUrl = (uri: string) => {
//     if (uri.startsWith('http')) {
//       return uri;
//     }
//     // If it's a relative path, construct the full URL
//     return `https://viewsync.cloud${uri}`;
//   };

//   const formatFileSize = (bytes: number) => {
//     if (bytes === 0) return '0 Bytes';
//     const k = 1024;
//     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(k));
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
//   };

//   const formatDuration = (seconds: number) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = Math.floor(seconds % 60);
//     return `${mins}:${secs.toString().padStart(2, '0')}`;
//   };

//   const formatVideoTime = (milliseconds: number) => {
//     const seconds = Math.floor(milliseconds / 1000);
//     const mins = Math.floor(seconds / 60);
//     const secs = Math.floor(seconds % 60);
//     return `${mins}:${secs.toString().padStart(2, '0')}`;
//   };

//   const VideoCard = ({ item }: { item: VideoItem }) => (
//     <View style={styles.videoCard}>
//       <TouchableOpacity onPress={() => viewVideo(item)}>
//         <View style={styles.videoThumbnail}>
//           {item.thumbnail ? (
//             <Image source={{ uri: getVideoUrl(item.thumbnail) }} style={styles.thumbnailImage} />
//           ) : (
//             <View style={styles.videoPlaceholder}>
//               <MaterialCommunityIcons name="play-circle" size={40} color="#FFFFFF" />
//             </View>
//           )}
//           <View style={styles.durationBadge}>
//             <Text style={styles.durationText}>
//               {formatDuration(item.duration)}
//             </Text>
//           </View>
//           <View style={styles.playButton}>
//             <MaterialCommunityIcons name="play" size={24} color="#FFFFFF" />
//           </View>
//         </View>
//       </TouchableOpacity>
      
//       <View style={styles.videoInfo}>
//         <Text style={styles.videoName} numberOfLines={1}>{item.name}</Text>
//         <Text style={styles.videoDetails}>
//           {formatFileSize(item.size)} 
//         </Text>
//       </View>
      
//       <TouchableOpacity 
//         style={styles.deleteButton}
//         onPress={() => deleteVideo(item.id)}
//       >
//         <MaterialCommunityIcons name="delete-outline" size={20} color="#FF3B30" />
//       </TouchableOpacity>
//     </View>
//   );

//   const VideoPlayerModal = ({ video }: { video: VideoItem }) => {
//     const player = useVideoPlayer(getVideoUrl(video.uri), (player) => {
//       player.loop = false;
//       player.staysActiveInBackground = false;
//     });

//     const handlePlayPause = () => {
//       if (player.playing) {
//         player.pause();
//         setIsPlaying(false);
//       } else {
//         player.play();
//         setIsPlaying(true);
//       }
//     };

//     const handlePlaybackStatusUpdate = (status: any) => {
//       setVideoStatus(status);
//     };

//     const closeVideoModal = () => {
//       player.pause();
//       setIsPlaying(false);
//       setViewModalVisible(false);
//       setSelectedVideo(null);
//     };

//     return (
//       <Modal
//         visible={viewModalVisible}
//         animationType="fade"
//         transparent={true}
//         onRequestClose={closeVideoModal}
//         statusBarTranslucent={true}
//       >
//         <View style={styles.viewModalOverlay}>
//           {/* Close Button */}
//           <TouchableOpacity 
//             style={styles.viewModalClose}
//             onPress={closeVideoModal}
//           >
//             <MaterialCommunityIcons name="close" size={28} color="#FFFFFF" />
//           </TouchableOpacity>

//           {/* Video Player */}
//           <View style={styles.videoPlayerContainer}>
//             <VideoView
//               player={player}
//               style={styles.videoPlayer}
//               allowsFullscreen
//               allowsPictureInPicture
//               nativeControls={true}
//               onPlaybackStatusChange={handlePlaybackStatusUpdate}
//             />
            
//             {/* Custom Play/Pause Button (optional) */}
//             <TouchableOpacity 
//               style={styles.customPlayButton}
//               onPress={handlePlayPause}
//             >
//               <MaterialCommunityIcons 
//                 name={player.playing ? "pause" : "play"} 
//                 size={40} 
//                 color="#FFFFFF" 
//               />
//             </TouchableOpacity>

//             {/* Video Details */}
//             <View style={styles.videoDetailsPanel}>
//               <Text style={styles.detailName}>{video.name}</Text>
              
//               {/* Progress Bar */}
//               {videoStatus.positionMillis !== undefined && videoStatus.durationMillis !== undefined && (
//                 <View style={styles.progressContainer}>
//                   <View style={styles.progressBar}>
//                     <View 
//                       style={[
//                         styles.progressFill,
//                         { 
//                           width: `${(videoStatus.positionMillis / videoStatus.durationMillis) * 100}%` 
//                         }
//                       ]} 
//                     />
//                   </View>
//                   <View style={styles.timeContainer}>
//                     <Text style={styles.timeText}>
//                       {formatVideoTime(videoStatus.positionMillis)}
//                     </Text>
//                     <Text style={styles.timeText}>
//                       {formatVideoTime(videoStatus.durationMillis)}
//                     </Text>
//                   </View>
//                 </View>
//               )}

//               <View style={styles.detailsGrid}>
//                 <View style={styles.detailRow}>
//                   <MaterialCommunityIcons name="harddisk" size={16} color="#CCCCCC" />
//                   <Text style={styles.detailText}>
//                     Size: {formatFileSize(video.size)}
//                   </Text>
//                 </View>
//                 <View style={styles.detailRow}>
//                   <MaterialCommunityIcons name="clock-outline" size={16} color="#CCCCCC" />
//                   <Text style={styles.detailText}>
//                     Duration: {formatDuration(video.duration)}
//                   </Text>
//                 </View>
//                 <View style={styles.detailRow}>
//                   <MaterialCommunityIcons name="calendar" size={16} color="#CCCCCC" />
//                   <Text style={styles.detailText}>
//                     Date: {video.date}
//                   </Text>
//                 </View>
//                 <View style={styles.detailRow}>
//                   <MaterialCommunityIcons name="account" size={16} color="#CCCCCC" />
//                   <Text style={styles.detailText}>
//                     Account ID: {video.account}
//                   </Text>
//                 </View>
//                 <View style={styles.detailRow}>
//                   <MaterialCommunityIcons name="type" size={16} color="#CCCCCC" />
//                   <Text style={styles.detailText}>
//                     Media Type: {video.media_type}
//                   </Text>
//                 </View>
//               </View>
//             </View>
//           </View>
//         </View>
//       </Modal>
//     );
//   };

//   const EmptyState = () => (
//     <View style={styles.emptyState}>
//       <MaterialCommunityIcons name="video" size={80} color="#CCCCCC" />
//       <Text style={styles.emptyStateTitle}>No Videos Yet</Text>
//       <Text style={styles.emptyStateText}>
//         Upload your first video to get started
//       </Text>
//       <Text style={styles.emptyStateSubText}>
//         Only videos with media type 6 will be shown here
//       </Text>
//       <TouchableOpacity 
//         style={styles.uploadFirstButton}
//         onPress={() => setUploadModalVisible(true)}
//       >
//         <Text style={styles.uploadFirstButtonText}>Upload Video</Text>
//       </TouchableOpacity>
//     </View>
//   );

//   const LoadingState = () => (
//     <View style={styles.loadingState}>
//       <ActivityIndicator size="large" color="#007AFF" />
//       <Text style={styles.loadingText}>Loading videos...</Text>
//       <Text style={styles.loadingSubText}>Filtering media type 6</Text>
//     </View>
//   );

//   return (
//     // <ProtectedRoute>
//       <SafeAreaView style={styles.container}>
//         {/* Header */}
//         <View style={styles.header}>
//           <TouchableOpacity onPress={handleBack} style={styles.backButton}>
//             <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
//           </TouchableOpacity>
//           <Text style={styles.headerTitle}>Videos</Text>
//           <TouchableOpacity 
//             style={styles.uploadButton}
//             onPress={() => setUploadModalVisible(true)}
//           >
//             <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
//           </TouchableOpacity>
//         </View>

//         {/* User Info */}
//         <View style={styles.userInfo}>
//           <Text style={styles.userInfoText}>
//             Uploading as: {userData?.name}
//           </Text>
//         </View>

//         {/* Stats Bar */}
//         {videos.length > 0 && (
//           <View style={styles.statsBar}>
//             <Text style={styles.statsText}>
//               {videos.length} {videos.length === 1 ? 'Video' : 'Videos'} (Type 6)
//             </Text>
//             <Text style={styles.statsText}>
//               Total Size: {formatFileSize(videos.reduce((acc, video) => acc + video.size, 0))}
//             </Text>
//           </View>
//         )}

//         {/* Videos Grid */}
//         {loading ? (
//           <LoadingState />
//         ) : (
//           <FlatList
//             data={videos}
//             renderItem={VideoCard}
//             keyExtractor={item => item.id}
//             numColumns={2}
//             contentContainerStyle={styles.listContent}
//             ListEmptyComponent={EmptyState}
//             showsVerticalScrollIndicator={false}
//             refreshing={refreshing}
//             onRefresh={handleRefresh}
//           />
//         )}

//         {/* Upload Modal */}
//         <Modal
//           visible={uploadModalVisible}
//           animationType="slide"
//           transparent={true}
//           onRequestClose={() => setUploadModalVisible(false)}
//         >
//           <View style={styles.modalOverlay}>
//             <View style={styles.modalContent}>
//               <View style={styles.modalHeader}>
//                 <Text style={styles.modalTitle}>Upload Video</Text>
//                 <TouchableOpacity onPress={() => setUploadModalVisible(false)}>
//                   <MaterialCommunityIcons name="close" size={24} color="#001A33" />
//                 </TouchableOpacity>
//               </View>

//               <Text style={styles.uploadInfo}>
//                 Account: {userData?.name} (ID: {accountId})
//               </Text>
//               <Text style={styles.mediaTypeNotice}>
//                 Video will be saved as media type 6
//               </Text>

//               <TextInput
//                 style={styles.textInput}
//                 placeholder="Video name (optional)"
//                 value={videoName}
//                 onChangeText={setVideoName}
//                 placeholderTextColor="#999"
//               />

//               <TouchableOpacity 
//                 style={[styles.pickVideoButton, uploading && styles.pickVideoButtonDisabled]}
//                 onPress={pickVideo}
//                 disabled={uploading}
//               >
//                 {uploading ? (
//                   <ActivityIndicator color="#FFFFFF" />
//                 ) : (
//                   <>
//                     <MaterialCommunityIcons name="video-outline" size={24} color="#FFFFFF" />
//                     <Text style={styles.pickVideoButtonText}>Choose from Gallery</Text>
//                   </>
//                 )}
//               </TouchableOpacity>

//               <Text style={styles.uploadHint}>
//                 Supported formats: MP4, MOV, AVI, WMV, FLV, WEBM
//               </Text>
//               <Text style={styles.uploadHint}>
//                 Max duration: 1 minute • Media Type: 6
//               </Text>
//             </View>
//           </View>
//         </Modal>

//         {/* Video Player Modal */}
//         {selectedVideo && (
//           <VideoPlayerModal video={selectedVideo} />
//         )}
//       </SafeAreaView>
//     // </ProtectedRoute >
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
//   uploadButton: {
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
//   mediaTypeInfo: {
//     color: '#FF9500',
//     fontSize: 11,
//     textAlign: 'center',
//     fontWeight: '500',
//     marginTop: 2,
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
//   videoCard: {
//     flex: 1,
//     margin: 8,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     borderRadius: 16,
//     overflow: 'hidden',
//     maxWidth: (width - 48) / 2,
//   },
//   videoThumbnail: {
//     width: '100%',
//     height: 120,
//     backgroundColor: '#1a1a1a',
//     justifyContent: 'center',
//     alignItems: 'center',
//     position: 'relative',
//   },
//   thumbnailImage: {
//     width: '100%',
//     height: '100%',
//   },
//   videoPlaceholder: {
//     width: '100%',
//     height: '100%',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#2a2a2a',
//   },
//   durationBadge: {
//     position: 'absolute',
//     bottom: 8,
//     right: 8,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     paddingHorizontal: 6,
//     paddingVertical: 2,
//     borderRadius: 4,
//   },
//   durationText: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     fontWeight: '600',
//   },
//   playButton: {
//     position: 'absolute',
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   videoInfo: {
//     padding: 12,
//   },
//   videoName: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   videoDetails: {
//     color: '#CCCCCC',
//     fontSize: 12,
//     marginBottom: 2,
//   },
//   mediaTypeBadge: {
//     color: '#FF9500',
//     fontSize: 10,
//     fontWeight: '500',
//   },
//   deleteButton: {
//     position: 'absolute',
//     top: 8,
//     right: 8,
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
//     marginBottom: 8,
//   },
//   emptyStateSubText: {
//     color: '#FF9500',
//     fontSize: 12,
//     textAlign: 'center',
//     marginBottom: 20,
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
//   loadingSubText: {
//     color: '#FF9500',
//     marginTop: 4,
//     fontSize: 12,
//   },
//   uploadFirstButton: {
//     backgroundColor: '#007AFF',
//     paddingHorizontal: 24,
//     paddingVertical: 12,
//     borderRadius: 12,
//   },
//   uploadFirstButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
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
//     width: '85%',
//     maxWidth: 400,
//   },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 16,
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#001A33',
//   },
//   uploadInfo: {
//     color: '#007AFF',
//     fontSize: 14,
//     fontWeight: '500',
//     marginBottom: 4,
//     textAlign: 'center',
//   },
//   mediaTypeNotice: {
//     color: '#FF9500',
//     fontSize: 12,
//     fontWeight: '500',
//     marginBottom: 16,
//     textAlign: 'center',
//   },
//   textInput: {
//     borderWidth: 1,
//     borderColor: '#DDDDDD',
//     borderRadius: 12,
//     padding: 16,
//     fontSize: 16,
//     marginBottom: 20,
//     backgroundColor: '#F8F9FA',
//   },
//   pickVideoButton: {
//     backgroundColor: '#FF3B30',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 12,
//   },
//   pickVideoButtonDisabled: {
//     backgroundColor: '#CCCCCC',
//   },
//   pickVideoButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//     marginLeft: 8,
//   },
//   uploadHint: {
//     color: '#666',
//     fontSize: 12,
//     textAlign: 'center',
//     marginBottom: 4,
//   },
//   viewModalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.95)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   viewModalClose: {
//     position: 'absolute',
//     top: 50,
//     right: 20,
//     zIndex: 10,
//     padding: 12,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     borderRadius: 20,
//   },
//   videoPlayerContainer: {
//     width: width * 0.95,
//     maxWidth: 500,
//     backgroundColor: '#000000',
//     borderRadius: 12,
//     overflow: 'hidden',
//   },
//   videoPlayer: {
//     width: '100%',
//     height: width * 0.6,
//     backgroundColor: '#000000',
//   },
//   customPlayButton: {
//     position: 'absolute',
//     top: '50%',
//     left: '50%',
//     marginLeft: -30,
//     marginTop: -30,
//     backgroundColor: 'rgba(0,0,0,0.6)',
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   videoDetailsPanel: {
//     backgroundColor: 'rgba(0,0,0,0.8)',
//     padding: 16,
//   },
//   detailName: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 12,
//     textAlign: 'center',
//   },
//   progressContainer: {
//     marginBottom: 12,
//   },
//   progressBar: {
//     height: 4,
//     backgroundColor: 'rgba(255,255,255,0.3)',
//     borderRadius: 2,
//     overflow: 'hidden',
//   },
//   progressFill: {
//     height: '100%',
//     backgroundColor: '#007AFF',
//   },
//   timeContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 4,
//   },
//   timeText: {
//     color: '#CCCCCC',
//     fontSize: 12,
//   },
//   detailsGrid: {
//     gap: 8,
//   },
//   detailRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   detailText: {
//     color: '#CCCCCC',
//     fontSize: 14,
//   },
// });































// // app/VideosScreen.tsx (or wherever you keep it)

// import { MaterialCommunityIcons } from "@expo/vector-icons";
// import { useEvent } from "expo";
// import * as ImagePicker from "expo-image-picker";
// import { router } from "expo-router";
// import { useVideoPlayer, VideoView } from "expo-video";
// import React, { useEffect, useMemo, useState } from "react";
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
//   View,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { useAuth } from "../context/AuthContext";
// import { VideoItem, videosApi } from "../services/api";

// const { width } = Dimensions.get("window");

// export default function VideosScreen() {
//   const { userData, logout } = useAuth();

//   const [videos, setVideos] = useState<VideoItem[]>([]);
//   const [uploadModalVisible, setUploadModalVisible] = useState(false);
//   const [videoName, setVideoName] = useState("");
//   const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
//   const [viewModalVisible, setViewModalVisible] = useState(false);

//   const [uploading, setUploading] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);

//   // ✅ Get user ID from AuthContext
//   const accountId = userData?.account_id || userData?.id;

//   useEffect(() => {
//     if (accountId) loadVideos();
//     else {
//       setLoading(false);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [accountId]);

//   const loadVideos = async () => {
//     if (!accountId) {
//       Alert.alert("Error", "User account not found");
//       setLoading(false);
//       return;
//     }

//     try {
//       setLoading(true);
//       const result = await videosApi.getVideos(accountId);

//       if (result.success && result.data) {
//         setVideos(result.data);
//       } else {
//         if (result.shouldLogout) {
//           Alert.alert("Session Expired", "Please login again");
//           logout();
//         } else {
//           Alert.alert("Error", result.message || "Failed to load videos");
//         }
//       }
//     } catch (error) {
//       console.error("Load videos error:", error);
//       Alert.alert("Error", "Failed to load videos");
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   const handleRefresh = () => {
//     setRefreshing(true);
//     loadVideos();
//   };

//   const handleBack = () => router.back();

//   const getVideoUrl = (uri: string) => {
//     if (!uri) return "";
//     if (uri.startsWith("http")) return uri;
//     // ✅ If it's a relative path, construct the full URL
//     // If your API already returns leading "/", keep as-is
//     return `https://viewsync.cloud${uri.startsWith("/") ? "" : "/"}${uri}`;
//   };

//   const formatFileSize = (bytes: number) => {
//     if (!bytes || bytes === 0) return "0 Bytes";
//     const k = 1024;
//     const sizes = ["Bytes", "KB", "MB", "GB"];
//     const i = Math.floor(Math.log(bytes) / Math.log(k));
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
//   };

//   const formatDuration = (seconds: number) => {
//     const total = Number(seconds || 0);
//     const mins = Math.floor(total / 60);
//     const secs = Math.floor(total % 60);
//     return `${mins}:${secs.toString().padStart(2, "0")}`;
//   };

//   const pickVideo = async () => {
//     try {
//       const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
//       if (status !== "granted") {
//         Alert.alert(
//           "Permission required",
//           "Sorry, we need media library permissions to make this work!"
//         );
//         return;
//       }

//       const result = await ImagePicker.launchImageLibraryAsync({
//         mediaTypes: ImagePicker.MediaTypeOptions.Videos,
//         allowsEditing: true,
//         aspect: [16, 9],
//         quality: 0.8,
//         videoMaxDuration: 60, // 1 minute max (best effort)
//       });

//       if (!result.canceled && result.assets?.[0]) {
//         await uploadVideo(result.assets[0]);
//       }
//     } catch (error) {
//       console.error("Error picking video:", error);
//       Alert.alert("Error", "Failed to pick video");
//       setUploading(false);
//     }
//   };

//   const uploadVideo = async (asset: ImagePicker.ImagePickerAsset) => {
//     if (!accountId) {
//       Alert.alert("Error", "User account not found");
//       return;
//     }

//     try {
//       setUploading(true);

//       const fileExtension = asset.uri.split(".").pop()?.toLowerCase() || "";
//       const allowedExtensions = ["mp4", "mov", "avi", "wmv", "flv", "webm"];

//       if (!allowedExtensions.includes(fileExtension)) {
//         Alert.alert(
//           "Invalid File Type",
//           "Please select a MP4, MOV, AVI, WMV, FLV, or WEBM video."
//         );
//         return;
//       }

//       const formData = new FormData();
//       const fileName = videoName || `video_${Date.now()}.${fileExtension}`;

//       const mimeTypes: Record<string, string> = {
//         mp4: "video/mp4",
//         mov: "video/quicktime",
//         avi: "video/x-msvideo",
//         wmv: "video/x-ms-wmv",
//         flv: "video/x-flv",
//         webm: "video/webm",
//       };

//       const mimeType = mimeTypes[fileExtension] || "video/mp4";

//       formData.append(
//         "file",
//         {
//           uri: asset.uri,
//           type: mimeType,
//           name: fileName,
//         } as any
//       );

//       formData.append("account", accountId.toString());
//       formData.append("media_type", "6");

//       const result = await videosApi.uploadVideo(formData);

//       if (result.success) {
//         Alert.alert("Success", "Video uploaded successfully!");
//         setUploadModalVisible(false);
//         setVideoName("");
//         loadVideos();
//       } else {
//         if (result.shouldLogout) {
//           Alert.alert("Session Expired", "Please login again");
//           logout();
//         } else {
//           Alert.alert("Upload Failed", result.message || "Please try again");
//         }
//       }
//     } catch (error) {
//       console.error("Upload error:", error);
//       Alert.alert("Error", "Failed to upload video");
//     } finally {
//       setUploading(false);
//     }
//   };

//   const deleteVideo = async (id: string) => {
//     Alert.alert("Delete Video", "Are you sure you want to delete this video?", [
//       { text: "Cancel", style: "cancel" },
//       {
//         text: "Delete",
//         style: "destructive",
//         onPress: async () => {
//           try {
//             const result = await videosApi.deleteVideo(id);

//             if (result.success) {
//               setVideos((prev) => prev.filter((v) => v.id !== id));
//               Alert.alert("Success", "Video deleted successfully");
//             } else {
//               if (result.shouldLogout) {
//                 Alert.alert("Session Expired", "Please login again");
//                 logout();
//               } else {
//                 Alert.alert("Error", result.message || "Failed to delete video");
//               }
//             }
//           } catch (error) {
//             console.error("Delete error:", error);
//             Alert.alert("Error", "Failed to delete video");
//           }
//         },
//       },
//     ]);
//   };

//   const viewVideo = (video: VideoItem) => {
//     setSelectedVideo(video);
//     setViewModalVisible(true);
//   };

//   const VideoCard = ({ item }: { item: VideoItem }) => (
//     <View style={styles.videoCard}>
//       <TouchableOpacity onPress={() => viewVideo(item)}>
//         <View style={styles.videoThumbnail}>
//           {item.thumbnail ? (
//             <Image
//               source={{ uri: getVideoUrl(item.thumbnail) }}
//               style={styles.thumbnailImage}
//             />
//           ) : (
//             <View style={styles.videoPlaceholder}>
//               <MaterialCommunityIcons
//                 name="play-circle"
//                 size={40}
//                 color="#FFFFFF"
//               />
//             </View>
//           )}

//           <View style={styles.durationBadge}>
//             <Text style={styles.durationText}>{formatDuration(item.duration)}</Text>
//           </View>

//           <View style={styles.playButton}>
//             <MaterialCommunityIcons name="play" size={24} color="#FFFFFF" />
//           </View>
//         </View>
//       </TouchableOpacity>

//       <View style={styles.videoInfo}>
//         <Text style={styles.videoName} numberOfLines={1}>
//           {item.name}
//         </Text>
//         <Text style={styles.videoDetails}>{formatFileSize(item.size)}</Text>
//       </View>

//       <TouchableOpacity style={styles.deleteButton} onPress={() => deleteVideo(item.id)}>
//         <MaterialCommunityIcons name="delete-outline" size={20} color="#FF3B30" />
//       </TouchableOpacity>
//     </View>
//   );

//   // ✅ Correct expo-video modal (NO expo-av status props)
//   const VideoPlayerModal = ({ video }: { video: VideoItem }) => {
//     const source = useMemo(() => getVideoUrl(video.uri), [video.uri]);

//     const player = useVideoPlayer(source, (p) => {
//       p.loop = false;
//       p.staysActiveInBackground = false;
//       // If you want autoplay when opened, uncomment:
//       // p.play();
//     });

//     // ✅ reactive state from expo-video events
//     const { isPlaying } = useEvent(player, "playingChange", {
//       isPlaying: player.playing,
//     });

//     const { status, error } = useEvent(player, "statusChange", {
//       status: player.status,
//       error: undefined,
//     });

//     const closeVideoModal = () => {
//       player.pause();
//       setViewModalVisible(false);
//       setSelectedVideo(null);
//     };

//     return (
//       <Modal
//         visible={viewModalVisible}
//         animationType="fade"
//         transparent
//         onRequestClose={closeVideoModal}
//         statusBarTranslucent
//       >
//         <View style={styles.viewModalOverlay}>
//           <TouchableOpacity style={styles.viewModalClose} onPress={closeVideoModal}>
//             <MaterialCommunityIcons name="close" size={28} color="#FFFFFF" />
//           </TouchableOpacity>

//           <View style={styles.videoPlayerContainer}>
//             <VideoView
//               player={player}
//               style={styles.videoPlayer}
//               allowsFullscreen
//               allowsPictureInPicture
//               nativeControls
//               contentFit="contain"
//               // ✅ helps Android black screen issues
//               surfaceType="textureView"
//             />

//             {/* ✅ optional custom play/pause (kept small; won’t block controls much) */}
//             <TouchableOpacity
//               style={styles.customPlayButton}
//               onPress={() => (isPlaying ? player.pause() : player.play())}
//               activeOpacity={0.85}
//             >
//               <MaterialCommunityIcons
//                 name={isPlaying ? "pause" : "play"}
//                 size={40}
//                 color="#FFFFFF"
//               />
//             </TouchableOpacity>

//             <View style={styles.videoDetailsPanel}>
//               <Text style={styles.detailName}>{video.name}</Text>

//               {/* ✅ debug: shows if URL/server/format is failing */}
//               <Text style={styles.debugText}>Status: {String(status)}</Text>
//               {!!error && <Text style={styles.debugError}>Error: {String(error)}</Text>}

//               <View style={styles.detailsGrid}>
//                 <View style={styles.detailRow}>
//                   <MaterialCommunityIcons name="harddisk" size={16} color="#CCCCCC" />
//                   <Text style={styles.detailText}>Size: {formatFileSize(video.size)}</Text>
//                 </View>

//                 <View style={styles.detailRow}>
//                   <MaterialCommunityIcons name="clock-outline" size={16} color="#CCCCCC" />
//                   <Text style={styles.detailText}>
//                     Duration: {formatDuration(video.duration)}
//                   </Text>
//                 </View>

//                 <View style={styles.detailRow}>
//                   <MaterialCommunityIcons name="calendar" size={16} color="#CCCCCC" />
//                   <Text style={styles.detailText}>Date: {video.date}</Text>
//                 </View>

//                 <View style={styles.detailRow}>
//                   <MaterialCommunityIcons name="account" size={16} color="#CCCCCC" />
//                   <Text style={styles.detailText}>Account ID: {video.account}</Text>
//                 </View>

//                 <View style={styles.detailRow}>
//                   <MaterialCommunityIcons name="type" size={16} color="#CCCCCC" />
//                   <Text style={styles.detailText}>Media Type: {video.media_type}</Text>
//                 </View>

//                 <View style={styles.detailRow}>
//                   <MaterialCommunityIcons name="link-variant" size={16} color="#CCCCCC" />
//                   <Text style={styles.detailText} numberOfLines={1}>
//                     URL: {source}
//                   </Text>
//                 </View>
//               </View>
//             </View>
//           </View>
//         </View>
//       </Modal>
//     );
//   };

//   const EmptyState = () => (
//     <View style={styles.emptyState}>
//       <MaterialCommunityIcons name="video" size={80} color="#CCCCCC" />
//       <Text style={styles.emptyStateTitle}>No Videos Yet</Text>
//       <Text style={styles.emptyStateText}>Upload your first video to get started</Text>
//       <Text style={styles.emptyStateSubText}>Only videos with media type 6 will be shown here</Text>

//       <TouchableOpacity style={styles.uploadFirstButton} onPress={() => setUploadModalVisible(true)}>
//         <Text style={styles.uploadFirstButtonText}>Upload Video</Text>
//       </TouchableOpacity>
//     </View>
//   );

//   const LoadingState = () => (
//     <View style={styles.loadingState}>
//       <ActivityIndicator size="large" color="#007AFF" />
//       <Text style={styles.loadingText}>Loading videos...</Text>
//       <Text style={styles.loadingSubText}>Filtering media type 6</Text>
//     </View>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={handleBack} style={styles.backButton}>
//           <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Videos</Text>
//         <TouchableOpacity style={styles.uploadButton} onPress={() => setUploadModalVisible(true)}>
//           <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
//         </TouchableOpacity>
//       </View>

//       {/* User Info */}
//       <View style={styles.userInfo}>
//         <Text style={styles.userInfoText}>Uploading as: {userData?.name}</Text>
//       </View>

//       {/* Stats Bar */}
//       {videos.length > 0 && (
//         <View style={styles.statsBar}>
//           <Text style={styles.statsText}>
//             {videos.length} {videos.length === 1 ? "Video" : "Videos"} (Type 6)
//           </Text>
//           <Text style={styles.statsText}>
//             Total Size: {formatFileSize(videos.reduce((acc, v) => acc + (v.size || 0), 0))}
//           </Text>
//         </View>
//       )}

//       {/* Grid */}
//       {loading ? (
//         <LoadingState />
//       ) : (
//         <FlatList
//           data={videos}
//           renderItem={VideoCard}
//           keyExtractor={(item) => item.id}
//           numColumns={2}
//           contentContainerStyle={styles.listContent}
//           ListEmptyComponent={EmptyState}
//           showsVerticalScrollIndicator={false}
//           refreshing={refreshing}
//           onRefresh={handleRefresh}
//         />
//       )}

//       {/* Upload Modal */}
//       <Modal
//         visible={uploadModalVisible}
//         animationType="slide"
//         transparent
//         onRequestClose={() => setUploadModalVisible(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <View style={styles.modalHeader}>
//               <Text style={styles.modalTitle}>Upload Video</Text>
//               <TouchableOpacity onPress={() => setUploadModalVisible(false)}>
//                 <MaterialCommunityIcons name="close" size={24} color="#001A33" />
//               </TouchableOpacity>
//             </View>

//             <Text style={styles.uploadInfo}>
//               Account: {userData?.name} (ID: {accountId})
//             </Text>

//             <Text style={styles.mediaTypeNotice}>Video will be saved as media type 6</Text>

//             <TextInput
//               style={styles.textInput}
//               placeholder="Video name (optional)"
//               value={videoName}
//               onChangeText={setVideoName}
//               placeholderTextColor="#999"
//             />

//             <TouchableOpacity
//               style={[styles.pickVideoButton, uploading && styles.pickVideoButtonDisabled]}
//               onPress={pickVideo}
//               disabled={uploading}
//             >
//               {uploading ? (
//                 <ActivityIndicator color="#FFFFFF" />
//               ) : (
//                 <>
//                   <MaterialCommunityIcons name="video-outline" size={24} color="#FFFFFF" />
//                   <Text style={styles.pickVideoButtonText}>Choose from Gallery</Text>
//                 </>
//               )}
//             </TouchableOpacity>

//             <Text style={styles.uploadHint}>Supported formats: MP4, MOV, AVI, WMV, FLV, WEBM</Text>
//             <Text style={styles.uploadHint}>Max duration: 1 minute • Media Type: 6</Text>
//           </View>
//         </View>
//       </Modal>

//       {/* Video Player Modal */}
//       {selectedVideo && <VideoPlayerModal video={selectedVideo} />}
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: "#001A33" },

//   header: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     paddingHorizontal: 20,
//     paddingVertical: 15,
//     backgroundColor: "#001A33",
//   },
//   backButton: { padding: 8 },
//   headerTitle: { color: "#FFFFFF", fontSize: 20, fontWeight: "bold" },
//   uploadButton: { padding: 8 },

//   userInfo: {
//     paddingHorizontal: 20,
//     paddingVertical: 8,
//     backgroundColor: "rgba(52, 199, 89, 0.1)",
//     marginHorizontal: 20,
//     borderRadius: 8,
//     marginBottom: 10,
//   },
//   userInfoText: {
//     color: "#34C759",
//     fontSize: 12,
//     textAlign: "center",
//     fontWeight: "500",
//   },

//   statsBar: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     paddingHorizontal: 20,
//     paddingVertical: 12,
//     backgroundColor: "rgba(255,255,255,0.1)",
//     marginHorizontal: 20,
//     borderRadius: 12,
//     marginBottom: 10,
//   },
//   statsText: { color: "#FFDFAF", fontSize: 14, fontWeight: "600" },

//   listContent: { padding: 10, flexGrow: 1 },

//   videoCard: {
//     flex: 1,
//     margin: 8,
//     backgroundColor: "rgba(255,255,255,0.1)",
//     borderRadius: 16,
//     overflow: "hidden",
//     maxWidth: (width - 48) / 2,
//   },
//   videoThumbnail: {
//     width: "100%",
//     height: 120,
//     backgroundColor: "#1a1a1a",
//     justifyContent: "center",
//     alignItems: "center",
//     position: "relative",
//   },
//   thumbnailImage: { width: "100%", height: "100%" },
//   videoPlaceholder: {
//     width: "100%",
//     height: "100%",
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#2a2a2a",
//   },
//   durationBadge: {
//     position: "absolute",
//     bottom: 8,
//     right: 8,
//     backgroundColor: "rgba(0,0,0,0.7)",
//     paddingHorizontal: 6,
//     paddingVertical: 2,
//     borderRadius: 4,
//   },
//   durationText: { color: "#FFFFFF", fontSize: 10, fontWeight: "600" },
//   playButton: {
//     position: "absolute",
//     backgroundColor: "rgba(0,0,0,0.5)",
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   videoInfo: { padding: 12 },
//   videoName: { color: "#FFFFFF", fontSize: 14, fontWeight: "600", marginBottom: 4 },
//   videoDetails: { color: "#CCCCCC", fontSize: 12, marginBottom: 2 },

//   deleteButton: {
//     position: "absolute",
//     top: 8,
//     right: 8,
//     backgroundColor: "rgba(0,0,0,0.7)",
//     borderRadius: 12,
//     padding: 6,
//   },

//   emptyState: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     paddingHorizontal: 40,
//     marginTop: 100,
//   },
//   emptyStateTitle: {
//     color: "#FFFFFF",
//     fontSize: 18,
//     fontWeight: "bold",
//     marginTop: 16,
//     marginBottom: 8,
//   },
//   emptyStateText: { color: "#CCCCCC", fontSize: 14, textAlign: "center", marginBottom: 8 },
//   emptyStateSubText: { color: "#FF9500", fontSize: 12, textAlign: "center", marginBottom: 20 },

//   loadingState: { flex: 1, justifyContent: "center", alignItems: "center" },
//   loadingText: { color: "#FFFFFF", marginTop: 12, fontSize: 16 },
//   loadingSubText: { color: "#FF9500", marginTop: 4, fontSize: 12 },

//   uploadFirstButton: { backgroundColor: "#007AFF", paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
//   uploadFirstButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },

//   modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "center", alignItems: "center" },
//   modalContent: { backgroundColor: "#FFFFFF", borderRadius: 20, padding: 24, width: "85%", maxWidth: 400 },
//   modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
//   modalTitle: { fontSize: 20, fontWeight: "bold", color: "#001A33" },
//   uploadInfo: { color: "#007AFF", fontSize: 14, fontWeight: "500", marginBottom: 4, textAlign: "center" },
//   mediaTypeNotice: { color: "#FF9500", fontSize: 12, fontWeight: "500", marginBottom: 16, textAlign: "center" },
//   textInput: { borderWidth: 1, borderColor: "#DDDDDD", borderRadius: 12, padding: 16, fontSize: 16, marginBottom: 20, backgroundColor: "#F8F9FA" },

//   pickVideoButton: {
//     backgroundColor: "#FF3B30",
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 12,
//   },
//   pickVideoButtonDisabled: { backgroundColor: "#CCCCCC" },
//   pickVideoButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600", marginLeft: 8 },
//   uploadHint: { color: "#666", fontSize: 12, textAlign: "center", marginBottom: 4 },

//   viewModalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.95)", justifyContent: "center", alignItems: "center" },
//   viewModalClose: {
//     position: "absolute",
//     top: 50,
//     right: 20,
//     zIndex: 10,
//     padding: 12,
//     backgroundColor: "rgba(0,0,0,0.5)",
//     borderRadius: 20,
//   },
//   videoPlayerContainer: { width: width * 0.95, maxWidth: 500, backgroundColor: "#000000", borderRadius: 12, overflow: "hidden" },
//   videoPlayer: { width: "100%", height: width * 0.6, backgroundColor: "#000000" },

//   customPlayButton: {
//     position: "absolute",
//     top: "45%",
//     left: "50%",
//     marginLeft: -30,
//     marginTop: -30,
//     backgroundColor: "rgba(0,0,0,0.6)",
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   videoDetailsPanel: { backgroundColor: "rgba(0,0,0,0.8)", padding: 16 },
//   detailName: { color: "#FFFFFF", fontSize: 18, fontWeight: "bold", marginBottom: 10, textAlign: "center" },
//   debugText: { color: "#CCCCCC", fontSize: 12, textAlign: "center" },
//   debugError: { color: "#FF3B30", fontSize: 12, textAlign: "center", marginTop: 6 },

//   detailsGrid: { gap: 8, marginTop: 10 },
//   detailRow: { flexDirection: "row", alignItems: "center", gap: 8 },
//   detailText: { color: "#CCCCCC", fontSize: 14, flex: 1 },
// });
























import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useEvent } from "expo";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useVideoPlayer, VideoView } from "expo-video";
import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  FlatList,
  Image,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../context/AuthContext";
import { VideoItem, videosApi } from "../services/api";

const { width } = Dimensions.get("window");
const CARD_W = (width - 48) / 2;

export default function VideosScreen() {
  const { userData, logout } = useAuth();

  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [uploadModalVisible, setUploadModalVisible] = useState(false);
  const [videoName, setVideoName] = useState("");
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [viewModalVisible, setViewModalVisible] = useState(false);

  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // ✅ accountId
  const accountId = userData?.account_id || userData?.id;

  useEffect(() => {
    if (accountId) loadVideos();
    else setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accountId]);

  const getVideoUrl = (uri: string) => {
    if (!uri) return "";
    if (uri.startsWith("http")) return uri;
    return `https://viewsync.cloud${uri.startsWith("/") ? "" : "/"}${uri}`;
  };

  const loadVideos = async () => {
    if (!accountId) {
      Alert.alert("Error", "User account not found");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const result = await videosApi.getVideos(accountId);

      if (result.success && result.data) {
        setVideos(result.data);
      } else {
        if (result.shouldLogout) {
          Alert.alert("Session Expired", "Please login again");
          logout();
        } else {
          Alert.alert("Error", result.message || "Failed to load videos");
        }
      }
    } catch (e) {
      console.error("Load videos error:", e);
      Alert.alert("Error", "Failed to load videos");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadVideos();
  };

  const handleBack = () => router.back();

  const formatFileSize = (bytes: number) => {
    if (!bytes || bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const formatDuration = (seconds: number) => {
    const total = Number(seconds || 0);
    const mins = Math.floor(total / 60);
    const secs = Math.floor(total % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // ---------- Upload ----------
  const pickVideo = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission required", "Please allow media permission.");
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Videos,
        // ⚠️ allowsEditing can slow down on some devices; keep false for best UX
        allowsEditing: false,
        quality: 1,
        videoMaxDuration: 60,
      });

      if (!result.canceled && result.assets?.[0]) {
        await uploadVideo(result.assets[0]);
      }
    } catch (e) {
      console.error("pickVideo error:", e);
      Alert.alert("Error", "Failed to pick video");
      setUploading(false);
    }
  };

  const uploadVideo = async (asset: ImagePicker.ImagePickerAsset) => {
    if (!accountId) {
      Alert.alert("Error", "User account not found");
      return;
    }

    try {
      setUploading(true);

      const fileExtension = asset.uri.split(".").pop()?.toLowerCase() || "";
      const allowedExtensions = ["mp4", "mov", "avi", "wmv", "flv", "webm"];
      if (!allowedExtensions.includes(fileExtension)) {
        Alert.alert("Invalid File Type", "Select MP4/MOV/AVI/WMV/FLV/WEBM.");
        return;
      }

      const mimeTypes: Record<string, string> = {
        mp4: "video/mp4",
        mov: "video/quicktime",
        avi: "video/x-msvideo",
        wmv: "video/x-ms-wmv",
        flv: "video/x-flv",
        webm: "video/webm",
      };

      const fileName = videoName?.trim() || `video_${Date.now()}.${fileExtension}`;
      const mimeType = mimeTypes[fileExtension] || "video/mp4";

      const formData = new FormData();
      formData.append(
        "file",
        {
          uri: asset.uri,
          type: mimeType,
          name: fileName,
        } as any
      );
      formData.append("account", accountId.toString());
      formData.append("media_type", "6");

      const result = await videosApi.uploadVideo(formData);

      if (result.success) {
        Alert.alert("Success", "Video uploaded successfully!");
        setUploadModalVisible(false);
        setVideoName("");
        loadVideos();
      } else {
        if (result.shouldLogout) {
          Alert.alert("Session Expired", "Please login again");
          logout();
        } else {
          Alert.alert("Upload Failed", result.message || "Please try again");
        }
      }
    } catch (e) {
      console.error("uploadVideo error:", e);
      Alert.alert("Error", "Failed to upload video");
    } finally {
      setUploading(false);
    }
  };

  const deleteVideo = async (id: string) => {
    Alert.alert("Delete Video", "Are you sure you want to delete?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            const result = await videosApi.deleteVideo(id);
            if (result.success) {
              setVideos((prev) => prev.filter((v) => v.id !== id));
              Alert.alert("Success", "Video deleted successfully");
            } else {
              if (result.shouldLogout) {
                Alert.alert("Session Expired", "Please login again");
                logout();
              } else {
                Alert.alert("Error", result.message || "Failed to delete video");
              }
            }
          } catch (e) {
            console.error("deleteVideo error:", e);
            Alert.alert("Error", "Failed to delete video");
          }
        },
      },
    ]);
  };

  // ---------- Open modal ----------
  const viewVideo = (video: VideoItem) => {
    setSelectedVideo(video);
    setViewModalVisible(true);
  };

  // ---------- Card ----------
  const VideoCard = ({ item }: { item: VideoItem }) => (
    <View style={styles.videoCard}>
      <TouchableOpacity onPress={() => viewVideo(item)} activeOpacity={0.9}>
        <View style={styles.videoThumbnail}>
          {item.thumbnail ? (
            <Image
              source={{ uri: getVideoUrl(item.thumbnail) }}
              style={styles.thumbnailImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.videoPlaceholder}>
              <MaterialCommunityIcons name="video" size={36} color="#FFFFFF" />
            </View>
          )}

          <View style={styles.durationBadge}>
            <Text style={styles.durationText}>{formatDuration(item.duration)}</Text>
          </View>

          <View style={styles.centerPlayBadge} pointerEvents="none">
            <MaterialCommunityIcons name="play" size={22} color="#FFFFFF" />
          </View>
        </View>
      </TouchableOpacity>

      <View style={styles.videoInfo}>
        <Text style={styles.videoName} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.videoDetails} numberOfLines={1}>
          {formatFileSize(item.size)}
        </Text>
      </View>

      <TouchableOpacity style={styles.deleteButton} onPress={() => deleteVideo(item.id)}>
        <MaterialCommunityIcons name="delete-outline" size={20} color="#FF3B30" />
      </TouchableOpacity>
    </View>
  );

  // ---------- Better UX Video Modal ----------
  const VideoPlayerModal = ({ video }: { video: VideoItem }) => {
    // ✅ stable URL; changes only when selectedVideo changes
    const source = useMemo(() => getVideoUrl(video.uri), [video.uri]);

    // ✅ create player ONCE per source
    const player = useVideoPlayer(source, (p) => {
      p.loop = false;
      p.staysActiveInBackground = false;
      // We will play when it becomes ready (better UX)
    });

    // ✅ reactive events
    const { isPlaying } = useEvent(player, "playingChange", {
      isPlaying: player.playing,
    });

    const { status, error } = useEvent(player, "statusChange", {
      status: player.status,
      error: undefined,
    });

    const isReady = String(status).toLowerCase().includes("ready");
    const isLoading = !isReady && !error; // simple, safe check across platforms

    // ✅ Auto-play when ready (only once)
    const [autoPlayed, setAutoPlayed] = useState(false);
    useEffect(() => {
      if (viewModalVisible && isReady && !autoPlayed) {
        setAutoPlayed(true);
        player.play();
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isReady, viewModalVisible]);

    const close = () => {
      player.pause();
      setViewModalVisible(false);
      setSelectedVideo(null);
    };

    const retry = () => {
      // Simple retry: pause then play again
      player.pause();
      setAutoPlayed(false);
      setTimeout(() => player.play(), 150);
    };

    return (
      <Modal
        visible={viewModalVisible}
        animationType="fade"
        transparent
        onRequestClose={close}
        statusBarTranslucent
      >
        <View style={styles.viewModalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalTopBar}>
              <Text style={styles.modalVideoTitle} numberOfLines={1}>
                {video.name}
              </Text>

              <TouchableOpacity style={styles.modalCloseBtn} onPress={close}>
                <MaterialCommunityIcons name="close" size={22} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            <View style={styles.playerWrap}>
              <VideoView
                player={player}
                style={styles.videoPlayer}
                nativeControls
                allowsFullscreen
                allowsPictureInPicture
                contentFit="contain"
                // ✅ helps Android rendering issues
                surfaceType="textureView"
              />

              {/* ✅ Loading overlay */}
              {isLoading && (
                <View style={styles.loadingOverlay} pointerEvents="none">
                  <ActivityIndicator size="large" color="#FFFFFF" />
                  <Text style={styles.loadingOverlayText}>Loading video…</Text>
                </View>
              )}

              {/* ✅ Error overlay */}
              {!!error && (
                <View style={styles.errorOverlay}>
                  <MaterialCommunityIcons name="alert-circle-outline" size={34} color="#FF3B30" />
                  <Text style={styles.errorTitle}>Video can’t be played</Text>
                  <Text style={styles.errorMsg} numberOfLines={3}>
                    {String(error)}
                  </Text>

                  <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
                    <TouchableOpacity style={styles.retryBtn} onPress={retry}>
                      <MaterialCommunityIcons name="refresh" size={18} color="#001A33" />
                      <Text style={styles.retryBtnText}>Retry</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.closeBtn2} onPress={close}>
                      <Text style={styles.closeBtn2Text}>Close</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}

              {/* ✅ Big Play button only when ready and paused */}
              {isReady && !isPlaying && !error && (
                <TouchableOpacity
                  style={styles.bigPlayBtn}
                  onPress={() => player.play()}
                  activeOpacity={0.9}
                >
                  <MaterialCommunityIcons name="play" size={44} color="#FFFFFF" />
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.modalMetaRow}>
              <View style={styles.metaPill}>
                <MaterialCommunityIcons name="clock-outline" size={14} color="#9CC7FF" />
                <Text style={styles.metaPillText}>{formatDuration(video.duration)}</Text>
              </View>

              <View style={styles.metaPill}>
                <MaterialCommunityIcons name="harddisk" size={14} color="#9CC7FF" />
                <Text style={styles.metaPillText}>{formatFileSize(video.size)}</Text>
              </View>

              <View style={styles.metaPill}>
                <MaterialCommunityIcons name="type" size={14} color="#9CC7FF" />
                <Text style={styles.metaPillText}>Type {video.media_type}</Text>
              </View>
            </View>

            {/* Optional debug row (hide in production) */}
            <Text style={styles.debugLine} numberOfLines={1}>
              Status: {String(status)} • {source}
            </Text>
          </View>
        </View>
      </Modal>
    );
  };

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <MaterialCommunityIcons name="video" size={80} color="#CCCCCC" />
      <Text style={styles.emptyStateTitle}>No Videos Yet</Text>
      <Text style={styles.emptyStateText}>Upload your first video to get started</Text>
      <Text style={styles.emptyStateSubText}>Only videos with media type 6 are shown</Text>

      <TouchableOpacity style={styles.uploadFirstButton} onPress={() => setUploadModalVisible(true)}>
        <Text style={styles.uploadFirstButtonText}>Upload Video</Text>
      </TouchableOpacity>
    </View>
  );

  const LoadingState = () => (
    <View style={styles.loadingState}>
      <ActivityIndicator size="large" color="#007AFF" />
      <Text style={styles.loadingText}>Loading videos…</Text>
      <Text style={styles.loadingSubText}>Please wait</Text>
    </View>
  );

  const totalSize = useMemo(
    () => videos.reduce((acc, v) => acc + (v.size || 0), 0),
    [videos]
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Videos</Text>

        <TouchableOpacity style={styles.uploadButton} onPress={() => setUploadModalVisible(true)}>
          <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* User Info */}
      <View style={styles.userInfo}>
        <Text style={styles.userInfoText}>Uploading as: {userData?.name}</Text>
      </View>

      {/* Stats */}
      {videos.length > 0 && (
        <View style={styles.statsBar}>
          <Text style={styles.statsText}>
            {videos.length} {videos.length === 1 ? "Video" : "Videos"} (Type 6)
          </Text>
          <Text style={styles.statsText}>Total: {formatFileSize(totalSize)}</Text>
        </View>
      )}

      {loading ? (
        <LoadingState />
      ) : (
        <FlatList
          data={videos}
          renderItem={VideoCard}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={EmptyState}
          showsVerticalScrollIndicator={false}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          // ✅ smoother scroll
          initialNumToRender={8}
          windowSize={7}
          maxToRenderPerBatch={10}
          removeClippedSubviews={Platform.OS === "android"}
          getItemLayout={(_, index) => ({
            length: 200,
            offset: 200 * index,
            index,
          })}
        />
      )}

      {/* Upload Modal */}
      <Modal
        visible={uploadModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setUploadModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Upload Video</Text>
              <TouchableOpacity onPress={() => setUploadModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={24} color="#001A33" />
              </TouchableOpacity>
            </View>

            <Text style={styles.uploadInfo}>
              Account: {userData?.name} (ID: {accountId})
            </Text>
            <Text style={styles.mediaTypeNotice}>Video will be saved as media type 6</Text>

            <TextInput
              style={styles.textInput}
              placeholder="Video name (optional)"
              value={videoName}
              onChangeText={setVideoName}
              placeholderTextColor="#999"
            />

            <TouchableOpacity
              style={[styles.pickVideoButton, uploading && styles.pickVideoButtonDisabled]}
              onPress={pickVideo}
              disabled={uploading}
            >
              {uploading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <MaterialCommunityIcons name="video-outline" size={24} color="#FFFFFF" />
                  <Text style={styles.pickVideoButtonText}>Choose from Gallery</Text>
                </>
              )}
            </TouchableOpacity>

            <Text style={styles.uploadHint}>Supported: MP4, MOV, AVI, WMV, FLV, WEBM</Text>
            <Text style={styles.uploadHint}>Tip: MP4 plays fastest & best</Text>
          </View>
        </View>
      </Modal>

      {/* Player Modal */}
      {selectedVideo && <VideoPlayerModal video={selectedVideo} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#001A33" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: "#001A33",
  },
  backButton: { padding: 8 },
  headerTitle: { color: "#FFFFFF", fontSize: 20, fontWeight: "800" },
  uploadButton: { padding: 8 },

  userInfo: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: "rgba(52, 199, 89, 0.10)",
    marginHorizontal: 20,
    borderRadius: 10,
    marginBottom: 10,
  },
  userInfoText: { color: "#34C759", fontSize: 12, textAlign: "center", fontWeight: "600" },

  statsBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: "rgba(255,255,255,0.08)",
    marginHorizontal: 20,
    borderRadius: 12,
    marginBottom: 10,
  },
  statsText: { color: "#FFDFAF", fontSize: 13, fontWeight: "700" },

  listContent: { padding: 10, paddingBottom: 30, flexGrow: 1 },

  videoCard: {
    width: CARD_W,
    margin: 8,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 16,
    overflow: "hidden",
  },
  videoThumbnail: {
    width: "100%",
    height: 125,
    backgroundColor: "#0B223A",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  thumbnailImage: { width: "100%", height: "100%" },
  videoPlaceholder: { width: "100%", height: "100%", justifyContent: "center", alignItems: "center" },

  durationBadge: {
    position: "absolute",
    bottom: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.65)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  durationText: { color: "#FFFFFF", fontSize: 10, fontWeight: "800" },

  centerPlayBadge: {
    position: "absolute",
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
  },

  videoInfo: { padding: 12 },
  videoName: { color: "#FFFFFF", fontSize: 14, fontWeight: "800", marginBottom: 4 },
  videoDetails: { color: "#CFCFCF", fontSize: 12 },

  deleteButton: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: 12,
    padding: 6,
  },

  emptyState: { flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 40, marginTop: 100 },
  emptyStateTitle: { color: "#FFFFFF", fontSize: 18, fontWeight: "900", marginTop: 16, marginBottom: 8 },
  emptyStateText: { color: "#CCCCCC", fontSize: 14, textAlign: "center", marginBottom: 8 },
  emptyStateSubText: { color: "#FF9500", fontSize: 12, textAlign: "center", marginBottom: 20 },

  loadingState: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { color: "#FFFFFF", marginTop: 12, fontSize: 16, fontWeight: "700" },
  loadingSubText: { color: "#9CC7FF", marginTop: 4, fontSize: 12 },

  uploadFirstButton: { backgroundColor: "#007AFF", paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  uploadFirstButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "800" },

  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.50)", justifyContent: "center", alignItems: "center" },
  modalContent: { backgroundColor: "#FFFFFF", borderRadius: 20, padding: 24, width: "85%", maxWidth: 420 },

  modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 14 },
  modalTitle: { fontSize: 20, fontWeight: "900", color: "#001A33" },
  uploadInfo: { color: "#007AFF", fontSize: 14, fontWeight: "700", marginBottom: 4, textAlign: "center" },
  mediaTypeNotice: { color: "#FF9500", fontSize: 12, fontWeight: "700", marginBottom: 16, textAlign: "center" },
  textInput: { borderWidth: 1, borderColor: "#DDDDDD", borderRadius: 12, padding: 14, fontSize: 16, marginBottom: 16, backgroundColor: "#F8F9FA" },

  pickVideoButton: { backgroundColor: "#FF3B30", flexDirection: "row", alignItems: "center", justifyContent: "center", padding: 14, borderRadius: 12, marginBottom: 12 },
  pickVideoButtonDisabled: { backgroundColor: "#CCCCCC" },
  pickVideoButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "900", marginLeft: 8 },
  uploadHint: { color: "#666", fontSize: 12, textAlign: "center", marginBottom: 4 },

  // ---- Player modal UX
  viewModalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.92)", justifyContent: "center", alignItems: "center", padding: 14 },

  modalSheet: {
    width: "100%",
    maxWidth: 560,
    backgroundColor: "#071C2E",
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
  },

  modalTopBar: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  modalVideoTitle: { color: "#FFFFFF", fontSize: 14, fontWeight: "900", flex: 1, paddingRight: 10 },
  modalCloseBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "rgba(255,255,255,0.12)",
    justifyContent: "center",
    alignItems: "center",
  },

  playerWrap: { width: "100%", backgroundColor: "#000" },
  videoPlayer: { width: "100%", height: width * 0.62, maxHeight: 360, backgroundColor: "#000" },

  loadingOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  loadingOverlayText: { color: "#FFFFFF", fontSize: 13, fontWeight: "800" },

  bigPlayBtn: {
    position: "absolute",
    alignSelf: "center",
    top: "40%",
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    alignItems: "center",
  },

  errorOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    padding: 18,
    backgroundColor: "rgba(0,0,0,0.70)",
  },
  errorTitle: { color: "#FFFFFF", fontWeight: "900", fontSize: 16, marginTop: 10 },
  errorMsg: { color: "#D0D0D0", fontSize: 12, textAlign: "center", marginTop: 6 },

  retryBtn: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  retryBtnText: { color: "#001A33", fontWeight: "900" },
  closeBtn2: { backgroundColor: "rgba(255,255,255,0.14)", paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12 },
  closeBtn2Text: { color: "#FFFFFF", fontWeight: "900" },

  modalMetaRow: { flexDirection: "row", gap: 8, padding: 12, justifyContent: "center", flexWrap: "wrap" },
  metaPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  metaPillText: { color: "#DDEBFF", fontSize: 12, fontWeight: "800" },

  debugLine: { color: "rgba(255,255,255,0.35)", fontSize: 10, paddingHorizontal: 12, paddingBottom: 10 },
});
