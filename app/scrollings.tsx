// // app/scrollings.tsx
// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { useRef, useState } from 'react';
// import {
//     Animated,
//     Dimensions,
//     FlatList,
//     SafeAreaView,
//     ScrollView,
//     StatusBar,
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     View
// } from 'react-native';

// const { width, height } = Dimensions.get('window');

// interface ScrollingContent {
//   id: string;
//   type: 'text' | 'image' | 'quote' | 'video';
//   title?: string;
//   content: string;
//   duration: number;
//   backgroundColor: string;
//   textColor?: string;
// }

// export default function ScrollingsScreen() {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [isFullscreen, setIsFullscreen] = useState(false);
//   const scrollViewRef = useRef<ScrollView>(null);
//   const flatListRef = useRef<FlatList>(null);
//   const fadeAnim = useRef(new Animated.Value(1)).current;

//   const scrollingContents: ScrollingContent[] = [
//     {
//       id: '1',
//       type: 'text',
//       title: 'Welcome to ViewSync',
//       content: 'Experience seamless content sharing across all your devices with our advanced synchronization technology.',
//       duration: 8,
//       backgroundColor: '#1a237e'
//     },
//     {
//       id: '2',
//       type: 'quote',
//       content: 'The only way to do great work is to love what you do. - Steve Jobs',
//       duration: 6,
//       backgroundColor: '#004d40'
//     },
//     {
//       id: '3',
//       type: 'text',
//       title: 'Easy Pairing',
//       content: 'Connect your devices with just one tap and start sharing content instantly.',
//       duration: 7,
//       backgroundColor: '#311b92'
//     },
//     {
//       id: '4',
//       type: 'image',
//       content: '🎨',
//       title: 'Creative Display',
//       duration: 5,
//       backgroundColor: '#006064'
//     },
//     {
//       id: '5',
//       type: 'quote',
//       content: 'Innovation distinguishes between a leader and a follower. - Steve Jobs',
//       duration: 6,
//       backgroundColor: '#1b5e20'
//     },
//     {
//       id: '6',
//       type: 'text',
//       title: 'Multi-Device Support',
//       content: 'Share content across phones, tablets, laptops, and smart TVs simultaneously.',
//       duration: 8,
//       backgroundColor: '#33691e'
//     }
//   ];

//   const handleBack = () => {
//     router.back();
//   };

//   const togglePlayPause = () => {
//     setIsPlaying(!isPlaying);
//   };

//   const toggleFullscreen = () => {
//     setIsFullscreen(!isFullscreen);
//     fadeControls();
//   };

//   const fadeControls = () => {
//     Animated.sequence([
//       Animated.timing(fadeAnim, {
//         toValue: 0,
//         duration: 300,
//         useNativeDriver: true,
//       }),
//       Animated.timing(fadeAnim, {
//         toValue: 1,
//         duration: 300,
//         useNativeDriver: true,
//         delay: 2000,
//       }),
//     ]).start();
//   };

//   const navigateToSlide = (index: number) => {
//     setCurrentIndex(index);
//     flatListRef.current?.scrollToIndex({ index, animated: true });
//   };

//   const renderContent = (item: ScrollingContent) => {
//     switch (item.type) {
//       case 'text':
//         return (
//           <View style={styles.contentContainer}>
//             {item.title && (
//               <Text style={[styles.title, { color: item.textColor || '#FFFFFF' }]}>
//                 {item.title}
//               </Text>
//             )}
//             <Text style={[styles.contentText, { color: item.textColor || '#FFFFFF' }]}>
//               {item.content}
//             </Text>
//           </View>
//         );
      
//       case 'quote':
//         return (
//           <View style={styles.contentContainer}>
//             <MaterialCommunityIcons 
//               name="format-quote-open" 
//               size={40} 
//               color={item.textColor || '#FFFFFF'} 
//               style={styles.quoteIcon}
//             />
//             <Text style={[styles.quoteText, { color: item.textColor || '#FFFFFF' }]}>
//               {item.content}
//             </Text>
//             <MaterialCommunityIcons 
//               name="format-quote-close" 
//               size={40} 
//               color={item.textColor || '#FFFFFF'} 
//               style={[styles.quoteIcon, styles.quoteIconEnd]}
//             />
//           </View>
//         );
      
//       case 'image':
//         return (
//           <View style={styles.contentContainer}>
//             {item.title && (
//               <Text style={[styles.title, { color: item.textColor || '#FFFFFF' }]}>
//                 {item.title}
//               </Text>
//             )}
//             <Text style={styles.emoji}>{item.content}</Text>
//           </View>
//         );
      
//       default:
//         return null;
//     }
//   };

//   const renderItem = ({ item, index }: { item: ScrollingContent; index: number }) => (
//     <View style={[
//       styles.slide,
//       { backgroundColor: item.backgroundColor }
//     ]}>
//       {renderContent(item)}
      
//       {/* Progress Bar */}
//       <View style={styles.progressBarContainer}>
//         <View style={styles.progressBar}>
//           <View 
//             style={[
//               styles.progressFill,
//               { 
//                 width: `${((index === currentIndex ? 50 : (index < currentIndex ? 100 : 0))) || 0}%`,
//                 backgroundColor: item.textColor || '#FFFFFF'
//               }
//             ]} 
//           />
//         </View>
//       </View>
//     </View>
//   );

//   return (
//     <SafeAreaView style={[styles.container, isFullscreen && styles.fullscreenContainer]}>
//       <StatusBar hidden={isFullscreen} />
      
//       {/* Header - Hidden in fullscreen */}
//       <Animated.View 
//         style={[
//           styles.header,
//           isFullscreen && styles.hidden,
//           { opacity: fadeAnim }
//         ]}
//       >
//         <TouchableOpacity onPress={handleBack} style={styles.backButton}>
//           <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Auto Scrolling</Text>
//         <TouchableOpacity onPress={toggleFullscreen} style={styles.fullscreenButton}>
//           <MaterialCommunityIcons 
//             name={isFullscreen ? "fullscreen-exit" : "fullscreen"} 
//             size={24} 
//             color="#FFFFFF" 
//           />
//         </TouchableOpacity>
//       </Animated.View>

//       {/* Main Content */}
//       <View style={styles.mainContent}>
//         <FlatList
//           ref={flatListRef}
//           data={scrollingContents}
//           renderItem={renderItem}
//           keyExtractor={(item) => item.id}
//           horizontal
//           pagingEnabled
//           showsHorizontalScrollIndicator={false}
//           onMomentumScrollEnd={(event) => {
//             const newIndex = Math.floor(event.nativeEvent.contentOffset.x / width);
//             setCurrentIndex(newIndex);
//           }}
//           style={styles.flatList}
//         />

//         {/* Controls - Hidden in fullscreen */}
//         <Animated.View 
//           style={[
//             styles.controls,
//             isFullscreen && styles.hidden,
//             { opacity: fadeAnim }
//           ]}
//         >
//           <View style={styles.controlRow}>
//             <TouchableOpacity 
//               style={styles.controlButton}
//               onPress={togglePlayPause}
//             >
//               <MaterialCommunityIcons 
//                 name={isPlaying ? "pause" : "play"} 
//                 size={28} 
//                 color="#FFFFFF" 
//               />
//             </TouchableOpacity>

//             <TouchableOpacity 
//               style={styles.controlButton}
//               onPress={() => navigateToSlide(Math.max(0, currentIndex - 1))}
//               disabled={currentIndex === 0}
//             >
//               <MaterialCommunityIcons 
//                 name="skip-previous" 
//                 size={28} 
//                 color={currentIndex === 0 ? "#666" : "#FFFFFF"} 
//               />
//             </TouchableOpacity>

//             <TouchableOpacity 
//               style={styles.controlButton}
//               onPress={() => navigateToSlide(Math.min(scrollingContents.length - 1, currentIndex + 1))}
//               disabled={currentIndex === scrollingContents.length - 1}
//             >
//               <MaterialCommunityIcons 
//                 name="skip-next" 
//                 size={28} 
//                 color={currentIndex === scrollingContents.length - 1 ? "#666" : "#FFFFFF"} 
//               />
//             </TouchableOpacity>
//           </View>

//           {/* Slide Indicators */}
//           <View style={styles.indicators}>
//             {scrollingContents.map((_, index) => (
//               <TouchableOpacity
//                 key={index}
//                 style={[
//                   styles.indicator,
//                   index === currentIndex && styles.indicatorActive
//                 ]}
//                 onPress={() => navigateToSlide(index)}
//               />
//             ))}
//           </View>
//         </Animated.View>
//       </View>

//       {/* Bottom Info - Hidden in fullscreen */}
//       <Animated.View 
//         style={[
//           styles.bottomInfo,
//           isFullscreen && styles.hidden,
//           { opacity: fadeAnim }
//         ]}
//       >
//         <Text style={styles.slideCount}>
//           {currentIndex + 1} / {scrollingContents.length}
//         </Text>
//         <Text style={styles.duration}>
//           Duration: {scrollingContents[currentIndex]?.duration}s
//         </Text>
//       </Animated.View>

//       {/* Fullscreen Tap Area */}
//       {isFullscreen && (
//         <TouchableOpacity 
//           style={styles.fullscreenTapArea}
//           onPress={fadeControls}
//           activeOpacity={1}
//         >
//           <Animated.View style={[styles.fullscreenControls, { opacity: fadeAnim }]}>
//             <TouchableOpacity onPress={toggleFullscreen} style={styles.fullscreenCloseButton}>
//               <MaterialCommunityIcons name="close" size={28} color="#FFFFFF" />
//             </TouchableOpacity>
            
//             <View style={styles.fullscreenControlRow}>
//               <TouchableOpacity onPress={togglePlayPause} style={styles.fullscreenControlButton}>
//                 <MaterialCommunityIcons 
//                   name={isPlaying ? "pause" : "play"} 
//                   size={32} 
//                   color="#FFFFFF" 
//                 />
//               </TouchableOpacity>
//             </View>

//             <View style={styles.fullscreenIndicators}>
//               {scrollingContents.map((_, index) => (
//                 <View
//                   key={index}
//                   style={[
//                     styles.fullscreenIndicator,
//                     index === currentIndex && styles.fullscreenIndicatorActive
//                   ]}
//                 />
//               ))}
//             </View>
//           </Animated.View>
//         </TouchableOpacity>
//       )}
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#001A33',
//   },
//   fullscreenContainer: {
//     backgroundColor: '#000000',
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 20,
//     paddingVertical: 16,
//     backgroundColor: 'rgba(0,26,51,0.9)',
//   },
//   hidden: {
//     display: 'none',
//   },
//   backButton: {
//     padding: 8,
//   },
//   headerTitle: {
//     color: '#FFFFFF',
//     fontSize: 20,
//     fontWeight: 'bold',
//   },
//   fullscreenButton: {
//     padding: 8,
//   },
//   mainContent: {
//     flex: 1,
//   },
//   flatList: {
//     flex: 1,
//   },
//   slide: {
//     width: width,
//     height: '100%',
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 40,
//   },
//   contentContainer: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     flex: 1,
//     width: '100%',
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     textAlign: 'center',
//     marginBottom: 20,
//     lineHeight: 38,
//   },
//   contentText: {
//     fontSize: 24,
//     textAlign: 'center',
//     lineHeight: 32,
//     fontWeight: '500',
//   },
//   quoteText: {
//     fontSize: 28,
//     textAlign: 'center',
//     fontStyle: 'italic',
//     lineHeight: 36,
//     fontWeight: '500',
//     paddingHorizontal: 20,
//   },
//   quoteIcon: {
//     marginBottom: 20,
//     opacity: 0.8,
//   },
//   quoteIconEnd: {
//     marginTop: 20,
//     marginBottom: 0,
//   },
//   emoji: {
//     fontSize: 100,
//     marginVertical: 30,
//   },
//   progressBarContainer: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     paddingHorizontal: 20,
//     paddingBottom: 20,
//   },
//   progressBar: {
//     height: 4,
//     backgroundColor: 'rgba(255,255,255,0.3)',
//     borderRadius: 2,
//     overflow: 'hidden',
//   },
//   progressFill: {
//     height: '100%',
//     borderRadius: 2,
//   },
//   controls: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     paddingHorizontal: 20,
//     paddingBottom: 30,
//     backgroundColor: 'rgba(0,26,51,0.8)',
//     paddingTop: 20,
//   },
//   controlRow: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     gap: 40,
//     marginBottom: 20,
//   },
//   controlButton: {
//     padding: 12,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     borderRadius: 50,
//     width: 56,
//     height: 56,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   indicators: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     gap: 8,
//   },
//   indicator: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: 'rgba(255,255,255,0.4)',
//   },
//   indicatorActive: {
//     backgroundColor: '#FFFFFF',
//     width: 20,
//   },
//   bottomInfo: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//     paddingVertical: 16,
//     backgroundColor: 'rgba(0,26,51,0.9)',
//   },
//   slideCount: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   duration: {
//     color: '#CCCCCC',
//     fontSize: 14,
//   },
//   fullscreenTapArea: {
//     ...StyleSheet.absoluteFillObject,
//     justifyContent: 'space-between',
//   },
//   fullscreenControls: {
//     flex: 1,
//     justifyContent: 'space-between',
//     padding: 20,
//   },
//   fullscreenCloseButton: {
//     alignSelf: 'flex-end',
//     padding: 12,
//     backgroundColor: 'rgba(0,0,0,0.5)',
//     borderRadius: 25,
//     marginTop: 40,
//   },
//   fullscreenControlRow: {
//     alignItems: 'center',
//   },
//   fullscreenControlButton: {
//     padding: 16,
//     backgroundColor: 'rgba(255,255,255,0.2)',
//     borderRadius: 50,
//     width: 64,
//     height: 64,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   fullscreenIndicators: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     gap: 6,
//     marginBottom: 40,
//   },
//   fullscreenIndicator: {
//     width: 6,
//     height: 6,
//     borderRadius: 3,
//     backgroundColor: 'rgba(255,255,255,0.4)',
//   },
//   fullscreenIndicatorActive: {
//     backgroundColor: '#FFFFFF',
//     width: 24,
//   },
// });











// // app/scrollings.tsx
// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { useEffect, useRef, useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   Animated,
//   Dimensions,
//   FlatList,
//   Modal,
//   SafeAreaView,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View
// } from 'react-native';
// import { clearUserData, getToken, getUserData } from '../services/api';

// const { width, height } = Dimensions.get('window');

// interface ScrollingContent {
//   id: string;
//   content: string;
//   font_color: string;
//   label_color: string;
//   scrolling_speed: number;
//   account: number;
//   account_name: string;
//   account_username: string;
//   is_active: boolean;
//   created_at: string;
//   updated_at: string;
// }

// interface CreateScrollingContent {
//   content: string;
//   font_color: string;
//   label_color: string;
//   scrolling_speed: number;
//   account: number;
//   is_active: boolean;
// }

// const BASE_URL = "https://viewsync.cloud/api";

// export default function ScrollingsScreen() {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [isFullscreen, setIsFullscreen] = useState(false);
//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [scrollingContents, setScrollingContents] = useState<ScrollingContent[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [creating, setCreating] = useState(false);
//   const [userData, setUserData] = useState<any>(null);

//   // Form state
//   const [formData, setFormData] = useState({
//     content: '',
//     font_color: '#ffffff',
//     label_color: '#000000',
//     scrolling_speed: 50,
//     is_active: true
//   });

//   const flatListRef = useRef<FlatList>(null);
//   const fadeAnim = useRef(new Animated.Value(1)).current;
//   const scrollAnim = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     loadUserData();
//   }, []);

//   useEffect(() => {
//     if (userData) {
//       fetchScrollingContents();
//     }
//   }, [userData]);

//   const loadUserData = async () => {
//     try {
//       const data = await getUserData();
//       setUserData(data);
//     } catch (error) {
//       console.error('Error loading user data:', error);
//     }
//   };

//   const fetchScrollingContents = async () => {
//     if (!userData?.id) return;
    
//     setLoading(true);
//     try {
//       const token = await getToken();
//       if (!token) {
//         await clearUserData();
//         return;
//       }

//       const response = await fetch(`${BASE_URL}/scrolling/?account=${userData.id}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`,
//         },
//       });

//       if (response.status === 401) {
//         await clearUserData();
//         return;
//       }

//       const result = await response.json();
      
//       if (result.status === 'success' && result.data) {
//         setScrollingContents(result.data);
//       } else {
//         Alert.alert('Error', result.message || 'Failed to fetch scrolling contents');
//       }
//     } catch (error) {
//       console.error('Fetch scrolling contents error:', error);
//       Alert.alert('Error', 'Network error occurred');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const createScrollingContent = async () => {
//     if (!formData.content.trim()) {
//       Alert.alert('Error', 'Please enter content');
//       return;
//     }

//     if (!userData?.id) {
//       Alert.alert('Error', 'User data not found');
//       return;
//     }

//     setCreating(true);
//     try {
//       const token = await getToken();
//       if (!token) {
//         await clearUserData();
//         return;
//       }

//       const requestBody: CreateScrollingContent = {
//         content: formData.content,
//         font_color: formData.font_color,
//         label_color: formData.label_color,
//         scrolling_speed: formData.scrolling_speed,
//         account: userData.id,
//         is_active: formData.is_active
//       };

//       const response = await fetch(`${BASE_URL}/scrolling/`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`,
//         },
//         body: JSON.stringify(requestBody),
//       });

//       if (response.status === 401) {
//         await clearUserData();
//         return;
//       }

//       const result = await response.json();
      
//       if (result.status === 'success') {
//         Alert.alert('Success', 'Scrolling content created successfully');
//         setShowCreateModal(false);
//         resetForm();
//         fetchScrollingContents(); // Refresh the list
//       } else {
//         Alert.alert('Error', result.message || 'Failed to create scrolling content');
//       }
//     } catch (error) {
//       console.error('Create scrolling content error:', error);
//       Alert.alert('Error', 'Network error occurred');
//     } finally {
//       setCreating(false);
//     }
//   };

//   const deleteScrollingContent = async (id: string) => {
//     Alert.alert(
//       'Delete Content',
//       'Are you sure you want to delete this scrolling content?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               const token = await getToken();
//               if (!token) {
//                 await clearUserData();
//                 return;
//               }

//               const response = await fetch(`${BASE_URL}/scrolling/${id}/`, {
//                 method: 'DELETE',
//                 headers: {
//                   'Authorization': `Bearer ${token}`,
//                 },
//               });

//               if (response.status === 401) {
//                 await clearUserData();
//                 return;
//               }

//               const result = await response.json();
              
//               if (result.status === 'success') {
//                 Alert.alert('Success', 'Scrolling content deleted successfully');
//                 fetchScrollingContents(); // Refresh the list
//               } else {
//                 Alert.alert('Error', result.message || 'Failed to delete scrolling content');
//               }
//             } catch (error) {
//               console.error('Delete scrolling content error:', error);
//               Alert.alert('Error', 'Network error occurred');
//             }
//           }
//         }
//       ]
//     );
//   };

//   const resetForm = () => {
//     setFormData({
//       content: '',
//       font_color: '#ffffff',
//       label_color: '#000000',
//       scrolling_speed: 50,
//       is_active: true
//     });
//   };

//   const handleBack = () => {
//     router.back();
//   };

//   const togglePlayPause = () => {
//     setIsPlaying(!isPlaying);
//   };

//   const toggleFullscreen = () => {
//     setIsFullscreen(!isFullscreen);
//     fadeControls();
//   };

//   const fadeControls = () => {
//     Animated.sequence([
//       Animated.timing(fadeAnim, {
//         toValue: 0,
//         duration: 300,
//         useNativeDriver: true,
//       }),
//       Animated.timing(fadeAnim, {
//         toValue: 1,
//         duration: 300,
//         useNativeDriver: true,
//         delay: 2000,
//       }),
//     ]).start();
//   };

//   const navigateToSlide = (index: number) => {
//     setCurrentIndex(index);
//     flatListRef.current?.scrollToIndex({ index, animated: true });
//   };

//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   const renderScrollingText = (item: ScrollingContent) => {
//     return (
//       <View style={[styles.scrollingContainer, { backgroundColor: item.label_color }]}>
//         <Animated.Text
//           style={[
//             styles.scrollingText,
//             {
//               color: item.font_color,
//               transform: [{
//                 translateX: scrollAnim.interpolate({
//                   inputRange: [0, 1],
//                   outputRange: [width, -width]
//                 })
//               }]
//             }
//           ]}
//         >
//           {item.content}
//         </Animated.Text>
//       </View>
//     );
//   };

//   const renderItem = ({ item, index }: { item: ScrollingContent; index: number }) => (
//     <View style={styles.slide}>
//       {renderScrollingText(item)}
      
//       {/* Content Info Overlay */}
//       <View style={styles.contentInfo}>
//         <Text style={styles.contentText}>{item.content}</Text>
//         <View style={styles.metaInfo}>
//           <Text style={styles.metaText}>Speed: {item.scrolling_speed}px/s</Text>
//           <Text style={styles.metaText}>Created: {formatDate(item.created_at)}</Text>
//         </View>
//       </View>
//     </View>
//   );

//   const renderContentItem = ({ item }: { item: ScrollingContent }) => (
//     <View style={styles.contentCard}>
//       <View style={styles.contentHeader}>
//         <View style={[styles.colorPreview, { backgroundColor: item.label_color }]}>
//           <Text style={[styles.previewText, { color: item.font_color }]}>
//             Aa
//           </Text>
//         </View>
//         <View style={styles.contentDetails}>
//           <Text style={styles.contentTitle} numberOfLines={2}>
//             {item.content}
//           </Text>
//           <Text style={styles.contentMeta}>
//             Speed: {item.scrolling_speed}px/s • {formatDate(item.created_at)}
//           </Text>
//         </View>
//         <TouchableOpacity 
//           style={styles.deleteButton}
//           onPress={() => deleteScrollingContent(item.id.toString())}
//         >
//           <MaterialCommunityIcons name="delete-outline" size={24} color="#FF4C4C" />
//         </TouchableOpacity>
//       </View>
      
//       <View style={styles.statusRow}>
//         <View style={[
//           styles.statusBadge,
//           { backgroundColor: item.is_active ? '#4CD964' : '#FF4C4C' }
//         ]}>
//           <Text style={styles.statusText}>
//             {item.is_active ? 'Active' : 'Inactive'}
//           </Text>
//         </View>
//         <Text style={styles.accountText}>
//           By: {item.account_username || userData?.username}
//         </Text>
//       </View>
//     </View>
//   );

//   if (loading) {
//     return (
//       <SafeAreaView style={styles.container}>
//         <View style={styles.header}>
//           <TouchableOpacity onPress={handleBack} style={styles.backButton}>
//             <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
//           </TouchableOpacity>
//           <Text style={styles.headerTitle}>Scrolling Content</Text>
//           <View style={styles.headerRight} />
//         </View>
//         <View style={styles.loadingContainer}>
//           <ActivityIndicator size="large" color="#3FA9F5" />
//           <Text style={styles.loadingText}>Loading scrolling content...</Text>
//         </View>
//       </SafeAreaView>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar hidden={isFullscreen} />
      
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={handleBack} style={styles.backButton}>
//           <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Scrolling Content</Text>
//         <TouchableOpacity 
//           style={styles.createButton}
//           onPress={() => setShowCreateModal(true)}
//         >
//           <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
//         </TouchableOpacity>
//       </View>

//       {/* Preview Section */}
//       {scrollingContents.length > 0 && (
//         <View style={styles.previewSection}>
//           <Text style={styles.sectionTitle}>Live Preview</Text>
//           <View style={styles.previewContainer}>
//             <FlatList
//               ref={flatListRef}
//               data={scrollingContents}
//               renderItem={renderItem}
//               keyExtractor={(item) => item.id.toString()}
//               horizontal
//               pagingEnabled
//               showsHorizontalScrollIndicator={false}
//               onMomentumScrollEnd={(event) => {
//                 const newIndex = Math.floor(event.nativeEvent.contentOffset.x / width);
//                 setCurrentIndex(newIndex);
//               }}
//               style={styles.previewFlatList}
//             />
            
//             {/* Preview Controls */}
//             <View style={styles.previewControls}>
//               <TouchableOpacity 
//                 style={styles.controlButton}
//                 onPress={togglePlayPause}
//               >
//                 <MaterialCommunityIcons 
//                   name={isPlaying ? "pause" : "play"} 
//                   size={24} 
//                   color="#FFFFFF" 
//                 />
//               </TouchableOpacity>
              
//               <View style={styles.previewIndicators}>
//                 {scrollingContents.map((_, index) => (
//                   <TouchableOpacity
//                     key={index}
//                     style={[
//                       styles.previewIndicator,
//                       index === currentIndex && styles.previewIndicatorActive
//                     ]}
//                     onPress={() => navigateToSlide(index)}
//                   />
//                 ))}
//               </View>
              
//               <TouchableOpacity 
//                 style={styles.controlButton}
//                 onPress={toggleFullscreen}
//               >
//                 <MaterialCommunityIcons 
//                   name="fullscreen" 
//                   size={24} 
//                   color="#FFFFFF" 
//                 />
//               </TouchableOpacity>
//             </View>
//           </View>
//         </View>
//       )}

//       {/* Content List */}
//       <View style={styles.contentSection}>
//         <Text style={styles.sectionTitle}>
//           My Scrolling Contents ({scrollingContents.length})
//         </Text>
//         <FlatList
//           data={scrollingContents}
//           renderItem={renderContentItem}
//           keyExtractor={(item) => item.id.toString()}
//           showsVerticalScrollIndicator={false}
//           contentContainerStyle={styles.contentList}
//           ListEmptyComponent={
//             <View style={styles.emptyState}>
//               <MaterialCommunityIcons name="text-long" size={80} color="#666" />
//               <Text style={styles.emptyStateTitle}>No Scrolling Content</Text>
//               <Text style={styles.emptyStateText}>
//                 Create your first scrolling content to display messages
//               </Text>
//               <TouchableOpacity 
//                 style={styles.createFirstButton}
//                 onPress={() => setShowCreateModal(true)}
//               >
//                 <Text style={styles.createFirstButtonText}>Create Content</Text>
//               </TouchableOpacity>
//             </View>
//           }
//         />
//       </View>

//       {/* Create Modal */}
//       <Modal
//         visible={showCreateModal}
//         animationType="slide"
//         presentationStyle="pageSheet"
//       >
//         <SafeAreaView style={styles.modalContainer}>
//           <View style={styles.modalHeader}>
//             <Text style={styles.modalTitle}>Create Scrolling Content</Text>
//             <TouchableOpacity 
//               onPress={() => {
//                 setShowCreateModal(false);
//                 resetForm();
//               }}
//             >
//               <MaterialCommunityIcons name="close" size={24} color="#000" />
//             </TouchableOpacity>
//           </View>

//           <ScrollView style={styles.modalContent}>
//             {/* Content Input */}
//             <View style={styles.inputGroup}>
//               <Text style={styles.inputLabel}>Content *</Text>
//               <TextInput
//                 style={styles.textInput}
//                 value={formData.content}
//                 onChangeText={(text) => setFormData({...formData, content: text})}
//                 placeholder="Enter your scrolling text here..."
//                 placeholderTextColor="#999"
//                 multiline
//                 numberOfLines={3}
//               />
//             </View>

//             {/* Color Selection */}
//             <View style={styles.colorRow}>
//               <View style={styles.colorInput}>
//                 <Text style={styles.inputLabel}>Font Color</Text>
//                 <View style={styles.colorSelection}>
//                   <View style={[styles.colorPreviewSmall, { backgroundColor: formData.font_color }]} />
//                   <TextInput
//                     style={styles.colorInputText}
//                     value={formData.font_color}
//                     onChangeText={(text) => setFormData({...formData, font_color: text})}
//                     placeholder="#ffffff"
//                   />
//                 </View>
//               </View>
              
//               <View style={styles.colorInput}>
//                 <Text style={styles.inputLabel}>Background Color</Text>
//                 <View style={styles.colorSelection}>
//                   <View style={[styles.colorPreviewSmall, { backgroundColor: formData.label_color }]} />
//                   <TextInput
//                     style={styles.colorInputText}
//                     value={formData.label_color}
//                     onChangeText={(text) => setFormData({...formData, label_color: text})}
//                     placeholder="#000000"
//                   />
//                 </View>
//               </View>
//             </View>

//             {/* Speed Selection */}
//             <View style={styles.inputGroup}>
//               <Text style={styles.inputLabel}>Scrolling Speed: {formData.scrolling_speed}px/s</Text>
//               <View style={styles.speedSlider}>
//                 <Text style={styles.speedLabel}>Slow</Text>
//                 <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//                   {[20, 30, 40, 50, 60, 70, 80, 90, 100].map((speed) => (
//                     <TouchableOpacity
//                       key={speed}
//                       style={[
//                         styles.speedOption,
//                         formData.scrolling_speed === speed && styles.speedOptionActive
//                       ]}
//                       onPress={() => setFormData({...formData, scrolling_speed: speed})}
//                     >
//                       <Text style={[
//                         styles.speedOptionText,
//                         formData.scrolling_speed === speed && styles.speedOptionTextActive
//                       ]}>
//                         {speed}
//                       </Text>
//                     </TouchableOpacity>
//                   ))}
//                 </ScrollView>
//                 <Text style={styles.speedLabel}>Fast</Text>
//               </View>
//             </View>

//             {/* Status Toggle */}
//             <View style={styles.toggleGroup}>
//               <Text style={styles.inputLabel}>Status</Text>
//               <TouchableOpacity
//                 style={styles.toggleButton}
//                 onPress={() => setFormData({...formData, is_active: !formData.is_active})}
//               >
//                 <View style={[
//                   styles.toggleTrack,
//                   formData.is_active && styles.toggleTrackActive
//                 ]}>
//                   <View style={[
//                     styles.toggleThumb,
//                     formData.is_active && styles.toggleThumbActive
//                   ]} />
//                 </View>
//                 <Text style={styles.toggleLabel}>
//                   {formData.is_active ? 'Active' : 'Inactive'}
//                 </Text>
//               </TouchableOpacity>
//             </View>

//             {/* Preview */}
//             <View style={styles.inputGroup}>
//               <Text style={styles.inputLabel}>Preview</Text>
//               <View style={[styles.previewBox, { backgroundColor: formData.label_color }]}>
//                 <Text style={[styles.previewText, { color: formData.font_color }]}>
//                   {formData.content || 'Your content will appear here...'}
//                 </Text>
//               </View>
//             </View>
//           </ScrollView>

//           <View style={styles.modalFooter}>
//             <TouchableOpacity 
//               style={styles.cancelButton}
//               onPress={() => {
//                 setShowCreateModal(false);
//                 resetForm();
//               }}
//             >
//               <Text style={styles.cancelButtonText}>Cancel</Text>
//             </TouchableOpacity>
//             <TouchableOpacity 
//               style={[
//                 styles.createSubmitButton,
//                 (!formData.content.trim() || creating) && styles.createSubmitButtonDisabled
//               ]}
//               onPress={createScrollingContent}
//               disabled={!formData.content.trim() || creating}
//             >
//               {creating ? (
//                 <ActivityIndicator size="small" color="#FFFFFF" />
//               ) : (
//                 <Text style={styles.createSubmitButtonText}>Create Content</Text>
//               )}
//             </TouchableOpacity>
//           </View>
//         </SafeAreaView>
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
//   createButton: {
//     padding: 8,
//   },
//   headerRight: {
//     width: 40,
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   loadingText: {
//     color: '#FFFFFF',
//     marginTop: 12,
//     fontSize: 16,
//   },
//   previewSection: {
//     paddingHorizontal: 20,
//     marginBottom: 20,
//   },
//   sectionTitle: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 12,
//   },
//   previewContainer: {
//     backgroundColor: 'rgba(255,255,255,0.08)',
//     borderRadius: 12,
//     overflow: 'hidden',
//     height: 200,
//   },
//   previewFlatList: {
//     flex: 1,
//   },
//   slide: {
//     width: width - 40,
//     height: 200,
//     position: 'relative',
//   },
//   scrollingContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     overflow: 'hidden',
//   },
//   scrollingText: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     whiteSpace: 'nowrap',
//   },
//   contentInfo: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     padding: 12,
//   },
//   contentText: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   metaInfo: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   metaText: {
//     color: '#CCCCCC',
//     fontSize: 12,
//   },
//   previewControls: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     padding: 16,
//     backgroundColor: 'rgba(0,0,0,0.8)',
//   },
//   controlButton: {
//     padding: 8,
//   },
//   previewIndicators: {
//     flexDirection: 'row',
//     gap: 6,
//   },
//   previewIndicator: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: 'rgba(255,255,255,0.4)',
//   },
//   previewIndicatorActive: {
//     backgroundColor: '#FFFFFF',
//     width: 20,
//   },
//   contentSection: {
//     flex: 1,
//     paddingHorizontal: 20,
//   },
//   contentList: {
//     paddingBottom: 20,
//   },
//   contentCard: {
//     backgroundColor: 'rgba(255,255,255,0.08)',
//     borderRadius: 12,
//     padding: 16,
//     marginBottom: 12,
//   },
//   contentHeader: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     marginBottom: 12,
//   },
//   colorPreview: {
//     width: 50,
//     height: 50,
//     borderRadius: 8,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//   },
//   previewText: {
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   contentDetails: {
//     flex: 1,
//     marginRight: 12,
//   },
//   contentTitle: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   contentMeta: {
//     color: '#CCCCCC',
//     fontSize: 12,
//   },
//   deleteButton: {
//     padding: 4,
//   },
//   statusRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   statusBadge: {
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 12,
//   },
//   statusText: {
//     color: '#FFFFFF',
//     fontSize: 12,
//     fontWeight: '600',
//   },
//   accountText: {
//     color: '#CCCCCC',
//     fontSize: 12,
//   },
//   emptyState: {
//     alignItems: 'center',
//     paddingVertical: 60,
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
//     backgroundColor: '#3FA9F5',
//     paddingHorizontal: 24,
//     paddingVertical: 12,
//     borderRadius: 8,
//   },
//   createFirstButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   // Modal Styles
//   modalContainer: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//   },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//     paddingVertical: 16,
//     borderBottomWidth: 1,
//     borderBottomColor: '#E5E5E5',
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#000000',
//   },
//   modalContent: {
//     flex: 1,
//     padding: 20,
//   },
//   inputGroup: {
//     marginBottom: 20,
//   },
//   inputLabel: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#000000',
//     marginBottom: 8,
//   },
//   textInput: {
//     borderWidth: 1,
//     borderColor: '#DDD',
//     borderRadius: 8,
//     padding: 12,
//     fontSize: 16,
//     minHeight: 100,
//     textAlignVertical: 'top',
//   },
//   colorRow: {
//     flexDirection: 'row',
//     gap: 12,
//     marginBottom: 20,
//   },
//   colorInput: {
//     flex: 1,
//   },
//   colorSelection: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   colorPreviewSmall: {
//     width: 30,
//     height: 30,
//     borderRadius: 6,
//     borderWidth: 1,
//     borderColor: '#DDD',
//   },
//   colorInputText: {
//     flex: 1,
//     borderWidth: 1,
//     borderColor: '#DDD',
//     borderRadius: 6,
//     padding: 8,
//     fontSize: 14,
//   },
//   speedSlider: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   speedLabel: {
//     fontSize: 12,
//     color: '#666',
//   },
//   speedOption: {
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     backgroundColor: '#F5F5F5',
//     borderRadius: 6,
//     marginHorizontal: 2,
//   },
//   speedOptionActive: {
//     backgroundColor: '#3FA9F5',
//   },
//   speedOptionText: {
//     fontSize: 14,
//     color: '#666',
//     fontWeight: '500',
//   },
//   speedOptionTextActive: {
//     color: '#FFFFFF',
//   },
//   toggleGroup: {
//     marginBottom: 20,
//   },
//   toggleButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//   },
//   toggleTrack: {
//     width: 50,
//     height: 28,
//     backgroundColor: '#E5E5E5',
//     borderRadius: 14,
//     padding: 2,
//   },
//   toggleTrackActive: {
//     backgroundColor: '#4CD964',
//   },
//   toggleThumb: {
//     width: 24,
//     height: 24,
//     backgroundColor: '#FFFFFF',
//     borderRadius: 12,
//     transform: [{ translateX: 0 }],
//   },
//   toggleThumbActive: {
//     transform: [{ translateX: 22 }],
//   },
//   toggleLabel: {
//     fontSize: 16,
//     color: '#000000',
//   },
//   previewBox: {
//     padding: 16,
//     borderRadius: 8,
//     minHeight: 60,
//     justifyContent: 'center',
//   },
//   modalFooter: {
//     flexDirection: 'row',
//     gap: 12,
//     padding: 20,
//     borderTopWidth: 1,
//     borderTopColor: '#E5E5E5',
//   },
//   cancelButton: {
//     flex: 1,
//     padding: 16,
//     backgroundColor: '#F5F5F5',
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   cancelButtonText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#666',
//   },
//   createSubmitButton: {
//     flex: 2,
//     padding: 16,
//     backgroundColor: '#3FA9F5',
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   createSubmitButtonDisabled: {
//     backgroundColor: '#CCCCCC',
//   },
//   createSubmitButtonText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#FFFFFF',
//   },
// });










// app/scrollings.tsx
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Animated,
  Dimensions,
  FlatList,
  Modal,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { clearUserData, getToken, getUserData } from '../services/api';

const { width, height } = Dimensions.get('window');

interface ScrollingContent {
  id: string;
  content: string;
  font_color: string;
  label_color: string;
  scrolling_speed: number;
  account: number;
  account_name: string;
  account_username: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

interface CreateScrollingContent {
  content: string;
  font_color: string;
  label_color: string;
  scrolling_speed: number;
  account: number;
  is_active: boolean;
}

const BASE_URL = "https://viewsync.cloud/api";

export default function ScrollingsScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [scrollingContents, setScrollingContents] = useState<ScrollingContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'preview' | 'list'>('preview');

  // Form state
  const [formData, setFormData] = useState({
    content: '',
    font_color: '#FFFFFF',
    label_color: '#000000',
    scrolling_speed: 50,
    is_active: true
  });

  const flatListRef = useRef<FlatList>(null);
  const scrollAnimations = useRef<Animated.Value[]>([]);
  const scrollX = useRef(new Animated.Value(0)).current;

  // Initialize scroll animations
  useEffect(() => {
    scrollAnimations.current = scrollingContents.map(() => new Animated.Value(0));
  }, [scrollingContents]);

  // Start scrolling animations when playing
  useEffect(() => {
    if (isPlaying && scrollingContents.length > 0) {
      scrollingContents.forEach((content, index) => {
        if (scrollAnimations.current[index]) {
          const animation = Animated.loop(
            Animated.timing(scrollAnimations.current[index], {
              toValue: 1,
              duration: (10000 / content.scrolling_speed) * 100, // Convert speed to duration
              useNativeDriver: true,
            })
          );
          animation.start();
        }
      });
    } else {
      // Stop all animations
      scrollAnimations.current.forEach(anim => {
        anim.stopAnimation();
      });
    }

    return () => {
      scrollAnimations.current.forEach(anim => {
        anim.stopAnimation();
      });
    };
  }, [isPlaying, scrollingContents]);

  useEffect(() => {
    loadUserData();
  }, []);

  useEffect(() => {
    if (userData) {
      fetchScrollingContents();
    }
  }, [userData]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && scrollingContents.length > 1) {
      interval = setInterval(() => {
        setCurrentIndex(prev => (prev + 1) % scrollingContents.length);
        flatListRef.current?.scrollToIndex({
          index: (currentIndex + 1) % scrollingContents.length,
          animated: true
        });
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentIndex, scrollingContents.length]);

  const loadUserData = async () => {
    try {
      const data = await getUserData();
      setUserData(data);
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const fetchScrollingContents = async () => {
    if (!userData?.id) return;
    
    setLoading(true);
    try {
      const token = await getToken();
      if (!token) {
        await clearUserData();
        return;
      }

      const response = await fetch(`${BASE_URL}/scrolling/?account=${userData.id}`, {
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
        setScrollingContents(result.data);
      } else {
        Alert.alert('Error', result.message || 'Failed to fetch scrolling contents');
      }
    } catch (error) {
      console.error('Fetch scrolling contents error:', error);
      Alert.alert('Error', 'Network error occurred');
    } finally {
      setLoading(false);
    }
  };

  const createScrollingContent = async () => {
    if (!formData.content.trim()) {
      Alert.alert('Error', 'Please enter content');
      return;
    }

    if (!userData?.id) {
      Alert.alert('Error', 'User data not found');
      return;
    }

    setCreating(true);
    try {
      const token = await getToken();
      if (!token) {
        await clearUserData();
        return;
      }

      const requestBody: CreateScrollingContent = {
        content: formData.content,
        font_color: formData.font_color,
        label_color: formData.label_color,
        scrolling_speed: formData.scrolling_speed,
        account: userData.id,
        is_active: formData.is_active
      };

      const response = await fetch(`${BASE_URL}/scrolling/`, {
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
        Alert.alert('Success', 'Scrolling content created successfully');
        setShowCreateModal(false);
        resetForm();
        fetchScrollingContents();
      } else {
        Alert.alert('Error', result.message || 'Failed to create scrolling content');
      }
    } catch (error) {
      console.error('Create scrolling content error:', error);
      Alert.alert('Error', 'Network error occurred');
    } finally {
      setCreating(false);
    }
  };

  const deleteScrollingContent = async (id: string) => {
    Alert.alert(
      'Delete Content',
      'Are you sure you want to delete this scrolling content?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const token = await getToken();
              if (!token) {
                await clearUserData();
                return;
              }

              const response = await fetch(`${BASE_URL}/scrolling/${id}/`, {
                method: 'DELETE',
                headers: {
                  'Authorization': `Bearer ${token}`,
                },
              });

              if (response.status === 401) {
                await clearUserData();
                return;
              }

              const result = await response.json();
              
              if (result.status === 'success') {
                Alert.alert('Success', 'Scrolling content deleted successfully');
                fetchScrollingContents();
              } else {
                Alert.alert('Error', result.message || 'Failed to delete scrolling content');
              }
            } catch (error) {
              console.error('Delete scrolling content error:', error);
              Alert.alert('Error', 'Network error occurred');
            }
          }
        }
      ]
    );
  };

  const resetForm = () => {
    setFormData({
      content: '',
      font_color: '#FFFFFF',
      label_color: '#000000',
      scrolling_speed: 50,
      is_active: true
    });
  };

  const handleBack = () => {
    router.back();
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  const navigateToSlide = (index: number) => {
    setCurrentIndex(index);
    flatListRef.current?.scrollToIndex({ index, animated: true });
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

  const renderScrollingText = (item: ScrollingContent, index: number) => {
    const scrollAnim = scrollAnimations.current[index] || new Animated.Value(0);
    
    return (
      <View style={[styles.scrollingContainer, { backgroundColor: item.label_color }]}>
        <Animated.Text
          style={[
            styles.scrollingText,
            {
              color: item.font_color,
              transform: [{
                translateX: scrollAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [width, -width] // Move from right to left
                })
              }]
            }
          ]}
          numberOfLines={1}
        >
          {item.content}
        </Animated.Text>
        
        {/* Duplicate text for seamless looping */}
        <Animated.Text
          style={[
            styles.scrollingText,
            {
              color: item.font_color,
              transform: [{
                translateX: scrollAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [width * 2, 0] // Second text follows first
                })
              }]
            }
          ]}
          numberOfLines={1}
        >
          {item.content}
        </Animated.Text>
      </View>
    );
  };

  const renderPreviewItem = ({ item, index }: { item: ScrollingContent; index: number }) => (
    <View style={styles.slide}>
      {renderScrollingText(item, index)}
      
      <View style={styles.previewOverlay}>
        <View style={styles.previewBadge}>
          <MaterialCommunityIcons 
            name={isPlaying ? "play" : "pause"} 
            size={14} 
            color="#FFFFFF" 
          />
          <Text style={styles.previewBadgeText}>
            {isPlaying ? 'Playing' : 'Paused'}
          </Text>
        </View>
        
        <View style={styles.previewInfo}>
          <Text style={styles.previewContentText} numberOfLines={2}>
            "{item.content}"
          </Text>
          <View style={styles.previewMeta}>
            <View style={styles.speedBadge}>
              <MaterialCommunityIcons name="speedometer" size={12} color="#FFFFFF" />
              <Text style={styles.speedText}>{item.scrolling_speed}px/s</Text>
            </View>
            <View style={styles.statusIndicator}>
              <View 
                style={[
                  styles.statusDot,
                  { backgroundColor: item.is_active ? '#4CD964' : '#FF6B6B' }
                ]} 
              />
              <Text style={styles.statusText}>
                {item.is_active ? 'Active' : 'Inactive'}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );

  const renderContentItem = ({ item, index }: { item: ScrollingContent; index: number }) => (
    <View style={styles.contentCard}>
      <View style={styles.contentHeader}>
        <View style={[styles.colorPreview, { backgroundColor: item.label_color }]}>
          <Text style={[styles.previewText, { color: item.font_color }]}>
            Aa
          </Text>
        </View>
        <View style={styles.contentDetails}>
          <Text style={styles.contentTitle} numberOfLines={2}>
            {item.content}
          </Text>
          <View style={styles.contentMetaRow}>
            <View style={styles.metaItem}>
              <MaterialCommunityIcons name="text" size={12} color="#CCCCCC" />
              <Text style={styles.metaText}>{item.content.length} chars</Text>
            </View>
            <View style={styles.metaItem}>
              <MaterialCommunityIcons name="speedometer" size={12} color="#CCCCCC" />
              <Text style={styles.metaText}>{item.scrolling_speed}px/s</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity 
          style={styles.deleteButton}
          onPress={() => deleteScrollingContent(item.id.toString())}
        >
          <MaterialCommunityIcons name="delete-outline" size={24} color="#FF6B6B" />
        </TouchableOpacity>
      </View>
      
      <View style={styles.contentFooter}>
        <View style={styles.statusContainer}>
          <View style={[
            styles.statusBadge,
            { backgroundColor: item.is_active ? '#4CD964' : '#FF6B6B' }
          ]}>
            <MaterialCommunityIcons 
              name={item.is_active ? "check-circle" : "pause-circle"} 
              size={12} 
              color="#FFFFFF" 
            />
            <Text style={styles.statusText}>
              {item.is_active ? 'Active' : 'Paused'}
            </Text>
          </View>
        </View>
        
        <View style={styles.creatorInfo}>
          <MaterialCommunityIcons name="calendar" size={12} color="#CCCCCC" />
          <Text style={styles.dateText}>
            {formatDate(item.created_at)}
          </Text>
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
          <Text style={styles.headerTitle}>Scrollings</Text>
          <View style={styles.headerRight} />
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#3FA9F5" />
          <Text style={styles.loadingText}>Loading your scrolling content...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar hidden={isFullscreen} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Scrollings</Text>
        <TouchableOpacity 
          style={styles.createButton}
          onPress={() => setShowCreateModal(true)}
        >
          <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Stats Overview */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <MaterialCommunityIcons name="text-long" size={20} color="#3FA9F5" />
          <Text style={styles.statNumber}>{scrollingContents.length}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statItem}>
          <MaterialCommunityIcons name="play-circle" size={20} color="#4CD964" />
          <Text style={styles.statNumber}>
            {scrollingContents.filter(item => item.is_active).length}
          </Text>
          <Text style={styles.statLabel}>Active</Text>
        </View>
        <View style={styles.statItem}>
          <MaterialCommunityIcons name="speedometer" size={20} color="#FF9500" />
          <Text style={styles.statNumber}>
            {scrollingContents.length > 0 
              ? Math.round(scrollingContents.reduce((acc, item) => acc + item.scrolling_speed, 0) / scrollingContents.length)
              : 0
            }
          </Text>
          <Text style={styles.statLabel}>Avg Speed</Text>
        </View>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'preview' && styles.tabActive]}
          onPress={() => setActiveTab('preview')}
        >
          <MaterialCommunityIcons 
            name="television-play" 
            size={20} 
            color={activeTab === 'preview' ? '#3FA9F5' : '#CCCCCC'} 
          />
          <Text style={[styles.tabText, activeTab === 'preview' && styles.tabTextActive]}>
            Live Preview
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tab, activeTab === 'list' && styles.tabActive]}
          onPress={() => setActiveTab('list')}
        >
          <MaterialCommunityIcons 
            name="format-list-bulleted" 
            size={20} 
            color={activeTab === 'list' ? '#3FA9F5' : '#CCCCCC'} 
          />
          <Text style={[styles.tabText, activeTab === 'list' && styles.tabTextActive]}>
            Scrollings List
          </Text>
        </TouchableOpacity>
      </View>

      {/* Preview Section */}
      {activeTab === 'preview' && (
        <View style={styles.previewSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Live Preview</Text>
            <View style={styles.previewControlsTop}>
              <TouchableOpacity 
                style={[styles.controlButton, !isPlaying && styles.controlButtonActive]}
                onPress={togglePlayPause}
              >
                <MaterialCommunityIcons 
                  name={isPlaying ? "pause" : "play"} 
                  size={20} 
                  color={isPlaying ? "#FFFFFF" : "#3FA9F5"} 
                />
                <Text style={[styles.controlText, !isPlaying && styles.controlTextActive]}>
                  {isPlaying ? 'Pause' : 'Play'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {scrollingContents.length > 0 ? (
            <View style={styles.previewContainer}>
              <View style={styles.previewLabel}>
                <MaterialCommunityIcons name="information" size={14} color="#3FA9F5" />
                <Text style={styles.previewLabelText}>
                  {isPlaying ? 'Scrolling text is moving' : 'Scrolling paused'} • {currentIndex + 1} of {scrollingContents.length}
                </Text>
              </View>

              <FlatList
                ref={flatListRef}
                data={scrollingContents}
                renderItem={renderPreviewItem}
                keyExtractor={(item) => item.id.toString()}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onMomentumScrollEnd={(event) => {
                  const newIndex = Math.floor(event.nativeEvent.contentOffset.x / (width - 40));
                  setCurrentIndex(newIndex);
                }}
                onScroll={Animated.event(
                  [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                  { useNativeDriver: false }
                )}
                style={styles.previewFlatList}
              />
              
              {/* Progress Indicators */}
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  {scrollingContents.map((_, index) => {
                    const inputRange = [
                      (index - 1) * (width - 40),
                      index * (width - 40),
                      (index + 1) * (width - 40),
                    ];
                    
                    const dotWidth = scrollX.interpolate({
                      inputRange,
                      outputRange: [8, 24, 8],
                      extrapolate: 'clamp',
                    });
                    
                    const opacity = scrollX.interpolate({
                      inputRange,
                      outputRange: [0.3, 1, 0.3],
                      extrapolate: 'clamp',
                    });

                    return (
                      <TouchableOpacity
                        key={index}
                        onPress={() => navigateToSlide(index)}
                      >
                        <Animated.View
                          style={[
                            styles.progressDot,
                            {
                              width: dotWidth,
                              opacity: opacity,
                            },
                          ]}
                        />
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              {/* Current Content Info */}
              {scrollingContents[currentIndex] && (
                <View style={styles.currentContentInfo}>
                  <Text style={styles.currentContentText} numberOfLines={1}>
                    "{scrollingContents[currentIndex].content}"
                  </Text>
                  <View style={styles.currentContentMeta}>
                    <Text style={styles.currentContentMetaText}>
                      Speed: {scrollingContents[currentIndex].scrolling_speed}px/s
                    </Text>
                    <Text style={styles.currentContentMetaText}>
                      • {formatDate(scrollingContents[currentIndex].created_at)}
                    </Text>
                  </View>
                </View>
              )}
            </View>
          ) : (
            <View style={styles.emptyPreview}>
              <MaterialCommunityIcons name="text-short" size={60} color="#666" />
              <Text style={styles.emptyPreviewTitle}>No Content to Preview</Text>
              <Text style={styles.emptyPreviewText}>
                Create your first scrolling content to see it in action
              </Text>
              <TouchableOpacity 
                style={styles.createPreviewButton}
                onPress={() => setShowCreateModal(true)}
              >
                <MaterialCommunityIcons name="plus" size={20} color="#FFFFFF" />
                <Text style={styles.createPreviewButtonText}>Create First Scrolling</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}

      {/* Content List */}
      {activeTab === 'list' && (
        <View style={styles.contentSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              My Scrollings ({scrollingContents.length})
            </Text>
            <TouchableOpacity 
              style={styles.createContentButton}
              onPress={() => setShowCreateModal(true)}
            >
              <MaterialCommunityIcons name="plus" size={16} color="#FFFFFF" />
              <Text style={styles.createContentText}></Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={scrollingContents}
            renderItem={renderContentItem}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.contentList}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <MaterialCommunityIcons name="text-long" size={80} color="#666" />
                <Text style={styles.emptyStateTitle}>No Scrolling Content Yet</Text>
                <Text style={styles.emptyStateText}>
                  Create your first scrolling message to display moving text on screen
                </Text>
                <TouchableOpacity 
                  style={styles.createFirstButton}
                  onPress={() => setShowCreateModal(true)}
                >
                  <MaterialCommunityIcons name="plus" size={20} color="#FFFFFF" />
                  <Text style={styles.createFirstButtonText}>Create First Content</Text>
                </TouchableOpacity>
              </View>
            }
          />
        </View>
      )}

      {/* Create Modal */}
      <Modal
        visible={showCreateModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Create Scrolling Content</Text>
            <TouchableOpacity 
              onPress={() => {
                setShowCreateModal(false);
                resetForm();
              }}
            >
              <MaterialCommunityIcons name="close" size={24} color="#000" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
            {/* Content Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>
                Message Content <Text style={styles.required}>*</Text>
              </Text>
              <Text style={styles.inputDescription}>
                Enter the text you want to scroll across the screen
              </Text>
              <TextInput
                style={styles.textInput}
                value={formData.content}
                onChangeText={(text) => setFormData({...formData, content: text})}
                placeholder="Type your scrolling message here... (e.g., Welcome! Special offers available...)"
                placeholderTextColor="#999"
                multiline
                numberOfLines={3}
                maxLength={500}
              />
              <Text style={styles.charCount}>
                {formData.content.length}/500 characters
              </Text>
            </View>

            {/* Color Selection */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Color Settings</Text>
              <Text style={styles.inputDescription}>
                Choose colors for your text and background
              </Text>
              <View style={styles.colorRow}>
                <View style={styles.colorInput}>
                  <View style={styles.colorInputHeader}>
                    <MaterialCommunityIcons name="format-color-text" size={16} color="#666" />
                    <Text style={styles.colorInputLabel}>Text Color</Text>
                  </View>
                  <View style={styles.colorSelection}>
                    <View style={[styles.colorPreviewLarge, { backgroundColor: formData.font_color }]} />
                    <TextInput
                      style={styles.colorInputText}
                      value={formData.font_color}
                      onChangeText={(text) => setFormData({...formData, font_color: text})}
                      placeholder="#FFFFFF"
                    />
                  </View>
                </View>
                
                <View style={styles.colorInput}>
                  <View style={styles.colorInputHeader}>
                    <MaterialCommunityIcons name="format-color-fill" size={16} color="#666" />
                    <Text style={styles.colorInputLabel}>Background</Text>
                  </View>
                  <View style={styles.colorSelection}>
                    <View style={[styles.colorPreviewLarge, { backgroundColor: formData.label_color }]} />
                    <TextInput
                      style={styles.colorInputText}
                      value={formData.label_color}
                      onChangeText={(text) => setFormData({...formData, label_color: text})}
                      placeholder="#000000"
                    />
                  </View>
                </View>
              </View>
            </View>

            {/* Speed Selection */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Scrolling Speed</Text>
              <Text style={styles.inputDescription}>
                How fast should the text move across the screen?
              </Text>
              <View style={styles.speedContainer}>
                <View style={styles.speedLabels}>
                  <Text style={styles.speedLabel}>Slow</Text>
                  <Text style={styles.speedValue}>{formData.scrolling_speed} px/s</Text>
                  <Text style={styles.speedLabel}>Fast</Text>
                </View>
                <View style={styles.speedOptions}>
                  {[20, 30, 40, 50, 60, 70, 80, 90, 100].map((speed) => (
                    <TouchableOpacity
                      key={speed}
                      style={[
                        styles.speedOption,
                        formData.scrolling_speed === speed && styles.speedOptionActive
                      ]}
                      onPress={() => setFormData({...formData, scrolling_speed: speed})}
                    >
                      <Text style={[
                        styles.speedOptionText,
                        formData.scrolling_speed === speed && styles.speedOptionTextActive
                      ]}>
                        {speed}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>

            {/* Status Toggle */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Content Status</Text>
              <Text style={styles.inputDescription}>
                Set whether this content should be active immediately
              </Text>
              <TouchableOpacity
                style={styles.toggleContainer}
                onPress={() => setFormData({...formData, is_active: !formData.is_active})}
              >
                <View style={[
                  styles.toggleTrack,
                  formData.is_active && styles.toggleTrackActive
                ]}>
                  <View style={[
                    styles.toggleThumb,
                    formData.is_active && styles.toggleThumbActive
                  ]} />
                </View>
                <View style={styles.toggleLabels}>
                  <Text style={styles.toggleLabel}>
                    {formData.is_active ? 'Active' : 'Inactive'}
                  </Text>
                  <Text style={styles.toggleDescription}>
                    {formData.is_active ? 'Content will scroll on screen' : 'Content will be paused'}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>

            {/* Live Preview */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Live Preview</Text>
              <Text style={styles.inputDescription}>
                See how your content will look when scrolling
              </Text>
              <View style={[styles.previewBox, { backgroundColor: formData.label_color }]}>
                <View style={styles.scrollingPreview}>
                  <Animated.Text
                    style={[
                      styles.scrollingPreviewText,
                      { 
                        color: formData.font_color,
                        transform: [{
                          translateX: scrollX.interpolate({
                            inputRange: [0, 1],
                            outputRange: [200, -200]
                          })
                        }]
                      }
                    ]}
                    numberOfLines={1}
                  >
                    {formData.content || 'Your scrolling text will appear here...'}
                  </Animated.Text>
                </View>
                <View style={styles.previewFooter}>
                  <Text style={[styles.previewSpeed, { color: formData.font_color }]}>
                    Speed: {formData.scrolling_speed}px/s • {formData.is_active ? 'Active' : 'Inactive'}
                  </Text>
                </View>
              </View>
            </View>
          </ScrollView>

          <View style={styles.modalFooter}>
            <TouchableOpacity 
              style={styles.cancelButton}
              onPress={() => {
                setShowCreateModal(false);
                resetForm();
              }}
            >
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[
                styles.createSubmitButton,
                (!formData.content.trim() || creating) && styles.createSubmitButtonDisabled
              ]}
              onPress={createScrollingContent}
              disabled={!formData.content.trim() || creating}
            >
              {creating ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                <>
                  <MaterialCommunityIcons name="check" size={20} color="#FFFFFF" />
                  <Text style={styles.createSubmitButtonText}>Create Content</Text>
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
    paddingTop:30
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
  createButton: {
    padding: 8,
  },
  headerRight: {
    width: 40,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  
  // Stats
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'rgba(255,255,255,0.05)',
    marginHorizontal: 20,
    borderRadius: 12,
    marginBottom: 16,
  },
  statItem: {
    alignItems: 'center',
    gap: 4,
  },
  statNumber: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#CCCCCC',
    fontSize: 12,
  },
  
  // Tabs
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  tabActive: {
    backgroundColor: 'rgba(63, 169, 245, 0.2)',
  },
  tabText: {
    color: '#CCCCCC',
    fontSize: 14,
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#3FA9F5',
  },
  
  // Preview Section
  previewSection: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  previewControlsTop: {
    flexDirection: 'row',
    gap: 8,
  },
  controlButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: 'rgba(63, 169, 245, 0.2)',
    borderRadius: 8,
    gap: 6,
  },
  controlButtonActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  controlText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  controlTextActive: {
    color: '#3FA9F5',
  },
  previewContainer: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    overflow: 'hidden',
    height: 280,
  },
  emptyPreview: {
    height: 280,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 16,
    padding: 20,
  },
  emptyPreviewTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 8,
  },
  emptyPreviewText: {
    color: '#CCCCCC',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  createPreviewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3FA9F5',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  createPreviewButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  previewLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    padding: 12,
    backgroundColor: 'rgba(63, 169, 245, 0.1)',
  },
  previewLabelText: {
    color: '#3FA9F5',
    fontSize: 12,
    fontWeight: '500',
  },
  previewFlatList: {
    flex: 1,
  },
  slide: {
    width: width - 40,
    height: 200,
    position: 'relative',
  },
  scrollingContainer: {
    flex: 1,
    justifyContent: 'center',
    overflow: 'hidden',
    flexDirection: 'row',
  },
  scrollingText: {
    fontSize: 24,
    fontWeight: 'bold',
    includeFontPadding: false,
    paddingHorizontal: 10,
  },
  previewOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'space-between',
    padding: 16,
  },
  previewBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  previewBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  previewInfo: {
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 12,
    borderRadius: 8,
  },
  previewContentText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  previewMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  speedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(63, 169, 245, 0.3)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    gap: 2,
  },
  speedText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '500',
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '500',
  },
  progressContainer: {
    padding: 12,
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  progressBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  progressDot: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
  },
  currentContentInfo: {
    padding: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
  },
  currentContentText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  currentContentMeta: {
    flexDirection: 'row',
    gap: 8,
  },
  currentContentMetaText: {
    color: '#CCCCCC',
    fontSize: 11,
  },
  
  // Content List
  contentSection: {
    flex: 1,
    paddingHorizontal: 20,
  },
  createContentButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3FA9F5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    gap: 4,
  },
  createContentText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  contentList: {
    paddingBottom: 20,
  },
  contentCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#3FA9F5',
  },
  contentHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  colorPreview: {
    width: 50,
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  previewText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  contentDetails: {
    flex: 1,
    marginRight: 12,
  },
  contentTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
    lineHeight: 20,
  },
  contentMetaRow: {
    flexDirection: 'row',
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    color: '#CCCCCC',
    fontSize: 11,
  },
  deleteButton: {
    padding: 4,
  },
  contentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  creatorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dateText: {
    color: '#CCCCCC',
    fontSize: 11,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyStateTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyStateText: {
    color: '#CCCCCC',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  createFirstButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3FA9F5',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  createFirstButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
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
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  required: {
    color: '#FF6B6B',
  },
  inputDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 18,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
    backgroundColor: '#F9F9F9',
  },
  charCount: {
    fontSize: 12,
    color: '#999',
    textAlign: 'right',
    marginTop: 4,
  },
  colorRow: {
    flexDirection: 'row',
    gap: 12,
  },
  colorInput: {
    flex: 1,
  },
  colorInputHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  colorInputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000000',
  },
  colorSelection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  colorPreviewLarge: {
    width: 40,
    height: 40,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDD',
  },
  colorInputText: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 6,
    padding: 8,
    fontSize: 14,
    backgroundColor: '#F9F9F9',
  },
  speedContainer: {
    gap: 8,
  },
  speedLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  speedLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  speedValue: {
    fontSize: 14,
    color: '#3FA9F5',
    fontWeight: '600',
  },
  speedOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  speedOption: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#F5F5F5',
    borderRadius: 6,
    minWidth: 44,
    alignItems: 'center',
  },
  speedOptionActive: {
    backgroundColor: '#3FA9F5',
  },
  speedOptionText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  speedOptionTextActive: {
    color: '#FFFFFF',
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 12,
    backgroundColor: '#F9F9F9',
    borderRadius: 8,
  },
  toggleTrack: {
    width: 50,
    height: 28,
    backgroundColor: '#E5E5E5',
    borderRadius: 14,
    padding: 2,
    justifyContent: 'center',
  },
  toggleTrackActive: {
    backgroundColor: '#4CD964',
  },
  toggleThumb: {
    width: 24,
    height: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
  },
  toggleThumbActive: {
    alignSelf: 'flex-end',
  },
  toggleLabels: {
    flex: 1,
  },
  toggleLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 2,
  },
  toggleDescription: {
    fontSize: 12,
    color: '#666',
  },
  previewBox: {
    padding: 16,
    borderRadius: 8,
    minHeight: 100,
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: '#E5E5E5',
    borderStyle: 'dashed',
  },
  scrollingPreview: {
    height: 40,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  scrollingPreviewText: {
    fontSize: 18,
    fontWeight: 'bold',
    includeFontPadding: false,
  },
  previewFooter: {
    marginTop: 8,
  },
  previewSpeed: {
    fontSize: 12,
    fontWeight: '500',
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
  createSubmitButton: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#3FA9F5',
    borderRadius: 8,
    gap: 8,
  },
  createSubmitButtonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  createSubmitButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});














// // app/scrollings.tsx
// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { useEffect, useRef, useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   Animated,
//   Dimensions,
//   FlatList,
//   Modal,
//   SafeAreaView,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View
// } from 'react-native';
// import { clearUserData, getToken, getUserData } from '../services/api';

// const { width, height } = Dimensions.get('window');

// interface ScrollingContent {
//   id: string;
//   content: string;
//   font_color: string;
//   label_color: string;
//   scrolling_speed: number;
//   account: number;
//   account_name: string;
//   account_username: string;
//   is_active: boolean;
//   created_at: string;
//   updated_at: string;
// }

// interface CreateScrollingContent {
//   content: string;
//   font_color: string;
//   label_color: string;
//   scrolling_speed: number;
//   account: number;
//   is_active: boolean;
// }

// const BASE_URL = "https://viewsync.cloud/api";

// export default function ScrollingsScreen() {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [isFullscreen, setIsFullscreen] = useState(false);
//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [scrollingContents, setScrollingContents] = useState<ScrollingContent[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [creating, setCreating] = useState(false);
//   const [userData, setUserData] = useState<any>(null);
//   const [activeTab, setActiveTab] = useState<'preview' | 'list'>('preview');

//   // Form state
//   const [formData, setFormData] = useState({
//     content: '',
//     font_color: '#ffffff',
//     label_color: '#000000',
//     scrolling_speed: 50,
//     is_active: true
//   });

//   const flatListRef = useRef<FlatList>(null);
//   const fadeAnim = useRef(new Animated.Value(1)).current;
//   const scrollAnim = useRef(new Animated.Value(0)).current;
//   const scrollX = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     loadUserData();
//   }, []);

//   useEffect(() => {
//     if (userData) {
//       fetchScrollingContents();
//     }
//   }, [userData]);

//   useEffect(() => {
//     let interval: NodeJS.Timeout;
//     if (isPlaying && scrollingContents.length > 0) {
//       interval = setInterval(() => {
//         setCurrentIndex(prev => (prev + 1) % scrollingContents.length);
//         flatListRef.current?.scrollToIndex({
//           index: (currentIndex + 1) % scrollingContents.length,
//           animated: true
//         });
//       }, 3000);
//     }
//     return () => clearInterval(interval);
//   }, [isPlaying, currentIndex, scrollingContents.length]);

//   const loadUserData = async () => {
//     try {
//       const data = await getUserData();
//       setUserData(data);
//     } catch (error) {
//       console.error('Error loading user data:', error);
//     }
//   };

//   const fetchScrollingContents = async () => {
//     if (!userData?.id) return;
    
//     setLoading(true);
//     try {
//       const token = await getToken();
//       if (!token) {
//         await clearUserData();
//         return;
//       }

//       const response = await fetch(`${BASE_URL}/scrolling/?account=${userData.id}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`,
//         },
//       });

//       if (response.status === 401) {
//         await clearUserData();
//         return;
//       }

//       const result = await response.json();
      
//       if (result.status === 'success' && result.data) {
//         setScrollingContents(result.data);
//       } else {
//         Alert.alert('Error', result.message || 'Failed to fetch scrolling contents');
//       }
//     } catch (error) {
//       console.error('Fetch scrolling contents error:', error);
//       Alert.alert('Error', 'Network error occurred');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const createScrollingContent = async () => {
//     if (!formData.content.trim()) {
//       Alert.alert('Error', 'Please enter content');
//       return;
//     }

//     if (!userData?.id) {
//       Alert.alert('Error', 'User data not found');
//       return;
//     }

//     setCreating(true);
//     try {
//       const token = await getToken();
//       if (!token) {
//         await clearUserData();
//         return;
//       }

//       const requestBody: CreateScrollingContent = {
//         content: formData.content,
//         font_color: formData.font_color,
//         label_color: formData.label_color,
//         scrolling_speed: formData.scrolling_speed,
//         account: userData.id,
//         is_active: formData.is_active
//       };

//       const response = await fetch(`${BASE_URL}/scrolling/`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`,
//         },
//         body: JSON.stringify(requestBody),
//       });

//       if (response.status === 401) {
//         await clearUserData();
//         return;
//       }

//       const result = await response.json();
      
//       if (result.status === 'success') {
//         Alert.alert('Success', 'Scrolling content created successfully');
//         setShowCreateModal(false);
//         resetForm();
//         fetchScrollingContents();
//       } else {
//         Alert.alert('Error', result.message || 'Failed to create scrolling content');
//       }
//     } catch (error) {
//       console.error('Create scrolling content error:', error);
//       Alert.alert('Error', 'Network error occurred');
//     } finally {
//       setCreating(false);
//     }
//   };

//   const deleteScrollingContent = async (id: string) => {
//     Alert.alert(
//       'Delete Content',
//       'Are you sure you want to delete this scrolling content?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               const token = await getToken();
//               if (!token) {
//                 await clearUserData();
//                 return;
//               }

//               const response = await fetch(`${BASE_URL}/scrolling/${id}/`, {
//                 method: 'DELETE',
//                 headers: {
//                   'Authorization': `Bearer ${token}`,
//                 },
//               });

//               if (response.status === 401) {
//                 await clearUserData();
//                 return;
//               }

//               const result = await response.json();
              
//               if (result.status === 'success') {
//                 Alert.alert('Success', 'Scrolling content deleted successfully');
//                 fetchScrollingContents();
//               } else {
//                 Alert.alert('Error', result.message || 'Failed to delete scrolling content');
//               }
//             } catch (error) {
//               console.error('Delete scrolling content error:', error);
//               Alert.alert('Error', 'Network error occurred');
//             }
//           }
//         }
//       ]
//     );
//   };

//   const resetForm = () => {
//     setFormData({
//       content: '',
//       font_color: '#ffffff',
//       label_color: '#000000',
//       scrolling_speed: 50,
//       is_active: true
//     });
//   };

//   const handleBack = () => {
//     router.back();
//   };

//   const togglePlayPause = () => {
//     setIsPlaying(!isPlaying);
//   };

//   const toggleFullscreen = () => {
//     setIsFullscreen(!isFullscreen);
//     fadeControls();
//   };

//   const fadeControls = () => {
//     Animated.sequence([
//       Animated.timing(fadeAnim, {
//         toValue: 0,
//         duration: 300,
//         useNativeDriver: true,
//       }),
//       Animated.timing(fadeAnim, {
//         toValue: 1,
//         duration: 300,
//         useNativeDriver: true,
//         delay: 2000,
//       }),
//     ]).start();
//   };

//   const navigateToSlide = (index: number) => {
//     setCurrentIndex(index);
//     flatListRef.current?.scrollToIndex({ index, animated: true });
//   };

//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   const renderScrollingText = (item: ScrollingContent) => {
//     return (
//       <View style={[styles.scrollingContainer, { backgroundColor: item.label_color }]}>
//         <Animated.Text
//           style={[
//             styles.scrollingText,
//             {
//               color: item.font_color,
//               transform: [{
//                 translateX: scrollAnim.interpolate({
//                   inputRange: [0, 1],
//                   outputRange: [width, -width * 2]
//                 })
//               }]
//             }
//           ]}
//           numberOfLines={1}
//         >
//           {item.content}
//         </Animated.Text>
//       </View>
//     );
//   };

//   const renderPreviewItem = ({ item, index }: { item: ScrollingContent; index: number }) => (
//     <View style={styles.slide}>
//       {renderScrollingText(item)}
      
//       <View style={styles.previewOverlay}>
//         <View style={styles.previewBadge}>
//           <MaterialCommunityIcons name="eye" size={16} color="#FFFFFF" />
//           <Text style={styles.previewBadgeText}>Live Preview</Text>
//         </View>
        
//         <View style={styles.previewInfo}>
//           <Text style={styles.previewContentText} numberOfLines={2}>
//             "{item.content}"
//           </Text>
//           <View style={styles.previewMeta}>
//             <View style={styles.speedBadge}>
//               <MaterialCommunityIcons name="speedometer" size={12} color="#FFFFFF" />
//               <Text style={styles.speedText}>{item.scrolling_speed}px/s</Text>
//             </View>
//             <Text style={styles.previewDate}>
//               {formatDate(item.created_at)}
//             </Text>
//           </View>
//         </View>
//       </View>
//     </View>
//   );

//   const renderContentItem = ({ item }: { item: ScrollingContent }) => (
//     <View style={styles.contentCard}>
//       <View style={styles.contentHeader}>
//         <View style={[styles.colorPreview, { backgroundColor: item.label_color }]}>
//           <Text style={[styles.previewText, { color: item.font_color }]}>
//             Aa
//           </Text>
//         </View>
//         <View style={styles.contentDetails}>
//           <Text style={styles.contentTitle} numberOfLines={2}>
//             {item.content}
//           </Text>
//           <View style={styles.contentMetaRow}>
//             <View style={styles.metaItem}>
//               <MaterialCommunityIcons name="palette" size={12} color="#CCCCCC" />
//               <Text style={styles.metaText}>Font: {item.font_color}</Text>
//             </View>
//             <View style={styles.metaItem}>
//               <MaterialCommunityIcons name="format-paint" size={12} color="#CCCCCC" />
//               <Text style={styles.metaText}>BG: {item.label_color}</Text>
//             </View>
//           </View>
//         </View>
//         <TouchableOpacity 
//           style={styles.deleteButton}
//           onPress={() => deleteScrollingContent(item.id.toString())}
//         >
//           <MaterialCommunityIcons name="delete-outline" size={24} color="#FF6B6B" />
//         </TouchableOpacity>
//       </View>
      
//       <View style={styles.contentFooter}>
//         <View style={styles.statusContainer}>
//           <View style={[
//             styles.statusBadge,
//             { backgroundColor: item.is_active ? '#4CD964' : '#FF6B6B' }
//           ]}>
//             <MaterialCommunityIcons 
//               name={item.is_active ? "check-circle" : "pause-circle"} 
//               size={12} 
//               color="#FFFFFF" 
//             />
//             <Text style={styles.statusText}>
//               {item.is_active ? 'Active' : 'Paused'}
//             </Text>
//           </View>
//           <View style={styles.speedIndicator}>
//             <MaterialCommunityIcons name="speedometer" size={12} color="#3FA9F5" />
//             <Text style={styles.speedIndicatorText}>{item.scrolling_speed}px/s</Text>
//           </View>
//         </View>
        
//         <View style={styles.creatorInfo}>
//           <MaterialCommunityIcons name="account" size={12} color="#CCCCCC" />
//           <Text style={styles.creatorText}>
//             {item.account_username || userData?.username}
//           </Text>
//           <Text style={styles.dateText}>
//             {formatDate(item.created_at)}
//           </Text>
//         </View>
//       </View>
//     </View>
//   );

//   if (loading) {
//     return (
//       <SafeAreaView style={styles.container}>
//         <View style={styles.header}>
//           <TouchableOpacity onPress={handleBack} style={styles.backButton}>
//             <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
//           </TouchableOpacity>
//           <Text style={styles.headerTitle}>Scrolling Content</Text>
//           <View style={styles.headerRight} />
//         </View>
//         <View style={styles.loadingContainer}>
//           <ActivityIndicator size="large" color="#3FA9F5" />
//           <Text style={styles.loadingText}>Loading your scrolling content...</Text>
//         </View>
//       </SafeAreaView>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar hidden={isFullscreen} />
      
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={handleBack} style={styles.backButton}>
//           <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Scrolling Content</Text>
//         <TouchableOpacity 
//           style={styles.createButton}
//           onPress={() => setShowCreateModal(true)}
//         >
//           <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
//         </TouchableOpacity>
//       </View>

//       {/* Stats Overview */}
//       <View style={styles.statsContainer}>
//         <View style={styles.statItem}>
//           <MaterialCommunityIcons name="text-long" size={20} color="#3FA9F5" />
//           <Text style={styles.statNumber}>{scrollingContents.length}</Text>
//           <Text style={styles.statLabel}>Total Contents</Text>
//         </View>
//         <View style={styles.statItem}>
//           <MaterialCommunityIcons name="play-circle" size={20} color="#4CD964" />
//           <Text style={styles.statNumber}>
//             {scrollingContents.filter(item => item.is_active).length}
//           </Text>
//           <Text style={styles.statLabel}>Active</Text>
//         </View>
//         <View style={styles.statItem}>
//           <MaterialCommunityIcons name="speedometer" size={20} color="#FF9500" />
//           <Text style={styles.statNumber}>
//             {scrollingContents.length > 0 
//               ? Math.round(scrollingContents.reduce((acc, item) => acc + item.scrolling_speed, 0) / scrollingContents.length)
//               : 0
//             }
//           </Text>
//           <Text style={styles.statLabel}>Avg Speed</Text>
//         </View>
//       </View>

//       {/* Tab Navigation */}
//       <View style={styles.tabContainer}>
//         <TouchableOpacity
//           style={[styles.tab, activeTab === 'preview' && styles.tabActive]}
//           onPress={() => setActiveTab('preview')}
//         >
//           <MaterialCommunityIcons 
//             name="television-play" 
//             size={20} 
//             color={activeTab === 'preview' ? '#3FA9F5' : '#CCCCCC'} 
//           />
//           <Text style={[styles.tabText, activeTab === 'preview' && styles.tabTextActive]}>
//             Live Preview
//           </Text>
//         </TouchableOpacity>
        
//         <TouchableOpacity
//           style={[styles.tab, activeTab === 'list' && styles.tabActive]}
//           onPress={() => setActiveTab('list')}
//         >
//           <MaterialCommunityIcons 
//             name="format-list-bulleted" 
//             size={20} 
//             color={activeTab === 'list' ? '#3FA9F5' : '#CCCCCC'} 
//           />
//           <Text style={[styles.tabText, activeTab === 'list' && styles.tabTextActive]}>
//             Content List
//           </Text>
//         </TouchableOpacity>
//       </View>

//       {/* Preview Section */}
//       {activeTab === 'preview' && scrollingContents.length > 0 && (
//         <View style={styles.previewSection}>
//           <View style={styles.sectionHeader}>
//             <Text style={styles.sectionTitle}>Live Preview</Text>
//             <View style={styles.previewControlsTop}>
//               <TouchableOpacity 
//                 style={[styles.controlButtonSmall, !isPlaying && styles.controlButtonActive]}
//                 onPress={togglePlayPause}
//               >
//                 <MaterialCommunityIcons 
//                   name={isPlaying ? "pause" : "play"} 
//                   size={16} 
//                   color={isPlaying ? "#CCCCCC" : "#3FA9F5"} 
//                 />
//                 <Text style={[styles.controlText, !isPlaying && styles.controlTextActive]}>
//                   {isPlaying ? 'Pause' : 'Play'}
//                 </Text>
//               </TouchableOpacity>
              
//               <TouchableOpacity 
//                 style={styles.controlButtonSmall}
//                 onPress={toggleFullscreen}
//               >
//                 <MaterialCommunityIcons name="fullscreen" size={16} color="#CCCCCC" />
//                 <Text style={styles.controlText}>Fullscreen</Text>
//               </TouchableOpacity>
//             </View>
//           </View>

//           <View style={styles.previewContainer}>
//             <View style={styles.previewLabel}>
//               <MaterialCommunityIcons name="information" size={14} color="#3FA9F5" />
//               <Text style={styles.previewLabelText}>
//                 Previewing {currentIndex + 1} of {scrollingContents.length} contents
//               </Text>
//             </View>

//             <FlatList
//               ref={flatListRef}
//               data={scrollingContents}
//               renderItem={renderPreviewItem}
//               keyExtractor={(item) => item.id.toString()}
//               horizontal
//               pagingEnabled
//               showsHorizontalScrollIndicator={false}
//               onMomentumScrollEnd={(event) => {
//                 const newIndex = Math.floor(event.nativeEvent.contentOffset.x / (width - 40));
//                 setCurrentIndex(newIndex);
//               }}
//               onScroll={Animated.event(
//                 [{ nativeEvent: { contentOffset: { x: scrollX } } }],
//                 { useNativeDriver: false }
//               )}
//               style={styles.previewFlatList}
//             />
            
//             {/* Progress Indicators */}
//             <View style={styles.progressContainer}>
//               <View style={styles.progressBar}>
//                 {scrollingContents.map((_, index) => {
//                   const inputRange = [
//                     (index - 1) * (width - 40),
//                     index * (width - 40),
//                     (index + 1) * (width - 40),
//                   ];
                  
//                   const dotWidth = scrollX.interpolate({
//                     inputRange,
//                     outputRange: [6, 20, 6],
//                     extrapolate: 'clamp',
//                   });
                  
//                   const opacity = scrollX.interpolate({
//                     inputRange,
//                     outputRange: [0.3, 1, 0.3],
//                     extrapolate: 'clamp',
//                   });

//                   return (
//                     <Animated.View
//                       key={index}
//                       style={[
//                         styles.progressDot,
//                         {
//                           width: dotWidth,
//                           opacity: opacity,
//                         },
//                       ]}
//                     />
//                   );
//                 })}
//               </View>
              
//               <Text style={styles.progressText}>
//                 {currentIndex + 1} / {scrollingContents.length}
//               </Text>
//             </View>
//           </View>
//         </View>
//       )}

//       {/* Content List */}
//       {activeTab === 'list' && (
//         <View style={styles.contentSection}>
//           <View style={styles.sectionHeader}>
//             <Text style={styles.sectionTitle}>
//               My Scrolling Contents ({scrollingContents.length})
//             </Text>
//             <TouchableOpacity 
//               style={styles.createContentButton}
//               onPress={() => setShowCreateModal(true)}
//             >
//               <MaterialCommunityIcons name="plus" size={16} color="#FFFFFF" />
//               <Text style={styles.createContentText}>New Content</Text>
//             </TouchableOpacity>
//           </View>

//           <FlatList
//             data={scrollingContents}
//             renderItem={renderContentItem}
//             keyExtractor={(item) => item.id.toString()}
//             showsVerticalScrollIndicator={false}
//             contentContainerStyle={styles.contentList}
//             ListEmptyComponent={
//               <View style={styles.emptyState}>
//                 <MaterialCommunityIcons name="text-long" size={80} color="#666" />
//                 <Text style={styles.emptyStateTitle}>No Scrolling Content Yet</Text>
//                 <Text style={styles.emptyStateText}>
//                   Create your first scrolling message to display on screen
//                 </Text>
//                 <TouchableOpacity 
//                   style={styles.createFirstButton}
//                   onPress={() => setShowCreateModal(true)}
//                 >
//                   <MaterialCommunityIcons name="plus" size={20} color="#FFFFFF" />
//                   <Text style={styles.createFirstButtonText}>Create First Content</Text>
//                 </TouchableOpacity>
//               </View>
//             }
//           />
//         </View>
//       )}

//       {/* Create Modal */}
//       <Modal
//         visible={showCreateModal}
//         animationType="slide"
//         presentationStyle="pageSheet"
//       >
//         <SafeAreaView style={styles.modalContainer}>
//           <View style={styles.modalHeader}>
//             <Text style={styles.modalTitle}>Create Scrolling Content</Text>
//             <TouchableOpacity 
//               onPress={() => {
//                 setShowCreateModal(false);
//                 resetForm();
//               }}
//             >
//               <MaterialCommunityIcons name="close" size={24} color="#000" />
//             </TouchableOpacity>
//           </View>

//           <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
//             {/* Content Input */}
//             <View style={styles.inputGroup}>
//               <Text style={styles.inputLabel}>
//                 Message Content <Text style={styles.required}>*</Text>
//               </Text>
//               <Text style={styles.inputDescription}>
//                 Enter the text you want to display as scrolling content
//               </Text>
//               <TextInput
//                 style={styles.textInput}
//                 value={formData.content}
//                 onChangeText={(text) => setFormData({...formData, content: text})}
//                 placeholder="Type your message here... (e.g., Welcome to our store! Special offers available...)"
//                 placeholderTextColor="#999"
//                 multiline
//                 numberOfLines={3}
//                 maxLength={500}
//               />
//               <Text style={styles.charCount}>
//                 {formData.content.length}/500 characters
//               </Text>
//             </View>

//             {/* Color Selection */}
//             <View style={styles.inputGroup}>
//               <Text style={styles.inputLabel}>Color Settings</Text>
//               <Text style={styles.inputDescription}>
//                 Choose colors for your text and background
//               </Text>
//               <View style={styles.colorRow}>
//                 <View style={styles.colorInput}>
//                   <View style={styles.colorInputHeader}>
//                     <MaterialCommunityIcons name="format-color-text" size={16} color="#666" />
//                     <Text style={styles.colorInputLabel}>Text Color</Text>
//                   </View>
//                   <View style={styles.colorSelection}>
//                     <View style={[styles.colorPreviewLarge, { backgroundColor: formData.font_color }]} />
//                     <TextInput
//                       style={styles.colorInputText}
//                       value={formData.font_color}
//                       onChangeText={(text) => setFormData({...formData, font_color: text})}
//                       placeholder="#ffffff"
//                     />
//                   </View>
//                 </View>
                
//                 <View style={styles.colorInput}>
//                   <View style={styles.colorInputHeader}>
//                     <MaterialCommunityIcons name="format-color-fill" size={16} color="#666" />
//                     <Text style={styles.colorInputLabel}>Background</Text>
//                   </View>
//                   <View style={styles.colorSelection}>
//                     <View style={[styles.colorPreviewLarge, { backgroundColor: formData.label_color }]} />
//                     <TextInput
//                       style={styles.colorInputText}
//                       value={formData.label_color}
//                       onChangeText={(text) => setFormData({...formData, label_color: text})}
//                       placeholder="#000000"
//                     />
//                   </View>
//                 </View>
//               </View>
//             </View>

//             {/* Speed Selection */}
//             <View style={styles.inputGroup}>
//               <Text style={styles.inputLabel}>Scrolling Speed</Text>
//               <Text style={styles.inputDescription}>
//                 How fast should the text move across the screen?
//               </Text>
//               <View style={styles.speedContainer}>
//                 <View style={styles.speedLabels}>
//                   <Text style={styles.speedLabel}>Slow</Text>
//                   <Text style={styles.speedValue}>{formData.scrolling_speed} px/s</Text>
//                   <Text style={styles.speedLabel}>Fast</Text>
//                 </View>
//                 <View style={styles.speedOptions}>
//                   {[20, 30, 40, 50, 60, 70, 80, 90, 100].map((speed) => (
//                     <TouchableOpacity
//                       key={speed}
//                       style={[
//                         styles.speedOption,
//                         formData.scrolling_speed === speed && styles.speedOptionActive
//                       ]}
//                       onPress={() => setFormData({...formData, scrolling_speed: speed})}
//                     >
//                       <Text style={[
//                         styles.speedOptionText,
//                         formData.scrolling_speed === speed && styles.speedOptionTextActive
//                       ]}>
//                         {speed}
//                       </Text>
//                     </TouchableOpacity>
//                   ))}
//                 </View>
//               </View>
//             </View>

//             {/* Status Toggle */}
//             <View style={styles.inputGroup}>
//               <Text style={styles.inputLabel}>Content Status</Text>
//               <Text style={styles.inputDescription}>
//                 Set whether this content should be active immediately
//               </Text>
//               <TouchableOpacity
//                 style={styles.toggleContainer}
//                 onPress={() => setFormData({...formData, is_active: !formData.is_active})}
//               >
//                 <View style={[
//                   styles.toggleTrack,
//                   formData.is_active && styles.toggleTrackActive
//                 ]}>
//                   <View style={[
//                     styles.toggleThumb,
//                     formData.is_active && styles.toggleThumbActive
//                   ]} />
//                 </View>
//                 <View style={styles.toggleLabels}>
//                   <Text style={styles.toggleLabel}>
//                     {formData.is_active ? 'Active' : 'Inactive'}
//                   </Text>
//                   <Text style={styles.toggleDescription}>
//                     {formData.is_active ? 'Content will be displayed' : 'Content will be paused'}
//                   </Text>
//                 </View>
//               </TouchableOpacity>
//             </View>

//             {/* Live Preview */}
//             <View style={styles.inputGroup}>
//               <Text style={styles.inputLabel}>Live Preview</Text>
//               <Text style={styles.inputDescription}>
//                 See how your content will look on screen
//               </Text>
//               <View style={[styles.previewBox, { backgroundColor: formData.label_color }]}>
//                 <Text style={[styles.previewText, { color: formData.font_color }]} numberOfLines={2}>
//                   {formData.content || 'Your content will appear here...'}
//                 </Text>
//                 <View style={styles.previewFooter}>
//                   <Text style={[styles.previewSpeed, { color: formData.font_color }]}>
//                     Speed: {formData.scrolling_speed}px/s
//                   </Text>
//                   <Text style={[styles.previewStatus, { color: formData.font_color }]}>
//                     Status: {formData.is_active ? 'Active' : 'Inactive'}
//                   </Text>
//                 </View>
//               </View>
//             </View>
//           </ScrollView>

//           <View style={styles.modalFooter}>
//             <TouchableOpacity 
//               style={styles.cancelButton}
//               onPress={() => {
//                 setShowCreateModal(false);
//                 resetForm();
//               }}
//             >
//               <Text style={styles.cancelButtonText}>Cancel</Text>
//             </TouchableOpacity>
//             <TouchableOpacity 
//               style={[
//                 styles.createSubmitButton,
//                 (!formData.content.trim() || creating) && styles.createSubmitButtonDisabled
//               ]}
//               onPress={createScrollingContent}
//               disabled={!formData.content.trim() || creating}
//             >
//               {creating ? (
//                 <ActivityIndicator size="small" color="#FFFFFF" />
//               ) : (
//                 <>
//                   <MaterialCommunityIcons name="check" size={20} color="#FFFFFF" />
//                   <Text style={styles.createSubmitButtonText}>Create Content</Text>
//                 </>
//               )}
//             </TouchableOpacity>
//           </View>
//         </SafeAreaView>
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
//   createButton: {
//     padding: 8,
//   },
//   headerRight: {
//     width: 40,
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     gap: 16,
//   },
//   loadingText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//   },
  
//   // Stats
//   statsContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     paddingHorizontal: 20,
//     paddingVertical: 16,
//     backgroundColor: 'rgba(255,255,255,0.05)',
//     marginHorizontal: 20,
//     borderRadius: 12,
//     marginBottom: 16,
//   },
//   statItem: {
//     alignItems: 'center',
//     gap: 4,
//   },
//   statNumber: {
//     color: '#FFFFFF',
//     fontSize: 24,
//     fontWeight: 'bold',
//   },
//   statLabel: {
//     color: '#CCCCCC',
//     fontSize: 12,
//   },
  
//   // Tabs
//   tabContainer: {
//     flexDirection: 'row',
//     marginHorizontal: 20,
//     marginBottom: 20,
//     backgroundColor: 'rgba(255,255,255,0.08)',
//     borderRadius: 12,
//     padding: 4,
//   },
//   tab: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 12,
//     borderRadius: 8,
//     gap: 8,
//   },
//   tabActive: {
//     backgroundColor: 'rgba(63, 169, 245, 0.2)',
//   },
//   tabText: {
//     color: '#CCCCCC',
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   tabTextActive: {
//     color: '#3FA9F5',
//   },
  
//   // Preview Section
//   previewSection: {
//     flex: 1,
//     paddingHorizontal: 20,
//   },
//   sectionHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   sectionTitle: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   previewControlsTop: {
//     flexDirection: 'row',
//     gap: 8,
//   },
//   controlButtonSmall: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     borderRadius: 6,
//     gap: 4,
//   },
//   controlButtonActive: {
//     backgroundColor: 'rgba(63, 169, 245, 0.2)',
//   },
//   controlText: {
//     color: '#CCCCCC',
//     fontSize: 12,
//     fontWeight: '500',
//   },
//   controlTextActive: {
//     color: '#3FA9F5',
//   },
//   previewContainer: {
//     backgroundColor: 'rgba(255,255,255,0.08)',
//     borderRadius: 16,
//     overflow: 'hidden',
//     height: 240,
//   },
//   previewLabel: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//     padding: 12,
//     backgroundColor: 'rgba(63, 169, 245, 0.1)',
//   },
//   previewLabelText: {
//     color: '#3FA9F5',
//     fontSize: 12,
//     fontWeight: '500',
//   },
//   previewFlatList: {
//     flex: 1,
//   },
//   slide: {
//     width: width - 40,
//     height: 180,
//     position: 'relative',
//   },
//   scrollingContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     overflow: 'hidden',
//     paddingHorizontal: 20,
//   },
//   scrollingText: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     includeFontPadding: false,
//   },
//   previewOverlay: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     justifyContent: 'space-between',
//     padding: 16,
//   },
//   previewBadge: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     alignSelf: 'flex-start',
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 6,
//     gap: 4,
//   },
//   previewBadgeText: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     fontWeight: '600',
//   },
//   previewInfo: {
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     padding: 12,
//     borderRadius: 8,
//   },
//   previewContentText: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 6,
//   },
//   previewMeta: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   speedBadge: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: 'rgba(63, 169, 245, 0.3)',
//     paddingHorizontal: 6,
//     paddingVertical: 2,
//     borderRadius: 4,
//     gap: 2,
//   },
//   speedText: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     fontWeight: '500',
//   },
//   previewDate: {
//     color: '#CCCCCC',
//     fontSize: 10,
//   },
//   progressContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     padding: 12,
//     backgroundColor: 'rgba(0,0,0,0.8)',
//   },
//   progressBar: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 4,
//     marginRight: 12,
//   },
//   progressDot: {
//     height: 6,
//     borderRadius: 3,
//     backgroundColor: '#FFFFFF',
//   },
//   progressText: {
//     color: '#FFFFFF',
//     fontSize: 12,
//     fontWeight: '600',
//     minWidth: 40,
//     textAlign: 'right',
//   },
  
//   // Content List
//   contentSection: {
//     flex: 1,
//     paddingHorizontal: 20,
//   },
//   createContentButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#3FA9F5',
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//     borderRadius: 6,
//     gap: 4,
//   },
//   createContentText: {
//     color: '#FFFFFF',
//     fontSize: 12,
//     fontWeight: '600',
//   },
//   contentList: {
//     paddingBottom: 20,
//   },
//   contentCard: {
//     backgroundColor: 'rgba(255,255,255,0.08)',
//     borderRadius: 12,
//     padding: 16,
//     marginBottom: 12,
//     borderLeftWidth: 4,
//     borderLeftColor: '#3FA9F5',
//   },
//   contentHeader: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     marginBottom: 12,
//   },
//   colorPreview: {
//     width: 50,
//     height: 50,
//     borderRadius: 8,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//     borderWidth: 2,
//     borderColor: 'rgba(255,255,255,0.2)',
//   },
//   previewText: {
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   contentDetails: {
//     flex: 1,
//     marginRight: 12,
//   },
//   contentTitle: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//     marginBottom: 6,
//     lineHeight: 20,
//   },
//   contentMetaRow: {
//     flexDirection: 'row',
//     gap: 12,
//   },
//   metaItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 4,
//   },
//   metaText: {
//     color: '#CCCCCC',
//     fontSize: 11,
//   },
//   deleteButton: {
//     padding: 4,
//   },
//   contentFooter: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   statusContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   statusBadge: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 12,
//     gap: 4,
//   },
//   statusText: {
//     color: '#FFFFFF',
//     fontSize: 11,
//     fontWeight: '600',
//   },
//   speedIndicator: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 4,
//   },
//   speedIndicatorText: {
//     color: '#3FA9F5',
//     fontSize: 11,
//     fontWeight: '500',
//   },
//   creatorInfo: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//   },
//   creatorText: {
//     color: '#CCCCCC',
//     fontSize: 11,
//   },
//   dateText: {
//     color: '#999',
//     fontSize: 10,
//   },
//   emptyState: {
//     alignItems: 'center',
//     paddingVertical: 60,
//     paddingHorizontal: 40,
//   },
//   emptyStateTitle: {
//     color: '#FFFFFF',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginTop: 16,
//     marginBottom: 8,
//     textAlign: 'center',
//   },
//   emptyStateText: {
//     color: '#CCCCCC',
//     fontSize: 14,
//     textAlign: 'center',
//     marginBottom: 24,
//     lineHeight: 20,
//   },
//   createFirstButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#3FA9F5',
//     paddingHorizontal: 24,
//     paddingVertical: 12,
//     borderRadius: 8,
//     gap: 8,
//   },
//   createFirstButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//   },
  
//   // Modal Styles
//   modalContainer: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//   },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//     paddingVertical: 16,
//     borderBottomWidth: 1,
//     borderBottomColor: '#E5E5E5',
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#000000',
//   },
//   modalContent: {
//     flex: 1,
//     padding: 20,
//   },
//   inputGroup: {
//     marginBottom: 24,
//   },
//   inputLabel: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#000000',
//     marginBottom: 4,
//   },
//   required: {
//     color: '#FF6B6B',
//   },
//   inputDescription: {
//     fontSize: 14,
//     color: '#666',
//     marginBottom: 8,
//     lineHeight: 18,
//   },
//   textInput: {
//     borderWidth: 1,
//     borderColor: '#DDD',
//     borderRadius: 8,
//     padding: 12,
//     fontSize: 16,
//     minHeight: 100,
//     textAlignVertical: 'top',
//     backgroundColor: '#F9F9F9',
//   },
//   charCount: {
//     fontSize: 12,
//     color: '#999',
//     textAlign: 'right',
//     marginTop: 4,
//   },
//   colorRow: {
//     flexDirection: 'row',
//     gap: 12,
//   },
//   colorInput: {
//     flex: 1,
//   },
//   colorInputHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//     marginBottom: 8,
//   },
//   colorInputLabel: {
//     fontSize: 14,
//     fontWeight: '500',
//     color: '#000000',
//   },
//   colorSelection: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   colorPreviewLarge: {
//     width: 40,
//     height: 40,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: '#DDD',
//   },
//   colorInputText: {
//     flex: 1,
//     borderWidth: 1,
//     borderColor: '#DDD',
//     borderRadius: 6,
//     padding: 8,
//     fontSize: 14,
//     backgroundColor: '#F9F9F9',
//   },
//   speedContainer: {
//     gap: 8,
//   },
//   speedLabels: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   speedLabel: {
//     fontSize: 12,
//     color: '#666',
//     fontWeight: '500',
//   },
//   speedValue: {
//     fontSize: 14,
//     color: '#3FA9F5',
//     fontWeight: '600',
//   },
//   speedOptions: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   speedOption: {
//     paddingHorizontal: 12,
//     paddingVertical: 8,
//     backgroundColor: '#F5F5F5',
//     borderRadius: 6,
//     minWidth: 44,
//     alignItems: 'center',
//   },
//   speedOptionActive: {
//     backgroundColor: '#3FA9F5',
//   },
//   speedOptionText: {
//     fontSize: 14,
//     color: '#666',
//     fontWeight: '500',
//   },
//   speedOptionTextActive: {
//     color: '#FFFFFF',
//   },
//   toggleContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 16,
//     padding: 12,
//     backgroundColor: '#F9F9F9',
//     borderRadius: 8,
//   },
//   toggleTrack: {
//     width: 50,
//     height: 28,
//     backgroundColor: '#E5E5E5',
//     borderRadius: 14,
//     padding: 2,
//     justifyContent: 'center',
//   },
//   toggleTrackActive: {
//     backgroundColor: '#4CD964',
//   },
//   toggleThumb: {
//     width: 24,
//     height: 24,
//     backgroundColor: '#FFFFFF',
//     borderRadius: 12,
//   },
//   toggleThumbActive: {
//     alignSelf: 'flex-end',
//   },
//   toggleLabels: {
//     flex: 1,
//   },
//   toggleLabel: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#000000',
//     marginBottom: 2,
//   },
//   toggleDescription: {
//     fontSize: 12,
//     color: '#666',
//   },
//   previewBox: {
//     padding: 16,
//     borderRadius: 8,
//     minHeight: 80,
//     justifyContent: 'space-between',
//     borderWidth: 2,
//     borderColor: '#E5E5E5',
//     borderStyle: 'dashed',
//   },
//   previewFooter: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 8,
//   },
//   previewSpeed: {
//     fontSize: 12,
//     fontWeight: '500',
//   },
//   previewStatus: {
//     fontSize: 12,
//     fontWeight: '500',
//   },
//   modalFooter: {
//     flexDirection: 'row',
//     gap: 12,
//     padding: 20,
//     borderTopWidth: 1,
//     borderTopColor: '#E5E5E5',
//   },
//   cancelButton: {
//     flex: 1,
//     padding: 16,
//     backgroundColor: '#F5F5F5',
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   cancelButtonText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#666',
//   },
//   createSubmitButton: {
//     flex: 2,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 16,
//     backgroundColor: '#3FA9F5',
//     borderRadius: 8,
//     gap: 8,
//   },
//   createSubmitButtonDisabled: {
//     backgroundColor: '#CCCCCC',
//   },
//   createSubmitButtonText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#FFFFFF',
//   },
// });