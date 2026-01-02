// // app/images.tsx
// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import * as ImagePicker from 'expo-image-picker';
// import { router } from 'expo-router';
// import { useState } from 'react';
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

// const { width } = Dimensions.get('window');

// interface ImageItem {
//   id: string;
//   uri: string;
//   name: string;
//   size: number;
//   date: string;
// }

// export default function ImagesScreen() {
//   const [images, setImages] = useState<ImageItem[]>([]);
//   const [uploadModalVisible, setUploadModalVisible] = useState(false);
//   const [imageName, setImageName] = useState('');
//   const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null);
//   const [viewModalVisible, setViewModalVisible] = useState(false);
//   const [uploading, setUploading] = useState(false);

//   const handleBack = () => {
//     router.back();
//   };

//   const pickImage = async () => {
//     try {
//       const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
//       if (status !== 'granted') {
//         Alert.alert('Permission required', 'Sorry, we need camera roll permissions to make this work!');
//         return;
//       }

//       const result = await ImagePicker.launchImageLibraryAsync({
//         mediaTypes: ImagePicker.MediaTypeOptions.Images,
//         allowsEditing: true,
//         aspect: [4, 3],
//         quality: 0.8,
//       });

//       if (!result.canceled && result.assets[0]) {
//         const asset = result.assets[0];
//         const newImage: ImageItem = {
//           id: Date.now().toString(),
//           uri: asset.uri,
//           name: imageName || `Image_${Date.now()}`,
//           size: asset.fileSize || 0,
//           date: new Date().toLocaleDateString(),
//         };
        
//         setUploading(true);
//         // Simulate upload delay
//         setTimeout(() => {
//           setImages(prev => [newImage, ...prev]);
//           setUploadModalVisible(false);
//           setImageName('');
//           setUploading(false);
//           Alert.alert('Success', 'Image uploaded successfully!');
//         }, 1500);
//       }
//     } catch (error) {
//       console.error('Error picking image:', error);
//       Alert.alert('Error', 'Failed to pick image');
//       setUploading(false);
//     }
//   };

//   const deleteImage = (id: string) => {
//     Alert.alert(
//       'Delete Image',
//       'Are you sure you want to delete this image?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: () => {
//             setImages(prev => prev.filter(img => img.id !== id));
//           }
//         }
//       ]
//     );
//   };

//   const viewImage = (image: ImageItem) => {
//     setSelectedImage(image);
//     setViewModalVisible(true);
//   };

//   const formatFileSize = (bytes: number) => {
//     if (bytes === 0) return '0 Bytes';
//     const k = 1024;
//     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(k));
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
//   };

//   const ImageCard = ({ item }: { item: ImageItem }) => (
//     <View style={styles.imageCard}>
//       <TouchableOpacity onPress={() => viewImage(item)}>
//         <Image source={{ uri: item.uri }} style={styles.image} />
//       </TouchableOpacity>
      
//       <View style={styles.imageInfo}>
//         <Text style={styles.imageName} numberOfLines={1}>{item.name}</Text>
//         <Text style={styles.imageDetails}>
//           {formatFileSize(item.size)} • {item.date}
//         </Text>
//       </View>
      
//       <TouchableOpacity 
//         style={styles.deleteButton}
//         onPress={() => deleteImage(item.id)}
//       >
//         <MaterialCommunityIcons name="delete-outline" size={20} color="#FF3B30" />
//       </TouchableOpacity>
//     </View>
//   );

//   const EmptyState = () => (
//     <View style={styles.emptyState}>
//       <MaterialCommunityIcons name="image-multiple" size={80} color="#CCCCCC" />
//       <Text style={styles.emptyStateTitle}>No Images Yet</Text>
//       <Text style={styles.emptyStateText}>
//         Upload your first image to get started
//       </Text>
//       <TouchableOpacity 
//         style={styles.uploadFirstButton}
//         onPress={() => setUploadModalVisible(true)}
//       >
//         <Text style={styles.uploadFirstButtonText}>Upload Image</Text>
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
//         <Text style={styles.headerTitle}>Images</Text>
//         <TouchableOpacity 
//           style={styles.uploadButton}
//           onPress={() => setUploadModalVisible(true)}
//         >
//           <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
//         </TouchableOpacity>
//       </View>

//       {/* Stats Bar */}
//       {images.length > 0 && (
//         <View style={styles.statsBar}>
//           <Text style={styles.statsText}>
//             {images.length} {images.length === 1 ? 'Image' : 'Images'}
//           </Text>
//           <Text style={styles.statsText}>
//             Total Size: {formatFileSize(images.reduce((acc, img) => acc + img.size, 0))}
//           </Text>
//         </View>
//       )}

//       {/* Images Grid */}
//       <FlatList
//         data={images}
//         renderItem={ImageCard}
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
//               <Text style={styles.modalTitle}>Upload Image</Text>
//               <TouchableOpacity onPress={() => setUploadModalVisible(false)}>
//                 <MaterialCommunityIcons name="close" size={24} color="#001A33" />
//               </TouchableOpacity>
//             </View>

//             <TextInput
//               style={styles.textInput}
//               placeholder="Image name (optional)"
//               value={imageName}
//               onChangeText={setImageName}
//               placeholderTextColor="#999"
//             />

//             <TouchableOpacity 
//               style={styles.pickImageButton}
//               onPress={pickImage}
//               disabled={uploading}
//             >
//               {uploading ? (
//                 <ActivityIndicator color="#FFFFFF" />
//               ) : (
//                 <>
//                   <MaterialCommunityIcons name="image-outline" size={24} color="#FFFFFF" />
//                   <Text style={styles.pickImageButtonText}>Choose from Gallery</Text>
//                 </>
//               )}
//             </TouchableOpacity>

//             <Text style={styles.uploadHint}>
//               Supported formats: JPG, PNG, WEBP
//             </Text>
//           </View>
//         </View>
//       </Modal>

//       {/* Image View Modal */}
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
          
//           {selectedImage && (
//             <>
//               <Image 
//                 source={{ uri: selectedImage.uri }} 
//                 style={styles.fullImage}
//                 resizeMode="contain"
//               />
              
//               <View style={styles.imageDetailsPanel}>
//                 <Text style={styles.detailName}>{selectedImage.name}</Text>
//                 <Text style={styles.detailText}>
//                   Size: {formatFileSize(selectedImage.size)}
//                 </Text>
//                 <Text style={styles.detailText}>
//                   Date: {selectedImage.date}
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
//   imageCard: {
//     flex: 1,
//     margin: 8,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     borderRadius: 16,
//     overflow: 'hidden',
//     maxWidth: (width - 48) / 2,
//   },
//   image: {
//     width: '100%',
//     height: 150,
//     backgroundColor: '#f0f0f0',
//   },
//   imageInfo: {
//     padding: 12,
//   },
//   imageName: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   imageDetails: {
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
//   textInput: {
//     borderWidth: 1,
//     borderColor: '#DDDDDD',
//     borderRadius: 12,
//     padding: 16,
//     fontSize: 16,
//     marginBottom: 20,
//     backgroundColor: '#F8F9FA',
//   },
//   pickImageButton: {
//     backgroundColor: '#007AFF',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 12,
//   },
//   pickImageButtonText: {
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
//   fullImage: {
//     width: width * 0.9,
//     height: width * 0.9,
//   },
//   imageDetailsPanel: {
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



// // app/images.tsx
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
// import { ImageItem, imagesApi } from '../services/images';

// const { width } = Dimensions.get('window');
// const ACCOUNT_ID = 9; // Your account ID

// export default function ImagesScreen() {
//   const [images, setImages] = useState<ImageItem[]>([]);
//   const [uploadModalVisible, setUploadModalVisible] = useState(false);
//   const [imageName, setImageName] = useState('');
//   const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null);
//   const [viewModalVisible, setViewModalVisible] = useState(false);
//   const [uploading, setUploading] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);

//   // Load images on component mount
//   useEffect(() => {
//     loadImages();
//   }, []);

//   const loadImages = async () => {
//     try {
//       setLoading(true);
//       const result = await imagesApi.getImages(ACCOUNT_ID);
      
//       if (result.success && result.data) {
//         setImages(result.data);
//       } else {
//         Alert.alert('Error', result.message || 'Failed to load images');
//       }
//     } catch (error) {
//       console.error('Load images error:', error);
//       Alert.alert('Error', 'Failed to load images');
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   const handleRefresh = () => {
//     setRefreshing(true);
//     loadImages();
//   };

//   const handleBack = () => {
//     router.back();
//   };

//   const pickImage = async () => {
//     try {
//       const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
//       if (status !== 'granted') {
//         Alert.alert('Permission required', 'Sorry, we need camera roll permissions to make this work!');
//         return;
//       }

//       const result = await ImagePicker.launchImageLibraryAsync({
//         mediaTypes: ImagePicker.MediaTypeOptions.Images,
//         allowsEditing: true,
//         aspect: [4, 3],
//         quality: 0.8,
//       });

//       if (!result.canceled && result.assets[0]) {
//         await uploadImage(result.assets[0]);
//       }
//     } catch (error) {
//       console.error('Error picking image:', error);
//       Alert.alert('Error', 'Failed to pick image');
//       setUploading(false);
//     }
//   };

//   const uploadImage = async (asset: ImagePicker.ImagePickerAsset) => {
//     try {
//       setUploading(true);

//       // Create FormData
//       const formData = new FormData();
      
//       // Get file extension
//       const fileExtension = asset.uri.split('.').pop();
//       const fileName = imageName || `image_${Date.now()}.${fileExtension}`;
      
//       // @ts-ignore
//       formData.append('file', {
//         uri: asset.uri,
//         type: `image/${fileExtension}`,
//         name: fileName,
//       });
//       formData.append('account', ACCOUNT_ID.toString());
//       formData.append('media_type', '1');

//       const result = await imagesApi.uploadImage(formData);
//       console.log(result,'result')  

//       if (result.success) {
//         Alert.alert('Success', 'Image uploaded successfully!');
//         setUploadModalVisible(false);
//         setImageName('');
//         // Reload images to show the new one
//         loadImages();
//       } else {
//         Alert.alert('Upload Failed', result.message || 'Please try again');
//       }
//     } catch (error) {
//       console.error('Upload error:', error);
//       Alert.alert('Error', 'Failed to upload image');
//     } finally {
//       setUploading(false);
//     }
//   };

//   const deleteImage = async (id: string) => {
//     Alert.alert(
//       'Delete Image',
//       'Are you sure you want to delete this image?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               const result = await imagesApi.deleteImage(id);
              
//               if (result.success) {
//                 setImages(prev => prev.filter(img => img.id !== id));
//                 Alert.alert('Success', 'Image deleted successfully');
//               } else {
//                 Alert.alert('Error', result.message || 'Failed to delete image');
//               }
//             } catch (error) {
//               console.error('Delete error:', error);
//               Alert.alert('Error', 'Failed to delete image');
//             }
//           }
//         }
//       ]
//     );
//   };

//   const viewImage = (image: ImageItem) => {
//     setSelectedImage(image);
//     setViewModalVisible(true);
//   };

//   const formatFileSize = (bytes: number) => {
//     if (bytes === 0) return '0 Bytes';
//     const k = 1024;
//     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(k));
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
//   };

//   const ImageCard = ({ item }: { item: ImageItem }) => (
//     <View style={styles.imageCard}>
//       <TouchableOpacity onPress={() => viewImage(item)}>
//         <Image source={{ uri: item.uri }} style={styles.image} />
//         {uploading && item.id === 'uploading' && (
//           <View style={styles.uploadingOverlay}>
//             <ActivityIndicator size="large" color="#FFFFFF" />
//             <Text style={styles.uploadingText}>Uploading...</Text>
//           </View>
//         )}
//       </TouchableOpacity>
      
//       <View style={styles.imageInfo}>
//         <Text style={styles.imageName} numberOfLines={1}>{item.name}</Text>
//         <Text style={styles.imageDetails}>
//           {formatFileSize(item.size)} • {item.date}
//         </Text>
//       </View>
      
//       <TouchableOpacity 
//         style={styles.deleteButton}
//         onPress={() => deleteImage(item.id)}
//       >
//         <MaterialCommunityIcons name="delete-outline" size={20} color="#FF3B30" />
//       </TouchableOpacity>
//     </View>
//   );

//   const EmptyState = () => (
//     <View style={styles.emptyState}>
//       <MaterialCommunityIcons name="image-multiple" size={80} color="#CCCCCC" />
//       <Text style={styles.emptyStateTitle}>No Images Yet</Text>
//       <Text style={styles.emptyStateText}>
//         Upload your first image to get started
//       </Text>
//       <TouchableOpacity 
//         style={styles.uploadFirstButton}
//         onPress={() => setUploadModalVisible(true)}
//       >
//         <Text style={styles.uploadFirstButtonText}>Upload Image</Text>
//       </TouchableOpacity>
//     </View>
//   );

//   const LoadingState = () => (
//     <View style={styles.loadingState}>
//       <ActivityIndicator size="large" color="#007AFF" />
//       <Text style={styles.loadingText}>Loading images...</Text>
//     </View>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={handleBack} style={styles.backButton}>
//           <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Images</Text>
//         <TouchableOpacity 
//           style={styles.uploadButton}
//           onPress={() => setUploadModalVisible(true)}
//         >
//           <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
//         </TouchableOpacity>
//       </View>

//       {/* Stats Bar */}
//       {images.length > 0 && (
//         <View style={styles.statsBar}>
//           <Text style={styles.statsText}>
//             {images.length} {images.length === 1 ? 'Image' : 'Images'}
//           </Text>
//           <Text style={styles.statsText}>
//             Total Size: {formatFileSize(images.reduce((acc, img) => acc + img.size, 0))}
//           </Text>
//         </View>
//       )}

//       {/* Images Grid */}
//       {loading ? (
//         <LoadingState />
//       ) : (
//         <FlatList
//           data={images}
//           renderItem={ImageCard}
//           keyExtractor={item => item.id}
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
//         transparent={true}
//         onRequestClose={() => setUploadModalVisible(false)}
//       >
//         <View style={styles.modalOverlay}>
//           <View style={styles.modalContent}>
//             <View style={styles.modalHeader}>
//               <Text style={styles.modalTitle}>Upload Image</Text>
//               <TouchableOpacity onPress={() => setUploadModalVisible(false)}>
//                 <MaterialCommunityIcons name="close" size={24} color="#001A33" />
//               </TouchableOpacity>
//             </View>

//             <TextInput
//               style={styles.textInput}
//               placeholder="Image name (optional)"
//               value={imageName}
//               onChangeText={setImageName}
//               placeholderTextColor="#999"
//             />

//             <TouchableOpacity 
//               style={[styles.pickImageButton, uploading && styles.pickImageButtonDisabled]}
//               onPress={pickImage}
//               disabled={uploading}
//             >
//               {uploading ? (
//                 <ActivityIndicator color="#FFFFFF" />
//               ) : (
//                 <>
//                   <MaterialCommunityIcons name="image-outline" size={24} color="#FFFFFF" />
//                   <Text style={styles.pickImageButtonText}>Choose from Gallery</Text>
//                 </>
//               )}
//             </TouchableOpacity>

//             <Text style={styles.uploadHint}>
//               Supported formats: JPG, PNG, WEBP
//             </Text>
//           </View>
//         </View>
//       </Modal>

//       {/* Image View Modal */}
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
          
//           {selectedImage && (
//             <>
//               <Image 
//                 source={{ uri: selectedImage.uri }} 
//                 style={styles.fullImage}
//                 resizeMode="contain"
//               />
              
//               <View style={styles.imageDetailsPanel}>
//                 <Text style={styles.detailName}>{selectedImage.name}</Text>
//                 <Text style={styles.detailText}>
//                   Size: {formatFileSize(selectedImage.size)}
//                 </Text>
//                 <Text style={styles.detailText}>
//                   Date: {selectedImage.date}
//                 </Text>
//                 <Text style={styles.detailText}>
//                   Account: {selectedImage.account || ACCOUNT_ID}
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
//   imageCard: {
//     flex: 1,
//     margin: 8,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     borderRadius: 16,
//     overflow: 'hidden',
//     maxWidth: (width - 48) / 2,
//   },
//   image: {
//     width: '100%',
//     height: 150,
//     backgroundColor: '#f0f0f0',
//   },
//   imageInfo: {
//     padding: 12,
//   },
//   imageName: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   imageDetails: {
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
//     marginBottom: 20,
//     backgroundColor: '#F8F9FA',
//   },
//   pickImageButton: {
//     backgroundColor: '#007AFF',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 12,
//   },
//   pickImageButtonDisabled: {
//     backgroundColor: '#CCCCCC',
//   },
//   pickImageButtonText: {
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
//   fullImage: {
//     width: width * 0.9,
//     height: width * 0.9,
//   },
//   imageDetailsPanel: {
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

// const { width } = Dimensions.get('window');
// const BASE_URL = "https://viewsync.cloud/api";

// // Image interface
// interface ImageItem {
//   id: string;
//   name: string;
//   uri: string;
//   size: number;
//   date: string;
//   account: string;
// }

// // Images API service functions without token
// const imagesApi = {
//   // Get images for a specific account
//   getImages: async (accountId: number) => {
//     try {
//       const response = await fetch(`${BASE_URL}/media/?account=${accountId}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//       });

//       const result = await response.json();
      
//       if (result.status === 'success' && result.data) {
//         // Transform API response to match ImageItem interface
//         const transformedData = result.data.map((item: any) => ({
//           id: item.id.toString(),
//           name: item.name || `Image_${item.id}`,
//           uri: item.file || item.uri,
//           size: item.size || 0,
//           date: item.created_at ? new Date(item.created_at).toLocaleDateString() : 'Unknown',
//           account: item.account?.toString() || accountId.toString(),
//         }));
        
//         return { success: true, data: transformedData };
//       } else {
//         return { success: false, message: result.message || 'Failed to fetch images' };
//       }
//     } catch (error) {
//       console.error('Get images error:', error);
//       return { success: false, message: 'Network error' };
//     }
//   },

//   // Upload image without token
//   uploadImage: async (formData: FormData) => {
//     try {
//       const response = await fetch(`${BASE_URL}/media/`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'multipart/form-data',
//         },
//         body: formData,
//       });

//       const result = await response.json();
      
//       if (result.status === 'success') {
//         return { success: true, data: result.data };
//       } else {
//         return { success: false, message: result.message || 'Upload failed' };
//       }
//     } catch (error) {
//       console.error('Upload image error:', error);
//       return { success: false, message: 'Network error' };
//     }
//   },

//   // Delete image without token
//   deleteImage: async (id: string) => {
//     try {
//       const response = await fetch(`${BASE_URL}/media/${id}/`, {
//         method: 'DELETE',
//       });

//       const result = await response.json();
      
//       if (result.status === 'success') {
//         return { success: true };
//       } else {
//         return { success: false, message: result.message || 'Delete failed' };
//       }
//     } catch (error) {
//       console.error('Delete image error:', error);
//       return { success: false, message: 'Network error' };
//     }
//   },
// };

// export default function ImagesScreen() {
//   const { userData } = useAuth();
//   const [images, setImages] = useState<ImageItem[]>([]);
//   const [uploadModalVisible, setUploadModalVisible] = useState(false);
//   const [imageName, setImageName] = useState('');
//   const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null);
//   const [viewModalVisible, setViewModalVisible] = useState(false);
//   const [uploading, setUploading] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);

//   // Get user ID from AuthContext
//   const userId = userData?.id;

//   // Load images on component mount or when userId changes
//   useEffect(() => {
//     if (userId) {
//       loadImages();
//     }
//   }, [userId]);
//   console.log(images,'images')

//   const loadImages = async () => {
//     if (!userId) {
//       Alert.alert('Error', 'User not authenticated');
//       setLoading(false);
//       return;
//     }

//     try {
//       setLoading(true);
//       const result = await imagesApi.getImages(userId);
      
//       if (result.success && result.data) {
//         setImages(result.data);
//       } else {
//         Alert.alert('Error', result.message || 'Failed to load images');
//       }
//     } catch (error) {
//       console.error('Load images error:', error);
//       Alert.alert('Error', 'Failed to load images');
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   const handleRefresh = () => {
//     setRefreshing(true);
//     loadImages();
//   };

//   const handleBack = () => {
//     router.back();
//   };

//   const pickImage = async () => {
//     try {
//       const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
//       if (status !== 'granted') {
//         Alert.alert('Permission required', 'Sorry, we need camera roll permissions to make this work!');
//         return;
//       }

//       const result = await ImagePicker.launchImageLibraryAsync({
//         mediaTypes: ImagePicker.MediaTypeOptions.Images,
//         allowsEditing: true,
//         aspect: [4, 3],
//         quality: 0.8,
//       });

//       if (!result.canceled && result.assets[0]) {
//         await uploadImage(result.assets[0]);
//       }
//     } catch (error) {
//       console.error('Error picking image:', error);
//       Alert.alert('Error', 'Failed to pick image');
//       setUploading(false);
//     }
//   };

//   const uploadImage = async (asset: ImagePicker.ImagePickerAsset) => {
//     if (!userId) {
//       Alert.alert('Error', 'User not authenticated');
//       return;
//     }

//     try {
//       setUploading(true);

//       // Create FormData according to your API requirements
//       const formData = new FormData();
      
//       // Get file extension
//       const fileExtension = asset.uri.split('.').pop() || 'jpg';
//       const fileName = imageName || `image_${Date.now()}.${fileExtension}`;
      
//       // Append file
//       formData.append('file', {
//         uri: asset.uri,
//         type: `image/${fileExtension}`,
//         name: fileName,
//       } as any);
      
//       // Append account ID and media type as required by your API
//       formData.append('account', userId.toString());
//       formData.append('media_type', '1');

//       console.log('Uploading image for account:', userId);
      
//       const result = await imagesApi.uploadImage(formData);
//       console.log('Upload result:', result);  

//       if (result.success) {
//         Alert.alert('Success', 'Image uploaded successfully!');
//         setUploadModalVisible(false);
//         setImageName('');
//         // Reload images to show the new one
//         loadImages();
//       } else {
//         Alert.alert('Upload Failed', result.message || 'Please try again');
//       }
//     } catch (error) {
//       console.error('Upload error:', error);
//       Alert.alert('Error', 'Failed to upload image');
//     } finally {
//       setUploading(false);
//     }
//   };

//   const deleteImage = async (id: string) => {
//     Alert.alert(
//       'Delete Image',
//       'Are you sure you want to delete this image?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               const result = await imagesApi.deleteImage(id);
              
//               if (result.success) {
//                 setImages(prev => prev.filter(img => img.id !== id));
//                 Alert.alert('Success', 'Image deleted successfully');
//               } else {
//                 Alert.alert('Error', result.message || 'Failed to delete image');
//               }
//             } catch (error) {
//               console.error('Delete error:', error);
//               Alert.alert('Error', 'Failed to delete image');
//             }
//           }
//         }
//       ]
//     );
//   };

//   const viewImage = (image: ImageItem) => {
//     setSelectedImage(image);
//     setViewModalVisible(true);
//   };

//   const formatFileSize = (bytes: number) => {
//     if (bytes === 0) return '0 Bytes';
//     const k = 1024;
//     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(k));
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
//   };

//   const ImageCard = ({ item }: { item: ImageItem }) => (
    
//     <View style={styles.imageCard}>
//       <TouchableOpacity onPress={() => viewImage(item)}>
//         <Image source={{ uri: `https://viewsync.cloud/${item.uri}` }} style={styles.image} />
//         {uploading && item.id === 'uploading' && (
//           <View style={styles.uploadingOverlay}>
//             <ActivityIndicator size="large" color="#FFFFFF" />
//             <Text style={styles.uploadingText}>Uploading...</Text>
//           </View>
//         )}
//       </TouchableOpacity>
      
//       <View style={styles.imageInfo}>
//         <Text style={styles.imageName} numberOfLines={1}>{item.name}</Text>
//         <Text style={styles.imageDetails}>
//           {formatFileSize(item.size)} • {item.date}
//         </Text>
//       </View>
      
//       <TouchableOpacity 
//         style={styles.deleteButton}
//         onPress={() => deleteImage(item.id)}
//       >
//         <MaterialCommunityIcons name="delete-outline" size={20} color="#FF3B30" />
//       </TouchableOpacity>
//     </View>
//   );

//   const EmptyState = () => (
//     <View style={styles.emptyState}>
//       <MaterialCommunityIcons name="image-multiple" size={80} color="#CCCCCC" />
//       <Text style={styles.emptyStateTitle}>No Images Yet</Text>
//       <Text style={styles.emptyStateText}>
//         Upload your first image to get started
//       </Text>
//       <TouchableOpacity 
//         style={styles.uploadFirstButton}
//         onPress={() => setUploadModalVisible(true)}
//       >
//         <Text style={styles.uploadFirstButtonText}>Upload Image</Text>
//       </TouchableOpacity>
//     </View>
//   );

//   const LoadingState = () => (
//     <View style={styles.loadingState}>
//       <ActivityIndicator size="large" color="#007AFF" />
//       <Text style={styles.loadingText}>Loading images...</Text>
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
//           <Text style={styles.headerTitle}>Images</Text>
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
//         {images.length > 0 && (
//           <View style={styles.statsBar}>
//             <Text style={styles.statsText}>
//               {images.length} {images.length === 1 ? 'Image' : 'Images'}
//             </Text>
//             <Text style={styles.statsText}>
//               Total Size: {formatFileSize(images.reduce((acc, img) => acc + img.size, 0))}
//             </Text>
//           </View>
//         )}

//         {/* Images Grid */}
//         {loading ? (
//           <LoadingState />
//         ) : (
//           <FlatList
//             data={images}
//             renderItem={ImageCard}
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
//                 <Text style={styles.modalTitle}>Upload Image</Text>
//                 <TouchableOpacity onPress={() => setUploadModalVisible(false)}>
//                   <MaterialCommunityIcons name="close" size={24} color="#001A33" />
//                 </TouchableOpacity>
//               </View>

//               <Text style={styles.uploadInfo}>
//                 Account: {userData?.name} (ID: {userId})
//               </Text>

//               <TextInput
//                 style={styles.textInput}
//                 placeholder="Image name (optional)"
//                 value={imageName}
//                 onChangeText={setImageName}
//                 placeholderTextColor="#999"
//               />

//               <TouchableOpacity 
//                 style={[styles.pickImageButton, uploading && styles.pickImageButtonDisabled]}
//                 onPress={pickImage}
//                 disabled={uploading}
//               >
//                 {uploading ? (
//                   <ActivityIndicator color="#FFFFFF" />
//                 ) : (
//                   <>
//                     <MaterialCommunityIcons name="image-outline" size={24} color="#FFFFFF" />
//                     <Text style={styles.pickImageButtonText}>Choose from Gallery</Text>
//                   </>
//                 )}
//               </TouchableOpacity>

//               <Text style={styles.uploadHint}>
//                 Supported formats: JPG, PNG, WEBP
//               </Text>
//             </View>
//           </View>
//         </Modal>

//         {/* Image View Modal */}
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
            
//             {selectedImage && (
//               <>
//                 <Image 
//                   source={{ uri: selectedImage.uri }} 
//                   style={styles.fullImage}
//                   resizeMode="contain"
//                 />
                
//                 <View style={styles.imageDetailsPanel}>
//                   <Text style={styles.detailName}>{selectedImage.name}</Text>
//                   <Text style={styles.detailText}>
//                     Size: {formatFileSize(selectedImage.size)}
//                   </Text>
//                   <Text style={styles.detailText}>
//                     Date: {selectedImage.date}
//                   </Text>
//                   <Text style={styles.detailText}>
//                     Account ID: {selectedImage.account}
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
//   imageCard: {
//     flex: 1,
//     margin: 8,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     borderRadius: 16,
//     overflow: 'hidden',
//     maxWidth: (width - 48) / 2,
//   },
//   image: {
//     width: '100%',
//     height: 150,
//     // backgroundColor: '#f0f0f0',
//   },
//   imageInfo: {
//     padding: 12,
//   },
//   imageName: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   imageDetails: {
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
//   pickImageButton: {
//     backgroundColor: '#007AFF',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 12,
//   },
//   pickImageButtonDisabled: {
//     backgroundColor: '#CCCCCC',
//   },
//   pickImageButtonText: {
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
//   fullImage: {
//     width: width * 0.9,
//     height: width * 0.9,
//   },
//   imageDetailsPanel: {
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
//   TouchableOpacity,
//   View
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { useAuth } from '../context/AuthContext';
// import { ImageItem, imagesApi } from '../services/api';

// const { width } = Dimensions.get('window');

// export default function ImagesScreen() {
//   const { userData } = useAuth();
//   const [images, setImages] = useState<ImageItem[]>([]);
//   const [uploadModalVisible, setUploadModalVisible] = useState(false);
//   const [imageName, setImageName] = useState('');
//   const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null);
//   const [viewModalVisible, setViewModalVisible] = useState(false);
//   const [uploading, setUploading] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);

//   // Get user ID from AuthContext
//   const userId = userData?.id;

//   // Load images on component mount or when userId changes
//   useEffect(() => {
//     if (userId) {
//       loadImages();
//     }
//   }, [userId]);
  
//   console.log(images, 'images');

//   const loadImages = async () => {
//     if (!userId) {
//       Alert.alert('Error', 'User not authenticated');
//       setLoading(false);
//       return;
//     }

//     try {
//       setLoading(true);
//       const result = await imagesApi.getImages(userId);
      
//       if (result.success && result.data) {
//         setImages(result.data);
//       } else {
//         Alert.alert('Error', result.message || 'Failed to load images');
//       }
//     } catch (error) {
//       console.error('Load images error:', error);
//       Alert.alert('Error', 'Failed to load images');
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   const handleRefresh = () => {
//     setRefreshing(true);
//     loadImages();
//   };

//   const handleBack = () => {
//     router.back();
//   };

//   const pickImage = async () => {
//     try {
//       const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
//       if (status !== 'granted') {
//         Alert.alert('Permission required', 'Sorry, we need camera roll permissions to make this work!');
//         return;
//       }

//       const result = await ImagePicker.launchImageLibraryAsync({
//         mediaTypes: ImagePicker.MediaTypeOptions.Images,
//         allowsEditing: true,
//         aspect: [4, 3],
//         quality: 0.8,
//       });

//       if (!result.canceled && result.assets[0]) {
//         await uploadImage(result.assets[0]);
//       }
//     } catch (error) {
//       console.error('Error picking image:', error);
//       Alert.alert('Error', 'Failed to pick image');
//       setUploading(false);
//     }
//   };

//   const uploadImage = async (asset: ImagePicker.ImagePickerAsset) => {
//     if (!userId) {
//       Alert.alert('Error', 'User not authenticated');
//       return;
//     }

//     console.log(userId,'userId')

//     try {
//       setUploading(true);

//       // Validate file type
//       const fileExtension = asset.uri.split('.').pop()?.toLowerCase() || '';
//       const allowedExtensions = ['jpg', 'jpeg', 'png', ];
      
//       if (!allowedExtensions.includes(fileExtension)) {
//         Alert.alert('Invalid File Type', 'Please select a JPG, JPEG, PNG,');
//         setUploading(false);
//         return;
//       }

//       // Create FormData according to your API requirements
//       const formData = new FormData();
      
//       const fileName = imageName || `image_${Date.now()}.${fileExtension}`;
      
//       // Append file with proper MIME type
//       const mimeType = fileExtension === 'jpg' || fileExtension === 'jpeg' 
//         ? 'image/jpeg' 
//         : fileExtension === 'png' 
//         ? 'image/png' 
//         : 'image/webp';

//       formData.append('file', {
//         uri: asset.uri,
//         type: mimeType,
//         name: fileName,
//       } as any);
      
//       // Append account ID and media type as required by your API
//       formData.append('account', userId.toString());
//       formData.append('media_type', '5');

//       console.log('Uploading image for account:', userId);
//       console.log('File details:', { fileName, fileExtension, mimeType });
      
//       const result = await imagesApi.uploadImage(formData);
//       console.log('Upload result:', result);  

//       if (result.success) {
//         Alert.alert('Success', 'Image uploaded successfully!');
//         setUploadModalVisible(false);
//         setImageName('');
//         // Reload images to show the new one
//         loadImages();
//       } else {
//         Alert.alert('Upload Failed', result.message || 'Please try again');
//       }
//     } catch (error) {
//       console.error('Upload error:', error);
//       Alert.alert('Error', 'Failed to upload image');
//     } finally {
//       setUploading(false);
//     }
//   };

//   const deleteImage = async (id: string) => {
//     Alert.alert(
//       'Delete Image',
//       'Are you sure you want to delete this image?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               const result = await imagesApi.deleteImage(id);
              
//               if (result.success) {
//                 setImages(prev => prev.filter(img => img.id !== id));
//                 Alert.alert('Success', 'Image deleted successfully');
//               } else {
//                 Alert.alert('Error', result.message || 'Failed to delete image');
//               }
//             } catch (error) {
//               console.error('Delete error:', error);
//               Alert.alert('Error', 'Failed to delete image');
//             }
//           }
//         }
//       ]
//     );
//   };

//   const viewImage = (image: ImageItem) => {
//     setSelectedImage(image);
//     setViewModalVisible(true);
//   };

//   const formatFileSize = (bytes: number) => {
//     if (bytes === 0) return '0 Bytes';
//     const k = 1024;
//     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(k));
//     return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
//   };

//   const ImageCard = ({ item }: { item: ImageItem }) => (
//     <View style={styles.imageCard}>
//       <TouchableOpacity onPress={() => viewImage(item)}>
//         <Image source={{ uri: `https://viewsync.cloud/${item.uri}` }} style={styles.image} />
//         {uploading && item.id === 'uploading' && (
//           <View style={styles.uploadingOverlay}>
//             <ActivityIndicator size="large" color="#FFFFFF" />
//             <Text style={styles.uploadingText}>Uploading...</Text>
//           </View>
//         )}
//       </TouchableOpacity>
      
//       <View style={styles.imageInfo}>
//         <Text style={styles.imageName} numberOfLines={1}>{item.name}</Text>
//         <Text style={styles.imageDetails}>
//           {formatFileSize(item.size)} • {item.date}
//         </Text>
//       </View>
      
//       <TouchableOpacity 
//         style={styles.deleteButton}
//         onPress={() => deleteImage(item.id)}
//       >
//         <MaterialCommunityIcons name="delete-outline" size={20} color="#FF3B30" />
//       </TouchableOpacity>
//     </View>
//   );

//   const EmptyState = () => (
//     <View style={styles.emptyState}>
//       <MaterialCommunityIcons name="image-multiple" size={80} color="#CCCCCC" />
//       <Text style={styles.emptyStateTitle}>No Images Yet</Text>
//       <Text style={styles.emptyStateText}>
//         Upload your first image to get started
//       </Text>
//       <TouchableOpacity 
//         style={styles.uploadFirstButton}
//         onPress={() => setUploadModalVisible(true)}
//       >
//         <Text style={styles.uploadFirstButtonText}>Upload Image</Text>
//       </TouchableOpacity>
//     </View>
//   );

//   const LoadingState = () => (
//     <View style={styles.loadingState}>
//       <ActivityIndicator size="large" color="#007AFF" />
//       <Text style={styles.loadingText}>Loading images...</Text>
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
//           <Text style={styles.headerTitle}>Images</Text>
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
//         {images.length > 0 && (
//           <View style={styles.statsBar}>
//             <Text style={styles.statsText}>
//               {images.length} {images.length === 1 ? 'Image' : 'Images'}
//             </Text>
//             <Text style={styles.statsText}>
//               Total Size: {formatFileSize(images.reduce((acc, img) => acc + img.size, 0))}
//             </Text>
//           </View>
//         )}

//         {/* Images Grid */}
//         {loading ? (
//           <LoadingState />
//         ) : (
//           <FlatList
//             data={images}
//             renderItem={ImageCard}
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
//                 <Text style={styles.modalTitle}>Upload Image</Text>
//                 <TouchableOpacity onPress={() => setUploadModalVisible(false)}>
//                   <MaterialCommunityIcons name="close" size={24} color="#001A33" />
//                 </TouchableOpacity>
//               </View>

//               <Text style={styles.uploadInfo}>
//                 Account: {userData?.name} (ID: {userId})
//               </Text>

//               {/* <TextInput
//                 style={styles.textInput}
//                 placeholder="Image name (optional)"
//                 value={imageName}
//                 onChangeText={setImageName}
//                 placeholderTextColor="#999"
//               /> */}

//               <TouchableOpacity 
//                 style={[styles.pickImageButton, uploading && styles.pickImageButtonDisabled]}
//                 onPress={pickImage}
//                 disabled={uploading}
//               >
//                 {uploading ? (
//                   <ActivityIndicator color="#FFFFFF" />
//                 ) : (
//                   <>
//                     <MaterialCommunityIcons name="image-outline" size={24} color="#FFFFFF" />
//                     <Text style={styles.pickImageButtonText}>Choose from Gallery</Text>
//                   </>
//                 )}
//               </TouchableOpacity>

//               <Text style={styles.uploadHint}>
//                 Supported formats: JPG, JPEG, PNG, WEBP
//               </Text>
//             </View>
//           </View>
//         </Modal>

//         {/* Image View Modal */}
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
            
//             {selectedImage && (
//               <>
//                 <Image 
//                   source={{ uri: `https://viewsync.cloud/${selectedImage.uri}` }} 
//                   style={styles.fullImage}
//                   resizeMode="contain"
//                 />
                
//                 <View style={styles.imageDetailsPanel}>
//                   <Text style={styles.detailName}>{selectedImage.name}</Text>
//                   <Text style={styles.detailText}>
//                     Size: {formatFileSize(selectedImage.size)}
//                   </Text>
//                   <Text style={styles.detailText}>
//                     Date: {selectedImage.date}
//                   </Text>
//                   <Text style={styles.detailText}>
//                     Account ID: {selectedImage.account}
//                   </Text>
//                 </View>
//               </>
//             )}
//           </View>
//         </Modal>
//       </SafeAreaView>
//     // </ProtectedRoute>
//   );
// }

// const styles = StyleSheet.create({
//   // ... (keep all your existing styles exactly the same)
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
//   imageCard: {
//     flex: 1,
//     margin: 8,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     borderRadius: 16,
//     overflow: 'hidden',
//     maxWidth: (width - 48) / 2,
//   },
//   image: {
//     width: '100%',
//     height: 150,
//   },
//   imageInfo: {
//     padding: 12,
//   },
//   imageName: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   imageDetails: {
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
//   pickImageButton: {
//     backgroundColor: '#007AFF',
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 12,
//   },
//   pickImageButtonDisabled: {
//     backgroundColor: '#CCCCCC',
//   },
//   pickImageButtonText: {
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
//   fullImage: {
//     width: width * 0.9,
//     height: width * 0.9,
//   },
//   imageDetailsPanel: {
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



import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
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
import { ImageItem, imagesApi } from '../services/api';

const { width } = Dimensions.get('window');

export default function ImagesScreen() {
  const { userData, logout } = useAuth();
  const [images, setImages] = useState<ImageItem[]>([]);
  const [uploadModalVisible, setUploadModalVisible] = useState(false);
  const [imageName, setImageName] = useState('');
  const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Get user ID from AuthContext
  const accountId = userData?.account_id || userData?.id;

  // Load images on component mount or when accountId changes
  useEffect(() => {
    if (accountId) {
      loadImages();
    }
  }, [accountId]);
  
  console.log('Images (media_type 5 only):', images);
  console.log('Account ID:', accountId);

  const loadImages = async () => {
    if (!accountId) {
      Alert.alert('Error', 'User account not found');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const result = await imagesApi.getImages(accountId);
      
      if (result.success && result.data) {
        setImages(result.data);
        console.log(`Loaded ${result.data.length} images with media_type 5`);
      } else {
        if (result.shouldLogout) {
          Alert.alert('Session Expired', 'Please login again');
          logout();
        } else {
          Alert.alert('Error', result.message || 'Failed to load images');
        }
      }
    } catch (error) {
      console.error('Load images error:', error);
      Alert.alert('Error', 'Failed to load images');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadImages();
  };

  const handleBack = () => {
    router.back();
  };

  const pickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission required', 'Sorry, we need camera roll permissions to make this work!');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        await uploadImage(result.assets[0]);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image');
      setUploading(false);
    }
  };

  const uploadImage = async (asset: ImagePicker.ImagePickerAsset) => {
    if (!accountId) {
      Alert.alert('Error', 'User account not found');
      return;
    }

    console.log(accountId,'accountId')

    try {
      setUploading(true);

      // Validate file type
      const fileExtension = asset.uri.split('.').pop()?.toLowerCase() || '';
      const allowedExtensions = ['jpg', 'jpeg', 'png', 'webp'];
      
      if (!allowedExtensions.includes(fileExtension)) {
        Alert.alert('Invalid File Type', 'Please select a JPG, JPEG, PNG, or WEBP image.');
        setUploading(false);
        return;
      }

      // Create FormData according to your API requirements
      const formData = new FormData();
      
      const fileName = imageName || `image_${Date.now()}.${fileExtension}`;
      
      // Append file with proper MIME type
      const mimeType = fileExtension === 'jpg' || fileExtension === 'jpeg' 
        ? 'image/jpeg' 
        : fileExtension === 'png' 
        ? 'image/png' 
        : 'image/webp';

      formData.append('file', {
        uri: asset.uri,
        type: mimeType,
        name: fileName,
      } as any);
      
      // Append account ID and media type as 5 for images
      formData.append('account', accountId.toString());
      formData.append('media_type', '5'); // Set to 5 for images

      console.log('Uploading image for account:', accountId);
      console.log('File details:', { fileName, fileExtension, mimeType, media_type: 5 });
      
      const result = await imagesApi.uploadImage(formData);
      console.log('Upload result:', result);  

      if (result.success) {
        Alert.alert('Success', 'Image uploaded successfully!');
        setUploadModalVisible(false);
        setImageName('');
        // Reload images to show the new one
        loadImages();
      } else {
        if (result.shouldLogout) {
          Alert.alert('Session Expired', 'Please login again');
          logout();
        } else {
          Alert.alert('Upload Failed', result.message || 'Please try again');
        }
      }
    } catch (error) {
      console.error('Upload error:', error);
      Alert.alert('Error', 'Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  const deleteImage = async (id: string) => {
    Alert.alert(
      'Delete Image',
      'Are you sure you want to delete this image?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const result = await imagesApi.deleteImage(id);
              
              if (result.success) {
                setImages(prev => prev.filter(img => img.id !== id));
                Alert.alert('Success', 'Image deleted successfully');
              } else {
                if (result.shouldLogout) {
                  Alert.alert('Session Expired', 'Please login again');
                  logout();
                } else {
                  Alert.alert('Error', result.message || 'Failed to delete image');
                }
              }
            } catch (error) {
              console.error('Delete error:', error);
              Alert.alert('Error', 'Failed to delete image');
            }
          }
        }
      ]
    );
  };

  const viewImage = (image: ImageItem) => {
    setSelectedImage(image);
    setViewModalVisible(true);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getImageUrl = (uri: string) => {
    if (uri.startsWith('http')) {
      return uri;
    }
    // If it's a relative path, construct the full URL
    return `https://viewsync.cloud${uri}`;
  };

  const ImageCard = ({ item }: { item: ImageItem }) => (
    <View style={styles.imageCard}>
      <TouchableOpacity onPress={() => viewImage(item)}>
        <Image source={{ uri: getImageUrl(item.uri) }} style={styles.image} />
      </TouchableOpacity>
      
      <View style={styles.imageInfo}>
        <Text style={styles.imageName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.imageDetails}>
          {formatFileSize(item.size)} • {item.date}
        </Text>
        <Text style={styles.mediaTypeBadge}>
          Media Type: {item.media_type}
        </Text>
      </View>
      
      <TouchableOpacity 
        style={styles.deleteButton}
        onPress={() => deleteImage(item.id)}
      >
        <MaterialCommunityIcons name="delete-outline" size={20} color="#FF3B30" />
      </TouchableOpacity>
    </View>
  );

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <MaterialCommunityIcons name="image-multiple" size={80} color="#CCCCCC" />
      <Text style={styles.emptyStateTitle}>No Images Yet</Text>
      <Text style={styles.emptyStateText}>
        Upload your first image to get started
      </Text>
      <Text style={styles.emptyStateSubText}>
        Only images with media type 5 will be shown here
      </Text>
      <TouchableOpacity 
        style={styles.uploadFirstButton}
        onPress={() => setUploadModalVisible(true)}
      >
        <Text style={styles.uploadFirstButtonText}>Upload Image</Text>
      </TouchableOpacity>
    </View>
  );

  const LoadingState = () => (
    <View style={styles.loadingState}>
      <ActivityIndicator size="large" color="#007AFF" />
      <Text style={styles.loadingText}>Loading images...</Text>
      <Text style={styles.loadingSubText}>Filtering media type 5</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Images</Text>
        <TouchableOpacity 
          style={styles.uploadButton}
          onPress={() => setUploadModalVisible(true)}
        >
          <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* User Info */}
      <View style={styles.userInfo}>
        <Text style={styles.userInfoText}>
          Uploading as: {userData?.name}
        </Text>
        {/* <Text style={styles.mediaTypeInfo}>
          Showing only media type 5 images
        </Text> */}
      </View>

      {/* Stats Bar */}
      {images.length > 0 && (
        <View style={styles.statsBar}>
          <Text style={styles.statsText}>
            {images.length}
             {images.length === 1 ? 'Image' : 'Images'}
              {/* (Type 5) */}
          </Text>
          <Text style={styles.statsText}>
            Total Size: {formatFileSize(images.reduce((acc, img) => acc + img.size, 0))}
          </Text>
        </View>
      )}

      {/* Images Grid */}
      {loading ? (
        <LoadingState />
      ) : (
        <FlatList
          data={images}
          renderItem={ImageCard}
          keyExtractor={item => item.id}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={EmptyState}
          showsVerticalScrollIndicator={false}
          refreshing={refreshing}
          onRefresh={handleRefresh}
        />
      )}

      {/* Upload Modal */}
      <Modal
        visible={uploadModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setUploadModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Upload Image</Text>
              <TouchableOpacity onPress={() => setUploadModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={24} color="#001A33" />
              </TouchableOpacity>
            </View>

            <Text style={styles.uploadInfo}>
              Account: {userData?.name} (ID: {accountId})
            </Text>
            <Text style={styles.mediaTypeNotice}>
              Image will be saved as media type 5
            </Text>

            <TouchableOpacity 
              style={[styles.pickImageButton, uploading && styles.pickImageButtonDisabled]}
              onPress={pickImage}
              disabled={uploading}
            >
              {uploading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <MaterialCommunityIcons name="image-outline" size={24} color="#FFFFFF" />
                  <Text style={styles.pickImageButtonText}>Choose from Gallery</Text>
                </>
              )}
            </TouchableOpacity>

            <Text style={styles.uploadHint}>
              Supported formats: JPG, JPEG, PNG, WEBP
            </Text>
            <Text style={styles.uploadHint}>
              Media Type: 5
            </Text>
          </View>
        </View>
      </Modal>

      {/* Image View Modal */}
      <Modal
        visible={viewModalVisible}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setViewModalVisible(false)}
      >
        <View style={styles.viewModalOverlay}>
          <TouchableOpacity 
            style={styles.viewModalClose}
            onPress={() => setViewModalVisible(false)}
          >
            <MaterialCommunityIcons name="close" size={28} color="#FFFFFF" />
          </TouchableOpacity>
          
          {selectedImage && (
            <>
              <Image 
                source={{ uri: getImageUrl(selectedImage.uri) }} 
                style={styles.fullImage}
                resizeMode="contain"
              />
              
              <View style={styles.imageDetailsPanel}>
                <Text style={styles.detailName}>{selectedImage.name}</Text>
                <Text style={styles.detailText}>
                  Size: {formatFileSize(selectedImage.size)}
                </Text>
                <Text style={styles.detailText}>
                  Date: {selectedImage.date}
                </Text>
                <Text style={styles.detailText}>
                  Account ID: {selectedImage.account}
                </Text>
                <Text style={styles.detailText}>
                  Media Type: {selectedImage.media_type}
                </Text>
              </View>
            </>
          )}
        </View>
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
  },
  uploadButton: {
    padding: 8,
  },
  userInfo: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: 'rgba(52, 199, 89, 0.1)',
    marginHorizontal: 20,
    borderRadius: 8,
    marginBottom: 10,
  },
  userInfoText: {
    color: '#34C759',
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '500',
  },
  mediaTypeInfo: {
    color: '#FF9500',
    fontSize: 11,
    textAlign: 'center',
    fontWeight: '500',
    marginTop: 2,
  },
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginHorizontal: 20,
    borderRadius: 12,
    marginBottom: 10,
  },
  statsText: {
    color: '#FFDFAF',
    fontSize: 14,
    fontWeight: '600',
  },
  listContent: {
    padding: 10,
    flexGrow: 1,
  },
  imageCard: {
    flex: 1,
    margin: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    overflow: 'hidden',
    maxWidth: (width - 48) / 2,
  },
  image: {
    width: '100%',
    height: 150,
  },
  imageInfo: {
    padding: 12,
  },
  imageName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  imageDetails: {
    color: '#CCCCCC',
    fontSize: 12,
    marginBottom: 2,
  },
  mediaTypeBadge: {
    color: '#FF9500',
    fontSize: 10,
    fontWeight: '500',
  },
  deleteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 12,
    padding: 6,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    marginTop: 100,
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
    marginBottom: 8,
  },
  emptyStateSubText: {
    color: '#FF9500',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 20,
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
  loadingSubText: {
    color: '#FF9500',
    marginTop: 4,
    fontSize: 12,
  },
  uploadFirstButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  uploadFirstButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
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
    width: '85%',
    maxWidth: 400,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#001A33',
  },
  uploadInfo: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
    textAlign: 'center',
  },
  mediaTypeNotice: {
    color: '#FF9500',
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 16,
    textAlign: 'center',
  },
  pickImageButton: {
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  pickImageButtonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  pickImageButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  uploadHint: {
    color: '#666',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 4,
  },
  viewModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewModalClose: {
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 10,
    padding: 8,
  },
  fullImage: {
    width: width * 0.9,
    height: width * 0.9,
  },
  imageDetailsPanel: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 12,
    padding: 16,
  },
  detailName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  detailText: {
    color: '#CCCCCC',
    fontSize: 14,
    marginBottom: 4,
  },
});