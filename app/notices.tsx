// app/notices.tsx
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface NoticeItem {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  date: string;
  isRead: boolean;
}

export default function NoticesScreen() {
  const [notices, setNotices] = useState<NoticeItem[]>([
    {
      id: '1',
      title: 'Welcome to ViewSync',
      description: 'We are excited to have you on board! This app will help you manage all your media and important dates in one place.',
      category: 'Announcement',
      priority: 'high',
      date: '2024-03-20',
      isRead: true,
    },
    {
      id: '2',
      title: 'Maintenance Schedule',
      description: 'There will be scheduled maintenance on March 25th from 2:00 AM to 4:00 AM. The app might be temporarily unavailable during this time.',
      category: 'Maintenance',
      priority: 'medium',
      date: '2024-03-18',
      isRead: false,
    }
  ]);

  const [addModalVisible, setAddModalVisible] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState<NoticeItem | null>(null);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [adding, setAdding] = useState(false);
  
  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('General');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');

  const categories = ['General', 'Announcement', 'Update', 'Maintenance'];
  const priorities = [
    { value: 'low', label: 'Low', color: '#4CD964' },
    { value: 'medium', label: 'Medium', color: '#FF9500' },
    { value: 'high', label: 'High', color: '#FF3B30' }
  ];

  const handleBack = () => {
    router.back();
  };

  const addNotice = () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title');
      return;
    }

    if (!description.trim()) {
      Alert.alert('Error', 'Please enter a description');
      return;
    }

    setAdding(true);
    
    const newNotice: NoticeItem = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      date: new Date().toISOString().split('T')[0],
      isRead: false,
    };
    
    setTimeout(() => {
      setNotices(prev => [newNotice, ...prev]);
      setAddModalVisible(false);
      setTitle('');
      setDescription('');
      setCategory('General');
      setPriority('medium');
      setAdding(false);
      Alert.alert('Success', 'Notice added successfully!');
    }, 1000);
  };

  const deleteNotice = (id: string) => {
    Alert.alert(
      'Delete Notice',
      'Are you sure you want to delete this notice?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setNotices(prev => prev.filter(notice => notice.id !== id));
          }
        }
      ]
    );
  };

  const viewNotice = (notice: NoticeItem) => {
    setSelectedNotice(notice);
    setViewModalVisible(true);
    
    if (!notice.isRead) {
      setNotices(prev => 
        prev.map(n => n.id === notice.id ? { ...n, isRead: true } : n)
      );
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#FF3B30';
      case 'medium': return '#FF9500';
      case 'low': return '#4CD964';
      default: return '#8E8E93';
    }
  };

  const NoticeCard = ({ item }: { item: NoticeItem }) => (
    <TouchableOpacity 
      style={[
        styles.noticeCard,
        !item.isRead && styles.unreadCard
      ]}
      onPress={() => viewNotice(item)}
    >
      <View style={styles.cardMain}>
        <View style={styles.cardHeader}>
          <View style={styles.titleSection}>
            {!item.isRead && <View style={styles.unreadDot} />}
            <Text style={styles.noticeTitle} numberOfLines={2}>{item.title}</Text>
          </View>
          <View style={styles.rightSection}>
            <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(item.priority) }]}>
              <Text style={styles.priorityText}>
                {item.priority.charAt(0).toUpperCase()}
              </Text>
            </View>
            <TouchableOpacity 
              style={styles.deleteButton}
              onPress={() => deleteNotice(item.id)}
            >
              <MaterialCommunityIcons name="delete-outline" size={18} color="#FF3B30" />
            </TouchableOpacity>
          </View>
        </View>
        
        <Text style={styles.noticeDescription} numberOfLines={3}>
          {item.description}
        </Text>
        
        <View style={styles.cardFooter}>
          <View style={styles.categoryTag}>
            <MaterialCommunityIcons name="tag-outline" size={14} color="#8E8E93" />
            <Text style={styles.categoryText}>{item.category}</Text>
          </View>
          <Text style={styles.dateText}>{formatDate(item.date)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <MaterialCommunityIcons name="bell-outline" size={80} color="#666" />
      <Text style={styles.emptyStateTitle}>No Notices Yet</Text>
      <Text style={styles.emptyStateText}>
        Create your first notice to get started
      </Text>
      <TouchableOpacity 
        style={styles.addFirstButton}
        onPress={() => setAddModalVisible(true)}
      >
        <Text style={styles.addFirstButtonText}>Create Notice</Text>
      </TouchableOpacity>
    </View>
  );

  const unreadCount = notices.filter(notice => !notice.isRead).length;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Notices</Text>
        </View>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => setAddModalVisible(true)}
        >
          <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Summary Bar */}
      {notices.length > 0 && (
        <View style={styles.summaryBar}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryNumber}>{notices.length}</Text>
            <Text style={styles.summaryLabel}>Total</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryNumber}>{unreadCount}</Text>
            <Text style={styles.summaryLabel}>Unread</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryNumber}>
              {notices.filter(n => n.priority === 'high').length}
            </Text>
            <Text style={styles.summaryLabel}>Important</Text>
          </View>
        </View>
      )}

      {/* Notices List */}
      <FlatList
        data={notices}
        renderItem={NoticeCard}
        keyExtractor={item => item.id}
        contentContainerStyle={[
          styles.listContent,
          notices.length === 0 && styles.emptyList
        ]}
        ListEmptyComponent={EmptyState}
        showsVerticalScrollIndicator={false}
      />

      {/* Add Notice Modal */}
      <Modal
        visible={addModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setAddModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>New Notice</Text>
              <TouchableOpacity onPress={() => setAddModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Title</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Enter notice title"
                  value={title}
                  onChangeText={setTitle}
                  placeholderTextColor="#999"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Description</Text>
                <TextInput
                  style={[styles.textInput, styles.textArea]}
                  placeholder="Enter notice description"
                  value={description}
                  onChangeText={setDescription}
                  placeholderTextColor="#999"
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Category</Text>
                <View style={styles.categoryGrid}>
                  {categories.map((cat) => (
                    <TouchableOpacity
                      key={cat}
                      style={[
                        styles.categoryChip,
                        category === cat && styles.categoryChipSelected
                      ]}
                      onPress={() => setCategory(cat)}
                    >
                      <Text style={[
                        styles.categoryChipText,
                        category === cat && styles.categoryChipTextSelected
                      ]}>
                        {cat}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Priority</Text>
                <View style={styles.priorityGrid}>
                  {priorities.map((pri) => (
                    <TouchableOpacity
                      key={pri.value}
                      style={[
                        styles.priorityChip,
                        { borderColor: pri.color },
                        priority === pri.value && { backgroundColor: pri.color }
                      ]}
                      onPress={() => setPriority(pri.value as 'low' | 'medium' | 'high')}
                    >
                      <Text style={[
                        styles.priorityChipText,
                        priority === pri.value && styles.priorityChipTextSelected
                      ]}>
                        {pri.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <TouchableOpacity 
                style={styles.createButton}
                onPress={addNotice}
                disabled={adding}
              >
                {adding ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <>
                    <MaterialCommunityIcons name="check" size={20} color="#FFFFFF" />
                    <Text style={styles.createButtonText}>Create Notice</Text>
                  </>
                )}
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* View Notice Modal */}
      <Modal
        visible={viewModalVisible}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setViewModalVisible(false)}
      >
        <View style={styles.viewModalOverlay}>
          <View style={styles.viewModalContent}>
            <View style={styles.viewModalHeader}>
              <Text style={styles.viewModalTitle}>Notice Details</Text>
              <TouchableOpacity 
                style={styles.viewModalClose}
                onPress={() => setViewModalVisible(false)}
              >
                <MaterialCommunityIcons name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>
            
            {selectedNotice && (
              <ScrollView style={styles.detailsScroll}>
                <View style={styles.detailsHeader}>
                  <Text style={styles.detailsTitle}>{selectedNotice.title}</Text>
                  <View style={styles.detailsMeta}>
                    <View style={[styles.detailsPriority, { backgroundColor: getPriorityColor(selectedNotice.priority) }]}>
                      <Text style={styles.detailsPriorityText}>
                        {selectedNotice.priority.toUpperCase()}
                      </Text>
                    </View>
                    <View style={styles.detailsCategory}>
                      <MaterialCommunityIcons name="tag" size={16} color="#666" />
                      <Text style={styles.detailsCategoryText}>{selectedNotice.category}</Text>
                    </View>
                  </View>
                </View>

                <Text style={styles.detailsDescription}>{selectedNotice.description}</Text>

                <View style={styles.detailsFooter}>
                  <Text style={styles.detailsDate}>
                    Created on {formatDate(selectedNotice.date)}
                  </Text>
                  <TouchableOpacity 
                    style={styles.deleteButtonLarge}
                    onPress={() => {
                      setViewModalVisible(false);
                      deleteNotice(selectedNotice.id);
                    }}
                  >
                    <MaterialCommunityIcons name="delete-outline" size={20} color="#FF3B30" />
                    <Text style={styles.deleteButtonText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            )}
          </View>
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
    paddingVertical: 16,
    backgroundColor: '#001A33',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    padding: 8,
    marginRight: 12,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  addButton: {
    padding: 8,
  },
  summaryBar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 12,
    padding: 16,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryNumber: {
    color: '#FFDFAF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  summaryLabel: {
    color: '#CCCCCC',
    fontSize: 12,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  noticeCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    marginBottom: 12,
    padding: 16,
  },
  unreadCard: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  cardMain: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  titleSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginRight: 12,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
    marginTop: 6,
    marginRight: 8,
  },
  noticeTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    lineHeight: 20,
  },
  rightSection: {
    alignItems: 'flex-end',
    gap: 8,
  },
  priorityBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  priorityText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  deleteButton: {
    padding: 4,
  },
  noticeDescription: {
    color: '#CCCCCC',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  categoryText: {
    color: '#8E8E93',
    fontSize: 12,
  },
  dateText: {
    color: '#8E8E93',
    fontSize: 12,
  },
  emptyState: {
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
    marginBottom: 24,
    lineHeight: 20,
  },
  addFirstButton: {
    backgroundColor: '#D91E18',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  addFirstButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    width: '100%',
    maxWidth: 400,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
  },
  modalScroll: {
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
    borderColor: '#DDDDDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#F8F9FA',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: '#F8F9FA',
    borderWidth: 1,
    borderColor: '#DDDDDD',
  },
  categoryChipSelected: {
    backgroundColor: '#D91E18',
    borderColor: '#D91E18',
  },
  categoryChipText: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
  categoryChipTextSelected: {
    color: '#FFFFFF',
  },
  priorityGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  priorityChip: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
  },
  priorityChipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
  },
  priorityChipTextSelected: {
    color: '#FFFFFF',
  },
  createButton: {
    backgroundColor: '#D91E18',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 8,
    gap: 8,
    marginTop: 8,
  },
  createButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  viewModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  viewModalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    width: '100%',
    maxWidth: 400,
    maxHeight: '80%',
  },
  viewModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  viewModalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000000',
  },
  viewModalClose: {
    padding: 4,
  },
  detailsScroll: {
    padding: 20,
  },
  detailsHeader: {
    marginBottom: 20,
  },
  detailsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 12,
    lineHeight: 24,
  },
  detailsMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  detailsPriority: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  detailsPriorityText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  detailsCategory: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailsCategoryText: {
    color: '#666666',
    fontSize: 14,
  },
  detailsDescription: {
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
    marginBottom: 20,
  },
  detailsFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  detailsDate: {
    color: '#666666',
    fontSize: 14,
  },
  deleteButtonLarge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: 'rgba(255,59,48,0.1)',
    gap: 6,
  },
  deleteButtonText: {
    color: '#FF3B30',
    fontSize: 14,
    fontWeight: '600',
  },
});





















// import React, { useEffect, useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   RefreshControl,
//   ScrollView,
//   StyleSheet,
//   Text,
//   View,
// } from 'react-native';

// const API_URL = 'https://viewsync.cloud/api/devices/';

// const NoticesScreen = () => {
//   const [devices, setDevices] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [error, setError] = useState(null);

//   const fetchDevices = async () => {
//     try {
//       setError(null);
//       const response = await fetch(API_URL, {
//         method: 'GET',
//         headers: {
//           'Accept': 'application/json',
//           'Content-Type': 'application/json',
//         },
//       });
//       console.log('Fetch Devices Response Status:', response.status);

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }
//       console.log('Fetch Devices Response received');

//       const result = await response.json();
      
      
//       if (result.status === 'success') {
//         setDevices(result.data || []);
//       } else {
//         throw new Error(result.message || 'Failed to fetch devices');
//       }
//     } catch (err) {
//       setError(err.message);
//       Alert.alert('Error', `Failed to load devices: ${err.message}`);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   const onRefresh = () => {
//     setRefreshing(true);
//     fetchDevices();
//   };

//   useEffect(() => {
//     fetchDevices();
//   }, []);

//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleString();
//   };

//   if (loading) {
//     return (
//       <View style={styles.centerContainer}>
//         <ActivityIndicator size="large" color="#007AFF" />
//         <Text style={styles.loadingText}>Loading devices...</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <View style={styles.header}>
//         <Text style={styles.headerTitle}>Devices</Text>
//         <Text style={styles.headerSubtitle}>
//           {devices.length} device{devices.length !== 1 ? 's' : ''} found
//         </Text>
//       </View>

//       <ScrollView
//         style={styles.scrollView}
//         refreshControl={
//           <RefreshControl
//             refreshing={refreshing}
//             onRefresh={onRefresh}
//             colors={['#007AFF']}
//           />
//         }
//       >
//         {error ? (
//           <View style={styles.errorContainer}>
//             <Text style={styles.errorText}>{error}</Text>
//             <Text style={styles.retryText}>Pull down to refresh</Text>
//           </View>
//         ) : devices.length === 0 ? (
//           <View style={styles.emptyContainer}>
//             <Text style={styles.emptyText}>No devices found</Text>
//           </View>
//         ) : (
//           devices.map((device) => (
//             <View key={device.id} style={styles.deviceCard}>
//               <View style={styles.deviceHeader}>
//                 <Text style={styles.deviceName}>{device.name}</Text>
//                 <View style={[
//                   styles.statusBadge,
//                   device.is_paired ? styles.pairedBadge : styles.unpairedBadge
//                 ]}>
//                   <Text style={styles.statusText}>
//                     {device.is_paired ? 'Paired' : 'Unpaired'}
//                   </Text>
//                 </View>
//               </View>

//               <View style={styles.deviceInfo}>
//                 <InfoRow label="ID" value={device.id.toString()} />
//                 <InfoRow label="Pairing Code" value={device.pairing_code} />
//                 <InfoRow label="TV UUID" value={device.tv_uuid} />
//                 <InfoRow 
//                   label="Account" 
//                   value={device.account || 'Not assigned'} 
//                 />
//                 <InfoRow 
//                   label="Created" 
//                   value={formatDate(device.created_at)} 
//                 />
//                 <InfoRow 
//                   label="Updated" 
//                   value={formatDate(device.updated_at)} 
//                 />
//               </View>
//             </View>
//           ))
//         )}
//       </ScrollView>
//     </View>
//   );
// };

// const InfoRow = ({ label, value }) => (
//   <View style={styles.infoRow}>
//     <Text style={styles.infoLabel}>{label}:</Text>
//     <Text style={styles.infoValue}>{value}</Text>
//   </View>
// );

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f5f5f5',
//   },
//   centerContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#f5f5f5',
//   },
//   loadingText: {
//     marginTop: 10,
//     fontSize: 16,
//     color: '#666',
//   },
//   header: {
//     backgroundColor: '#fff',
//     padding: 20,
//     paddingTop: 60,
//     borderBottomWidth: 1,
//     borderBottomColor: '#e0e0e0',
//   },
//   headerTitle: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   headerSubtitle: {
//     fontSize: 16,
//     color: '#666',
//     marginTop: 4,
//   },
//   scrollView: {
//     flex: 1,
//   },
//   deviceCard: {
//     backgroundColor: '#fff',
//     margin: 16,
//     marginBottom: 0,
//     borderRadius: 12,
//     padding: 16,
//     shadowColor: '#000',
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 3,
//   },
//   deviceHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   deviceName: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#333',
//     flex: 1,
//   },
//   statusBadge: {
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 12,
//   },
//   pairedBadge: {
//     backgroundColor: '#4CAF50',
//   },
//   unpairedBadge: {
//     backgroundColor: '#FF9800',
//   },
//   statusText: {
//     color: '#fff',
//     fontSize: 12,
//     fontWeight: '600',
//   },
//   deviceInfo: {
//     gap: 6,
//   },
//   infoRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//   },
//   infoLabel: {
//     fontSize: 14,
//     color: '#666',
//     fontWeight: '500',
//     flex: 1,
//   },
//   infoValue: {
//     fontSize: 14,
//     color: '#333',
//     fontWeight: '400',
//     flex: 2,
//     textAlign: 'right',
//   },
//   errorContainer: {
//     padding: 20,
//     alignItems: 'center',
//   },
//   errorText: {
//     color: '#FF3B30',
//     fontSize: 16,
//     textAlign: 'center',
//     marginBottom: 8,
//   },
//   retryText: {
//     color: '#666',
//     fontSize: 14,
//   },
//   emptyContainer: {
//     padding: 40,
//     alignItems: 'center',
//   },
//   emptyText: {
//     fontSize: 16,
//     color: '#666',
//   },
// });

// export default NoticesScreen;