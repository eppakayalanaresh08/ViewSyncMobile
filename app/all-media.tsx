// // app/all-media.tsx
// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { useState } from 'react';
// import {
//   Dimensions,
//   FlatList,
//   Image,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';

// const { width } = Dimensions.get('window');

// // Mock data for all media types
// const mediaData = [
//   // Images
//   {
//     id: '1',
//     type: 'image',
//     title: 'Nature View',
//     thumbnail: 'https://images.unsplash.com/photo-1575936123452-b67c3203c357?w=400',
//     size: '2.4 MB',
//     date: '2024-03-20',
//     category: 'Images'
//   },
//   {
//     id: '2',
//     type: 'image',
//     title: 'Mountain Landscape',
//     thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
//     size: '3.1 MB',
//     date: '2024-03-19',
//     category: 'Images'
//   },
//   // Videos
//   {
//     id: '3',
//     type: 'video',
//     title: 'Project Demo',
//     thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400',
//     size: '15.2 MB',
//     date: '2024-03-18',
//     category: 'Videos',
//     duration: '2:30'
//   },
//   {
//     id: '4',
//     type: 'video',
//     title: 'Tutorial Part 1',
//     thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400',
//     size: '24.8 MB',
//     date: '2024-03-17',
//     category: 'Videos',
//     duration: '4:15'
//   },
//   // PDFs
//   {
//     id: '5',
//     type: 'pdf',
//     title: 'Project Report.pdf',
//     thumbnail: null,
//     size: '1.8 MB',
//     date: '2024-03-16',
//     category: 'PDFs',
//     pages: 12
//   },
//   {
//     id: '6',
//     type: 'pdf',
//     title: 'Meeting Notes.pdf',
//     thumbnail: null,
//     size: '0.9 MB',
//     date: '2024-03-15',
//     category: 'PDFs',
//     pages: 8
//   },
//   // More images
//   {
//     id: '7',
//     type: 'image',
//     title: 'Cityscape',
//     thumbnail: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400',
//     size: '4.2 MB',
//     date: '2024-03-14',
//     category: 'Images'
//   },
//   {
//     id: '8',
//     type: 'video',
//     title: 'Product Review',
//     thumbnail: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=400',
//     size: '18.3 MB',
//     date: '2024-03-13',
//     category: 'Videos',
//     duration: '3:45'
//   }
// ];

// export default function AllMediaScreen() {
//   const [selectedFilter, setSelectedFilter] = useState('all');
//   const [searchQuery, setSearchQuery] = useState('');

//   const handleBack = () => {
//     router.back();
//   };

//   const filters = [
//     { id: 'all', label: 'All Media', icon: 'folder-multiple' },
//     { id: 'image', label: 'Images', icon: 'image' },
//     { id: 'video', label: 'Videos', icon: 'play' },
//     { id: 'pdf', label: 'PDFs', icon: 'file-pdf-box' }
//   ];

//   const filteredMedia = mediaData.filter(item => {
//     if (selectedFilter === 'all') return true;
//     return item.type === selectedFilter;
//   }).filter(item => 
//     item.title.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   const getMediaStats = () => {
//     const images = mediaData.filter(item => item.type === 'image').length;
//     const videos = mediaData.filter(item => item.type === 'video').length;
//     const pdfs = mediaData.filter(item => item.type === 'pdf').length;
    
//     return { images, videos, pdfs, total: mediaData.length };
//   };

//   const stats = getMediaStats();

//   const getMediaIcon = (type: string) => {
//     switch (type) {
//       case 'image': return 'image';
//       case 'video': return 'play';
//       case 'pdf': return 'file-pdf-box';
//       default: return 'file';
//     }
//   };

//   const getMediaColor = (type: string) => {
//     switch (type) {
//       case 'image': return '#4CD964';
//       case 'video': return '#F5A623';
//       case 'pdf': return '#FF4C4C';
//       default: return '#8E8E93';
//     }
//   };

//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString('en-US', {
//       month: 'short',
//       day: 'numeric'
//     });
//   };

//   const MediaCard = ({ item }: { item: any }) => (
//     <TouchableOpacity 
//       style={styles.mediaCard}
//       onPress={() => {
//         // Navigate to respective media type screen
//         if (item.type === 'image') router.push('/images');
//         else if (item.type === 'video') router.push('/videos');
//         else if (item.type === 'pdf') router.push('/pdf');
//       }}
//     >
//       <View style={styles.mediaThumbnail}>
//         {item.thumbnail ? (
//           <Image source={{ uri: item.thumbnail }} style={styles.thumbnailImage} />
//         ) : (
//           <View style={[styles.placeholderThumbnail, { backgroundColor: getMediaColor(item.type) + '20' }]}>
//             <MaterialCommunityIcons 
//               name={getMediaIcon(item.type)} 
//               size={32} 
//               color={getMediaColor(item.type)} 
//             />
//           </View>
//         )}
        
//         {item.type === 'video' && (
//           <View style={styles.videoOverlay}>
//             <MaterialCommunityIcons name="play-circle" size={24} color="#FFFFFF" />
//             <Text style={styles.durationText}>{item.duration}</Text>
//           </View>
//         )}
        
//         {item.type === 'pdf' && (
//           <View style={styles.pdfBadge}>
//             <Text style={styles.pdfPages}>{item.pages} pages</Text>
//           </View>
//         )}
        
//         <View style={[styles.typeBadge, { backgroundColor: getMediaColor(item.type) }]}>
//           <MaterialCommunityIcons 
//             name={getMediaIcon(item.type)} 
//             size={12} 
//             color="#FFFFFF" 
//           />
//         </View>
//       </View>
      
//       <View style={styles.mediaInfo}>
//         <Text style={styles.mediaTitle} numberOfLines={2}>{item.title}</Text>
//         <View style={styles.mediaDetails}>
//           <Text style={styles.mediaSize}>{item.size}</Text>
//           <Text style={styles.mediaDate}>{formatDate(item.date)}</Text>
//         </View>
//       </View>
//     </TouchableOpacity>
//   );

//   const FilterButton = ({ filter }: { filter: any }) => (
//     <TouchableOpacity
//       style={[
//         styles.filterButton,
//         selectedFilter === filter.id && styles.filterButtonActive
//       ]}
//       onPress={() => setSelectedFilter(filter.id)}
//     >
//       <MaterialCommunityIcons 
//         name={filter.icon} 
//         size={18} 
//         color={selectedFilter === filter.id ? '#FFFFFF' : '#3FA9F5'} 
//       />
//       <Text style={[
//         styles.filterText,
//         selectedFilter === filter.id && styles.filterTextActive
//       ]}>
//         {filter.label}
//       </Text>
//     </TouchableOpacity>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <TouchableOpacity onPress={handleBack} style={styles.backButton}>
//           <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>All Media</Text>
//         <View style={styles.headerRight} />
//       </View>

//       {/* Stats Overview */}
//       <View style={styles.statsContainer}>
//         <View style={styles.statItem}>
//           <MaterialCommunityIcons name="image" size={20} color="#4CD964" />
//           <Text style={styles.statNumber}>{stats.images}</Text>
//           <Text style={styles.statLabel}>Images</Text>
//         </View>
//         <View style={styles.statItem}>
//           <MaterialCommunityIcons name="play" size={20} color="#F5A623" />
//           <Text style={styles.statNumber}>{stats.videos}</Text>
//           <Text style={styles.statLabel}>Videos</Text>
//         </View>
//         <View style={styles.statItem}>
//           <MaterialCommunityIcons name="file-pdf-box" size={20} color="#FF4C4C" />
//           <Text style={styles.statNumber}>{stats.pdfs}</Text>
//           <Text style={styles.statLabel}>PDFs</Text>
//         </View>
//         <View style={styles.statItem}>
//           <MaterialCommunityIcons name="folder-multiple" size={20} color="#3FA9F5" />
//           <Text style={styles.statNumber}>{stats.total}</Text>
//           <Text style={styles.statLabel}>Total</Text>
//         </View>
//       </View>

//       {/* Filter Tabs */}
//       <View style={styles.filterContainer}>
//         <ScrollView 
//           horizontal 
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={styles.filterScrollContent}
//         >
//           {filters.map(filter => (
//             <FilterButton key={filter.id} filter={filter} />
//           ))}
//         </ScrollView>
//       </View>

//       {/* Media Grid */}
//       <FlatList
//         data={filteredMedia}
//         renderItem={MediaCard}
//         keyExtractor={item => item.id}
//         numColumns={2}
//         contentContainerStyle={styles.mediaGrid}
//         showsVerticalScrollIndicator={false}
//         ListEmptyComponent={
//           <View style={styles.emptyState}>
//             <MaterialCommunityIcons name="folder-open-outline" size={80} color="#666" />
//             <Text style={styles.emptyStateTitle}>No Media Found</Text>
//             <Text style={styles.emptyStateText}>
//               {selectedFilter === 'all' 
//                 ? 'You haven\'t added any media yet' 
//                 : `No ${selectedFilter}s found`
//               }
//             </Text>
//           </View>
//         }
//       />
//     </SafeAreaView>
//   );
// }

// import { ScrollView } from 'react-native';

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
//   headerRight: {
//     width: 40,
//   },
//   statsContainer: {
//     flexDirection: 'row',
//     backgroundColor: 'rgba(255,255,255,0.08)',
//     marginHorizontal: 20,
//     marginBottom: 16,
//     borderRadius: 16,
//     padding: 20,
//   },
//   statItem: {
//     flex: 1,
//     alignItems: 'center',
//   },
//   statNumber: {
//     color: '#FFDFAF',
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginTop: 8,
//     marginBottom: 4,
//   },
//   statLabel: {
//     color: '#CCCCCC',
//     fontSize: 12,
//   },
//   filterContainer: {
//     marginBottom: 16,
//   },
//   filterScrollContent: {
//     paddingHorizontal: 20,
//     gap: 8,
//   },
//   filterButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255,255,255,0.08)',
//     paddingHorizontal: 16,
//     paddingVertical: 10,
//     borderRadius: 20,
//     gap: 6,
//     marginRight: 8,
//   },
//   filterButtonActive: {
//     backgroundColor: '#3FA9F5',
//   },
//   filterText: {
//     color: '#3FA9F5',
//     fontSize: 14,
//     fontWeight: '500',
//   },
//   filterTextActive: {
//     color: '#FFFFFF',
//   },
//   mediaGrid: {
//     paddingHorizontal: 16,
//     paddingBottom: 20,
//   },
//   mediaCard: {
//     flex: 1,
//     margin: 8,
//     backgroundColor: 'rgba(255,255,255,0.08)',
//     borderRadius: 12,
//     overflow: 'hidden',
//     maxWidth: (width - 48) / 2,
//   },
//   mediaThumbnail: {
//     width: '100%',
//     height: 120,
//     backgroundColor: '#f0f0f0',
//     position: 'relative',
//   },
//   thumbnailImage: {
//     width: '100%',
//     height: '100%',
//   },
//   placeholderThumbnail: {
//     width: '100%',
//     height: '100%',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   videoOverlay: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     backgroundColor: 'rgba(0,0,0,0.3)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   durationText: {
//     color: '#FFFFFF',
//     fontSize: 12,
//     fontWeight: '600',
//     marginTop: 4,
//   },
//   pdfBadge: {
//     position: 'absolute',
//     top: 8,
//     left: 8,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     paddingHorizontal: 6,
//     paddingVertical: 2,
//     borderRadius: 6,
//   },
//   pdfPages: {
//     color: '#FFFFFF',
//     fontSize: 10,
//     fontWeight: '600',
//   },
//   typeBadge: {
//     position: 'absolute',
//     top: 8,
//     right: 8,
//     width: 20,
//     height: 20,
//     borderRadius: 10,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   mediaInfo: {
//     padding: 12,
//   },
//   mediaTitle: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 6,
//     lineHeight: 18,
//   },
//   mediaDetails: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   mediaSize: {
//     color: '#CCCCCC',
//     fontSize: 12,
//   },
//   mediaDate: {
//     color: '#888',
//     fontSize: 12,
//   },
//   emptyState: {
//     alignItems: 'center',
//     paddingHorizontal: 40,
//     paddingVertical: 80,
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
//     lineHeight: 20,
//   },
// });



// app/all-media.tsx
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { imagesApi, videosApi, pdfApi, getUserData } from '../services/api';

const { width } = Dimensions.get('window');

// Interface for media items
interface MediaItem {
  id: string;
  name: string;
  uri: string;
  size: number;
  date: string;
  account: string;
  media_type: number;
  duration?: number;
  thumbnail?: string | null;
  pages?: number;
}

export default function AllMediaScreen() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mediaData, setMediaData] = useState<MediaItem[]>([]);
  const [filteredMedia, setFilteredMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [accountId, setAccountId] = useState<number | null>(null);

  useEffect(() => {
    loadUserData();
  }, []);

  useEffect(() => {
    if (accountId) {
      fetchAllMedia();
    }
  }, [accountId]);

  useEffect(() => {
    filterMedia();
  }, [mediaData, selectedFilter, searchQuery]);

  const loadUserData = async () => {
    try {
      const userData = await getUserData();
      if (userData && userData.id) {
        setAccountId(userData.id);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const fetchAllMedia = async () => {
    if (!accountId) return;
    
    setLoading(true);
    try {
      // Fetch all media types in parallel
      const [imagesResponse, videosResponse, pdfsResponse] = await Promise.all([
        imagesApi.getImages(accountId),
        videosApi.getVideos(accountId),
        pdfApi.getPDFs(accountId)
      ]);

      const allMedia: MediaItem[] = [];

      // Add images if successful
      if (imagesResponse.success && imagesResponse.data) {
        allMedia.push(...imagesResponse.data.map(item => ({
          ...item,
          type: 'image'
        })));
      }

      // Add videos if successful
      if (videosResponse.success && videosResponse.data) {
        allMedia.push(...videosResponse.data.map(item => ({
          ...item,
          type: 'video'
        })));
      }

      // Add PDFs if successful
      if (pdfsResponse.success && pdfsResponse.data) {
        allMedia.push(...pdfsResponse.data.map(item => ({
          ...item,
          type: 'pdf'
        })));
      }

      setMediaData(allMedia);
    } catch (error) {
      console.error('Error fetching media:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterMedia = () => {
    let filtered = mediaData;

    // Filter by type
    if (selectedFilter !== 'all') {
      filtered = filtered.filter(item => item.type === selectedFilter);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredMedia(filtered);
  };

  const handleBack = () => {
    router.back();
  };

  const filters = [
    { id: 'all', label: 'All Media', icon: 'folder-multiple' },
    { id: 'image', label: 'Images', icon: 'image' },
    { id: 'video', label: 'Videos', icon: 'play' },
    { id: 'pdf', label: 'PDFs', icon: 'file-pdf-box' }
  ];

  const getMediaStats = () => {
    const images = mediaData.filter(item => item.type === 'image').length;
    const videos = mediaData.filter(item => item.type === 'video').length;
    const pdfs = mediaData.filter(item => item.type === 'pdf').length;
    
    return { images, videos, pdfs, total: mediaData.length };
  };

  const stats = getMediaStats();

  const getMediaIcon = (type: string) => {
    switch (type) {
      case 'image': return 'image';
      case 'video': return 'play';
      case 'pdf': return 'file-pdf-box';
      default: return 'file';
    }
  };

  const getMediaColor = (type: string) => {
    switch (type) {
      case 'image': return '#4CD964';
      case 'video': return '#F5A623';
      case 'pdf': return '#FF4C4C';
      default: return '#8E8E93';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return 'Unknown';
    }
  };

  const formatDuration = (seconds: number) => {
    if (!seconds) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const MediaCard = ({ item }: { item: MediaItem }) => (
    <TouchableOpacity 
      style={styles.mediaCard}
      onPress={() => {
        // Navigate to respective media type screen
        if (item.type === 'image') router.push('/images');
        else if (item.type === 'video') router.push('/videos');
        else if (item.type === 'pdf') router.push('/pdf');
      }}
    >
      <View style={styles.mediaThumbnail}>
        {item.thumbnail || (item.type === 'image' && item.uri) ? (
          <Image 
            source={{ uri: item.thumbnail || item.uri }} 
            style={styles.thumbnailImage} 
            onError={() => console.log('Error loading thumbnail')}
          />
        ) : (
          <View style={[styles.placeholderThumbnail, { backgroundColor: getMediaColor(item.type) + '20' }]}>
            <MaterialCommunityIcons 
              name={getMediaIcon(item.type)} 
              size={32} 
              color={getMediaColor(item.type)} 
            />
          </View>
        )}
        
        {item.type === 'video' && (
          <View style={styles.videoOverlay}>
            <MaterialCommunityIcons name="play-circle" size={24} color="#FFFFFF" />
            <Text style={styles.durationText}>
              {item.duration ? formatDuration(item.duration) : '0:00'}
            </Text>
          </View>
        )}
        
        {item.type === 'pdf' && (
          <View style={styles.pdfBadge}>
            <Text style={styles.pdfPages}>{item.pages || 1} page{item.pages !== 1 ? 's' : ''}</Text>
          </View>
        )}
        
        <View style={[styles.typeBadge, { backgroundColor: getMediaColor(item.type) }]}>
          <MaterialCommunityIcons 
            name={getMediaIcon(item.type)} 
            size={12} 
            color="#FFFFFF" 
          />
        </View>
      </View>
      
      <View style={styles.mediaInfo}>
        <Text style={styles.mediaTitle} numberOfLines={2}>
          {item.name || `Untitled ${item.type}`}
        </Text>
        <View style={styles.mediaDetails}>
          <Text style={styles.mediaSize}>{formatFileSize(item.size)}</Text>
          <Text style={styles.mediaDate}>{formatDate(item.date)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const FilterButton = ({ filter }: { filter: any }) => (
    <TouchableOpacity
      style={[
        styles.filterButton,
        selectedFilter === filter.id && styles.filterButtonActive
      ]}
      onPress={() => setSelectedFilter(filter.id)}
    >
      <MaterialCommunityIcons 
        name={filter.icon} 
        size={18} 
        color={selectedFilter === filter.id ? '#FFFFFF' : '#3FA9F5'} 
      />
      <Text style={[
        styles.filterText,
        selectedFilter === filter.id && styles.filterTextActive
      ]}>
        {filter.label}
      </Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>All Media</Text>
          <View style={styles.headerRight} />
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#3FA9F5" />
          <Text style={styles.loadingText}>Loading media...</Text>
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
        <Text style={styles.headerTitle}>All Media</Text>
        <View style={styles.headerRight} />
      </View>

      {/* Stats Overview */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <MaterialCommunityIcons name="image" size={20} color="#4CD964" />
          <Text style={styles.statNumber}>{stats.images}</Text>
          <Text style={styles.statLabel}>Images</Text>
        </View>
        <View style={styles.statItem}>
          <MaterialCommunityIcons name="play" size={20} color="#F5A623" />
          <Text style={styles.statNumber}>{stats.videos}</Text>
          <Text style={styles.statLabel}>Videos</Text>
        </View>
        <View style={styles.statItem}>
          <MaterialCommunityIcons name="file-pdf-box" size={20} color="#FF4C4C" />
          <Text style={styles.statNumber}>{stats.pdfs}</Text>
          <Text style={styles.statLabel}>PDFs</Text>
        </View>
        <View style={styles.statItem}>
          <MaterialCommunityIcons name="folder-multiple" size={20} color="#3FA9F5" />
          <Text style={styles.statNumber}>{stats.total}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <FlatList
          horizontal
          data={filters}
          renderItem={({ item }) => <FilterButton filter={item} />}
          keyExtractor={item => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScrollContent}
        />
      </View>

      {/* Media Grid */}
      <FlatList
        data={filteredMedia}
        renderItem={({ item }) => <MediaCard item={item} />}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.mediaGrid}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="folder-open-outline" size={80} color="#666" />
            <Text style={styles.emptyStateTitle}>No Media Found</Text>
            <Text style={styles.emptyStateText}>
              {selectedFilter === 'all' 
                ? 'You haven\'t added any media yet' 
                : `No ${selectedFilter}s found`
              }
            </Text>
          </View>
        }
        refreshing={loading}
        onRefresh={fetchAllMedia}
      />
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
  headerRight: {
    width: 40,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 16,
    padding: 20,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    color: '#FFDFAF',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    color: '#CCCCCC',
    fontSize: 12,
  },
  filterContainer: {
    marginBottom: 16,
  },
  filterScrollContent: {
    paddingHorizontal: 20,
    gap: 8,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 6,
    marginRight: 8,
  },
  filterButtonActive: {
    backgroundColor: '#3FA9F5',
  },
  filterText: {
    color: '#3FA9F5',
    fontSize: 14,
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  mediaGrid: {
    paddingHorizontal: 16,
    paddingBottom: 20,
    minHeight: 200,
  },
  mediaCard: {
    flex: 1,
    margin: 8,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    overflow: 'hidden',
    maxWidth: (width - 48) / 2,
  },
  mediaThumbnail: {
    width: '100%',
    height: 120,
    backgroundColor: '#1a1a1a',
    position: 'relative',
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  placeholderThumbnail: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  durationText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  pdfBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  pdfPages: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  typeBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mediaInfo: {
    padding: 12,
  },
  mediaTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
    lineHeight: 18,
  },
  mediaDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mediaSize: {
    color: '#CCCCCC',
    fontSize: 12,
  },
  mediaDate: {
    color: '#888',
    fontSize: 12,
  },
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 80,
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
    lineHeight: 20,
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
});