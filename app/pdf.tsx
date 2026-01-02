

import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Dimensions,
  FlatList,
  Linking,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { PDFItem, pdfApi } from '../services/api';

const { width } = Dimensions.get('window');

export default function PDFScreen() {
  const { userData, logout } = useAuth();
  const [pdfs, setPdfs] = useState<PDFItem[]>([]);
  const [uploadModalVisible, setUploadModalVisible] = useState(false);
  const [selectedPdf, setSelectedPdf] = useState<PDFItem | null>(null);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Get user ID from AuthContext
  const accountId = userData?.account_id || userData?.id;

  // Load PDFs on component mount or when accountId changes
  useFocusEffect(
    useCallback(() => {
      if (accountId) {
        loadPDFs();
      } else {
        // Handle case where there is no user
        setLoading(false);
        setPdfs([]); // Clear any previous user's data
      }
    }, [accountId])
  );
  
  console.log('PDFs (media_type 7 only):', pdfs);
  console.log('Account ID:', accountId);

  const loadPDFs = async () => {
    if (!accountId) {
      Alert.alert('Error', 'User account not found');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const result = await pdfApi.getPDFs(accountId);
      
      if (result.success && result.data) {
        setPdfs(result.data);
        console.log(`Loaded ${result.data.length} PDFs with media_type 7`);
      } else {
        if (result.shouldLogout) {
          Alert.alert('Session Expired', 'Please login again');
          logout();
        } else {
          Alert.alert('Error', result.message || 'Failed to load PDFs');
        }
      }
    } catch (error) {
      console.error('Load PDFs error:', error);
      Alert.alert('Error', 'Failed to load PDFs');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    loadPDFs();
  };

  const handleBack = () => {
    router.back();
  };

  const pickPDF = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/pdf',
        copyToCacheDirectory: true,
      });

      if (result.assets && result.assets[0]) {
        await uploadPDF(result.assets[0]);
      }
    } catch (error) {
      console.error('Error picking PDF:', error);
      Alert.alert('Error', 'Failed to pick PDF file');
      setUploading(false);
    }
  };

  const uploadPDF = async (asset: DocumentPicker.DocumentPickerAsset) => {
    if (!accountId) {
      Alert.alert('Error', 'User account not found');
      return;
    }

    try {
      setUploading(true);

      // Validate file type
      const fileExtension = asset.name?.split('.').pop()?.toLowerCase() || '';
      if (fileExtension !== 'pdf') {
        Alert.alert('Invalid File Type', 'Please select a PDF file.');
        setUploading(false);
        return;
      }

      // Create FormData according to your API requirements
      const formData = new FormData();
      
      const fileName = asset.name || `document_${Date.now()}.pdf`;
      
      // Append file with proper MIME type
      formData.append('file', {
        uri: asset.uri,
        type: 'application/pdf',
        name: fileName,
      } as any);
      
      // Append account ID and media type as 7 for PDFs
      formData.append('account', accountId.toString());
      formData.append('media_type', '7'); // Set to 7 for PDFs

      console.log('Uploading PDF for account:', accountId);
      console.log('File details:', { fileName, fileExtension, media_type: 7 });
      
      const result = await pdfApi.uploadPDF(formData);
      console.log('Upload result:', result);  

      if (result.success) {
        Alert.alert('Success', 'PDF uploaded successfully!');
        setUploadModalVisible(false);
        // Reload PDFs to show the new one
        loadPDFs();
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
      Alert.alert('Error', 'Failed to upload PDF');
    } finally {
      setUploading(false);
    }
  };

  const deletePDF = async (id: string) => {
    Alert.alert(
      'Delete PDF',
      'Are you sure you want to delete this PDF?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const result = await pdfApi.deletePDF(id);
              
              if (result.success) {
                setPdfs(prev => prev.filter(pdf => pdf.id !== id));
                Alert.alert('Success', 'PDF deleted successfully');
              } else {
                if (result.shouldLogout) {
                  Alert.alert('Session Expired', 'Please login again');
                  logout();
                } else {
                  Alert.alert('Error', result.message || 'Failed to delete PDF');
                }
              }
            } catch (error) {
              console.error('Delete error:', error);
              Alert.alert('Error', 'Failed to delete PDF');
            }
          }
        }
      ]
    );
  };

  const viewPDF = (pdf: PDFItem) => {
    setSelectedPdf(pdf);
    setViewModalVisible(true);
  };

  const openPDF = async (pdf: PDFItem) => {
    try {
      const pdfUrl = getPDFUrl(pdf.uri);
      const supported = await Linking.canOpenURL(pdfUrl);
      if (supported) {
        await Linking.openURL(pdfUrl);
      } else {
        Alert.alert('Error', 'Cannot open PDF file. Make sure you have a PDF reader app installed.');
      }
    } catch (error) {
      console.error('Error opening PDF:', error);
      Alert.alert('Error', 'Failed to open PDF file');
    }
  };

  const getPDFUrl = (uri: string) => {
    if (uri.startsWith('http')) {
      return uri;
    }
    // If it's a relative path, construct the full URL
    return `https://viewsync.cloud${uri}`;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const PDFCard = ({ item }: { item: PDFItem }) => (
    <View style={styles.pdfCard}>
      <TouchableOpacity onPress={() => viewPDF(item)} style={styles.pdfContent}>
        <View style={styles.pdfIconContainer}>
          <MaterialCommunityIcons name="file-pdf-box" size={40} color="#FF4C4C" />
          <Text style={styles.pdfType}>PDF</Text>
        </View>
        
        <View style={styles.pdfInfo}>
          <Text style={styles.pdfName} numberOfLines={2}>{item.name}</Text>
          <Text style={styles.pdfDetails}>
            {formatFileSize(item.size)} • {item.date}
          </Text>
          <Text style={styles.mediaTypeBadge}>
            Media Type: {item.media_type}
          </Text>
        </View>
      </TouchableOpacity>
      
      <View style={styles.pdfActions}>
        <TouchableOpacity 
          style={styles.openButton}
          onPress={() => openPDF(item)}
        >
          <MaterialCommunityIcons name="open-in-new" size={18} color="#007AFF" />
          <Text style={styles.openButtonText}>Open</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.deleteButton}
          onPress={() => deletePDF(item.id)}
        >
          <MaterialCommunityIcons name="delete-outline" size={18} color="#FF3B30" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <MaterialCommunityIcons name="file-pdf-box" size={80} color="#CCCCCC" />
      <Text style={styles.emptyStateTitle}>No PDFs Yet</Text>
      <Text style={styles.emptyStateText}>
        Upload your first PDF document to get started
      </Text>
      <Text style={styles.emptyStateSubText}>
        Only PDFs with media type 7 will be shown here
      </Text>
      <TouchableOpacity 
        style={styles.uploadFirstButton}
        onPress={() => setUploadModalVisible(true)}
      >
        <Text style={styles.uploadFirstButtonText}>Upload PDF</Text>
      </TouchableOpacity>
    </View>
  );

  const LoadingState = () => (
    <View style={styles.loadingState}>
      <ActivityIndicator size="large" color="#007AFF" />
      <Text style={styles.loadingText}>Loading PDFs...</Text>
      <Text style={styles.loadingSubText}>Filtering media type 7</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>PDF Documents</Text>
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
          Uploading as: {userData?.name} (Account ID: {accountId})
        </Text>
        <Text style={styles.mediaTypeInfo}>
          Showing only media type 7 PDFs
        </Text>
      </View>

      {/* Stats Bar */}
      {pdfs.length > 0 && (
        <View style={styles.statsBar}>
          <Text style={styles.statsText}>
            {pdfs.length} {pdfs.length === 1 ? 'Document' : 'Documents'} (Type 7)
          </Text>
          <Text style={styles.statsText}>
            Total Size: {formatFileSize(pdfs.reduce((acc, pdf) => acc + pdf.size, 0))}
          </Text>
        </View>
      )}

      {/* PDF List */}
      {loading ? (
        <LoadingState />
      ) : (
        <FlatList
          data={pdfs}
          renderItem={PDFCard}
          keyExtractor={item => item.id}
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
              <Text style={styles.modalTitle}>Upload PDF</Text>
              <TouchableOpacity onPress={() => setUploadModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={24} color="#001A33" />
              </TouchableOpacity>
            </View>

            <Text style={styles.uploadInfo}>
              Account: {userData?.name} (ID: {accountId})
            </Text>
            <Text style={styles.mediaTypeNotice}>
              PDF will be saved as media type 7
            </Text>

            <TouchableOpacity 
              style={[styles.pickPDFButton, uploading && styles.pickPDFButtonDisabled]}
              onPress={pickPDF}
              disabled={uploading}
            >
              {uploading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <MaterialCommunityIcons name="file-upload-outline" size={24} color="#FFFFFF" />
                  <Text style={styles.pickPDFButtonText}>Choose PDF File</Text>
                </>
              )}
            </TouchableOpacity>

            <Text style={styles.uploadHint}>
              Supported format: PDF only
            </Text>
            <Text style={styles.uploadHint}>
              Media Type: 7
            </Text>
          </View>
        </View>
      </Modal>

      {/* PDF View Modal */}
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
          
          {selectedPdf && (
            <View style={styles.pdfPreview}>
              <View style={styles.pdfPreviewHeader}>
                <MaterialCommunityIcons name="file-pdf-box" size={60} color="#FF4C4C" />
                <Text style={styles.previewTitle}>PDF Document</Text>
              </View>
              
              <View style={styles.pdfDetailsCard}>
                <Text style={styles.detailName} numberOfLines={2}>{selectedPdf.name}</Text>
                
                <View style={styles.detailRow}>
                  <MaterialCommunityIcons name="harddisk" size={16} color="#CCCCCC" />
                  <Text style={styles.detailText}>
                    Size: {formatFileSize(selectedPdf.size)}
                  </Text>
                </View>
                
                <View style={styles.detailRow}>
                  <MaterialCommunityIcons name="calendar" size={16} color="#CCCCCC" />
                  <Text style={styles.detailText}>
                    Uploaded: {selectedPdf.date}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <MaterialCommunityIcons name="type" size={16} color="#CCCCCC" />
                  <Text style={styles.detailText}>
                    Media Type: {selectedPdf.media_type}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <MaterialCommunityIcons name="account" size={16} color="#CCCCCC" />
                  <Text style={styles.detailText}>
                    Account ID: {selectedPdf.account}
                  </Text>
                </View>
              </View>

              <TouchableOpacity 
                style={styles.openPDFButton}
                onPress={() => openPDF(selectedPdf)}
              >
                <MaterialCommunityIcons name="open-in-new" size={20} color="#FFFFFF" />
                <Text style={styles.openPDFButtonText}>Open PDF Document</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.shareButton}
                onPress={() => {
                  // Add share functionality here
                  Alert.alert('Share', 'Share functionality would go here');
                }}
              >
                <MaterialCommunityIcons name="share-variant" size={20} color="#007AFF" />
                <Text style={styles.shareButtonText}>Share Document</Text>
              </TouchableOpacity>
            </View>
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
    padding: 16,
    flexGrow: 1,
  },
  pdfCard: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  pdfContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  pdfIconContainer: {
    alignItems: 'center',
    marginRight: 12,
  },
  pdfType: {
    color: '#FF4C4C',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 4,
  },
  pdfInfo: {
    flex: 1,
  },
  pdfName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  pdfDetails: {
    color: '#CCCCCC',
    fontSize: 12,
    marginBottom: 2,
  },
  mediaTypeBadge: {
    color: '#FF9500',
    fontSize: 10,
    fontWeight: '500',
  },
  pdfActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  openButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,122,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  openButtonText: {
    color: '#007AFF',
    fontSize: 12,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: 'rgba(255,59,48,0.2)',
    padding: 6,
    borderRadius: 8,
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
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateText: {
    color: '#CCCCCC',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 8,
  },
  emptyStateSubText: {
    color: '#FF9500',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 24,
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
  pickPDFButton: {
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  pickPDFButtonDisabled: {
    backgroundColor: '#CCCCCC',
  },
  pickPDFButtonText: {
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
    padding: 20,
  },
  viewModalClose: {
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 10,
    padding: 8,
  },
  pdfPreview: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  pdfPreviewHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  previewTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 12,
  },
  pdfDetailsCard: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    padding: 16,
    width: '100%',
    marginBottom: 20,
  },
  detailName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  detailText: {
    color: '#CCCCCC',
    fontSize: 14,
  },
  openPDFButton: {
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    width: '100%',
    marginBottom: 12,
    gap: 8,
  },
  openPDFButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    width: '100%',
    borderWidth: 1,
    borderColor: '#007AFF',
    gap: 8,
  },
  shareButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
});