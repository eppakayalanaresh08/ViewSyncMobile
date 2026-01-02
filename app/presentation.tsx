// app/presentation.tsx
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { 
  Alert, 
  FlatList, 
  Modal, 
  StyleSheet, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  View,
  Dimensions,
  ActivityIndicator,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

interface Slide {
  id: string;
  title: string;
  content: string;
  layout: 'title' | 'title-content' | 'image' | 'bullet';
  order: number;
}

interface Presentation {
  id: string;
  title: string;
  slides: Slide[];
  createdAt: string;
  updatedAt: string;
}

export default function PresentationScreen() {
  const [presentations, setPresentations] = useState<Presentation[]>([
    {
      id: '1',
      title: 'Project Overview',
      slides: [
        {
          id: '1-1',
          title: 'Welcome',
          content: 'Project Kickoff Meeting',
          layout: 'title',
          order: 1
        },
        {
          id: '1-2',
          title: 'Agenda',
          content: '• Project Goals\n• Timeline\n• Team Members\n• Next Steps',
          layout: 'bullet',
          order: 2
        }
      ],
      createdAt: '2024-03-20',
      updatedAt: '2024-03-20'
    },
    {
      id: '2',
      title: 'Sales Pitch',
      slides: [
        {
          id: '2-1',
          title: 'Our Solution',
          content: 'Revolutionizing the industry with innovative technology',
          layout: 'title-content',
          order: 1
        }
      ],
      createdAt: '2024-03-18',
      updatedAt: '2024-03-19'
    }
  ]);

  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [slideModalVisible, setSlideModalVisible] = useState(false);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [selectedPresentation, setSelectedPresentation] = useState<Presentation | null>(null);
  const [selectedSlide, setSelectedSlide] = useState<Slide | null>(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [creating, setCreating] = useState(false);
  
  // Form states
  const [presentationTitle, setPresentationTitle] = useState('');
  const [slideTitle, setSlideTitle] = useState('');
  const [slideContent, setSlideContent] = useState('');
  const [slideLayout, setSlideLayout] = useState<'title' | 'title-content' | 'image' | 'bullet'>('title-content');

  const layouts = [
    { type: 'title' as const, name: 'Title Slide', icon: 'format-title' },
    { type: 'title-content' as const, name: 'Title + Content', icon: 'text' },
    { type: 'bullet' as const, name: 'Bullet Points', icon: 'format-list-bulleted' },
    { type: 'image' as const, name: 'Image Focus', icon: 'image' }
  ];

  const handleBack = () => {
    router.back();
  };

  const createPresentation = () => {
    if (!presentationTitle.trim()) {
      Alert.alert('Error', 'Please enter a presentation title');
      return;
    }

    setCreating(true);
    
    const newPresentation: Presentation = {
      id: Date.now().toString(),
      title: presentationTitle.trim(),
      slides: [],
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };
    
    setTimeout(() => {
      setPresentations(prev => [newPresentation, ...prev]);
      setCreateModalVisible(false);
      setPresentationTitle('');
      setCreating(false);
      Alert.alert('Success', 'Presentation created successfully!');
    }, 1000);
  };

  const addSlide = () => {
    if (!selectedPresentation) return;
    
    if (!slideTitle.trim()) {
      Alert.alert('Error', 'Please enter a slide title');
      return;
    }

    const newSlide: Slide = {
      id: `${selectedPresentation.id}-${Date.now()}`,
      title: slideTitle.trim(),
      content: slideContent.trim(),
      layout: slideLayout,
      order: selectedPresentation.slides.length + 1
    };

    const updatedPresentation = {
      ...selectedPresentation,
      slides: [...selectedPresentation.slides, newSlide],
      updatedAt: new Date().toISOString().split('T')[0]
    };

    setPresentations(prev => 
      prev.map(p => p.id === selectedPresentation.id ? updatedPresentation : p)
    );
    
    setSlideModalVisible(false);
    setSlideTitle('');
    setSlideContent('');
    setSlideLayout('title-content');
    Alert.alert('Success', 'Slide added successfully!');
  };

  const deletePresentation = (id: string) => {
    Alert.alert(
      'Delete Presentation',
      'Are you sure you want to delete this presentation?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setPresentations(prev => prev.filter(p => p.id !== id));
          }
        }
      ]
    );
  };

  const deleteSlide = (presentationId: string, slideId: string) => {
    setPresentations(prev => 
      prev.map(p => {
        if (p.id === presentationId) {
          const updatedSlides = p.slides.filter(s => s.id !== slideId);
          return {
            ...p,
            slides: updatedSlides,
            updatedAt: new Date().toISOString().split('T')[0]
          };
        }
        return p;
      })
    );
  };

  const viewPresentation = (presentation: Presentation) => {
    setSelectedPresentation(presentation);
    setCurrentSlideIndex(0);
    setViewModalVisible(true);
  };

  const editPresentation = (presentation: Presentation) => {
    setSelectedPresentation(presentation);
    setSlideModalVisible(true);
  };

  const nextSlide = () => {
    if (!selectedPresentation) return;
    setCurrentSlideIndex(prev => 
      prev < selectedPresentation.slides.length - 1 ? prev + 1 : prev
    );
  };

  const prevSlide = () => {
    setCurrentSlideIndex(prev => prev > 0 ? prev - 1 : prev);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const renderSlide = (slide: Slide) => {
    const getLayoutIcon = (layout: string) => {
      switch (layout) {
        case 'title': return 'format-title';
        case 'title-content': return 'text';
        case 'bullet': return 'format-list-bulleted';
        case 'image': return 'image';
        default: return 'file-powerpoint';
      }
    };

    return (
      <View style={styles.slideCard}>
        <View style={styles.slideHeader}>
          <View style={styles.slideTitleSection}>
            <MaterialCommunityIcons 
              name={getLayoutIcon(slide.layout)} 
              size={20} 
              color="#4CD964" 
            />
            <Text style={styles.slideTitle} numberOfLines={1}>{slide.title}</Text>
          </View>
          <Text style={styles.slideOrder}>#{slide.order}</Text>
        </View>
        
        <Text style={styles.slideContentPreview} numberOfLines={2}>
          {slide.content || 'No content'}
        </Text>
      </View>
    );
  };

  const PresentationCard = ({ item }: { item: Presentation }) => (
    <TouchableOpacity 
      style={styles.presentationCard}
      onPress={() => viewPresentation(item)}
    >
      <View style={styles.cardHeader}>
        <View style={styles.titleSection}>
          <MaterialCommunityIcons name="file-powerpoint" size={24} color="#4CD964" />
          <Text style={styles.presentationTitle} numberOfLines={1}>{item.title}</Text>
        </View>
        <View style={styles.cardActions}>
          <TouchableOpacity 
            style={styles.editButton}
            onPress={() => editPresentation(item)}
          >
            <MaterialCommunityIcons name="pencil" size={18} color="#007AFF" />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.deleteButton}
            onPress={() => deletePresentation(item.id)}
          >
            <MaterialCommunityIcons name="delete-outline" size={18} color="#FF3B30" />
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.cardStats}>
        <View style={styles.statItem}>
          <MaterialCommunityIcons name="file-powerpoint-box" size={16} color="#666" />
          <Text style={styles.statText}>{item.slides.length} slides</Text>
        </View>
        <Text style={styles.dateText}>Updated {formatDate(item.updatedAt)}</Text>
      </View>

      {item.slides.length > 0 && (
        <FlatList
          data={item.slides}
          renderItem={({ item: slide }) => renderSlide(slide)}
          keyExtractor={slide => slide.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.slidesList}
        />
      )}

      {item.slides.length === 0 && (
        <View style={styles.emptySlides}>
          <MaterialCommunityIcons name="file-powerpoint-box-outline" size={40} color="#666" />
          <Text style={styles.emptySlidesText}>No slides yet</Text>
          <Text style={styles.emptySlidesSubtext}>Add your first slide to get started</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <MaterialCommunityIcons name="file-powerpoint-box" size={80} color="#666" />
      <Text style={styles.emptyStateTitle}>No Presentations</Text>
      <Text style={styles.emptyStateText}>
        Create your first presentation to get started
      </Text>
      <TouchableOpacity 
        style={styles.createFirstButton}
        onPress={() => setCreateModalVisible(true)}
      >
        <Text style={styles.createFirstButtonText}>Create Presentation</Text>
      </TouchableOpacity>
    </View>
  );

  const renderCurrentSlide = () => {
    if (!selectedPresentation || selectedPresentation.slides.length === 0) return null;
    
    const slide = selectedPresentation.slides[currentSlideIndex];
    
    return (
      <View style={styles.slideContainer}>
        <View style={styles.slideContent}>
          <Text style={styles.presentationViewTitle}>{selectedPresentation.title}</Text>
          
          <View style={styles.currentSlide}>
            <Text style={styles.currentSlideTitle}>{slide.title}</Text>
            
            {slide.layout === 'title' && (
              <View style={styles.titleSlide}>
                <MaterialCommunityIcons name="file-powerpoint" size={60} color="#4CD964" />
              </View>
            )}
            
            {slide.layout === 'title-content' && slide.content && (
              <Text style={styles.slideTextContent}>{slide.content}</Text>
            )}
            
            {slide.layout === 'bullet' && slide.content && (
              <View style={styles.bulletContent}>
                {slide.content.split('\n').map((line, index) => (
                  <View key={index} style={styles.bulletRow}>
                    <Text style={styles.bulletPoint}>•</Text>
                    <Text style={styles.bulletText}>{line.replace('•', '').trim()}</Text>
                  </View>
                ))}
              </View>
            )}
            
            {slide.layout === 'image' && (
              <View style={styles.imageSlide}>
                <MaterialCommunityIcons name="image" size={60} color="#4CD964" />
                <Text style={styles.imagePlaceholder}>Image Slide</Text>
              </View>
            )}
          </View>
          
          <Text style={styles.slideCounter}>
            Slide {currentSlideIndex + 1} of {selectedPresentation.slides.length}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Presentations</Text>
        <TouchableOpacity 
          style={styles.createButton}
          onPress={() => setCreateModalVisible(true)}
        >
          <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Stats Bar */}
      {presentations.length > 0 && (
        <View style={styles.statsBar}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{presentations.length}</Text>
            <Text style={styles.statLabel}>Presentations</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {presentations.reduce((acc, p) => acc + p.slides.length, 0)}
            </Text>
            <Text style={styles.statLabel}>Total Slides</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {presentations.filter(p => p.slides.length > 0).length}
            </Text>
            <Text style={styles.statLabel}>Ready</Text>
          </View>
        </View>
      )}

      {/* Presentations List */}
      <FlatList
        data={presentations}
        renderItem={PresentationCard}
        keyExtractor={item => item.id}
        contentContainerStyle={[
          styles.listContent,
          presentations.length === 0 && styles.emptyList
        ]}
        ListEmptyComponent={EmptyState}
        showsVerticalScrollIndicator={false}
      />

      {/* Create Presentation Modal */}
      <Modal
        visible={createModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setCreateModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>New Presentation</Text>
              <TouchableOpacity onPress={() => setCreateModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Presentation Title</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Enter presentation title"
                value={presentationTitle}
                onChangeText={setPresentationTitle}
                placeholderTextColor="#999"
              />
            </View>

            <TouchableOpacity 
              style={styles.createButtonModal}
              onPress={createPresentation}
              disabled={creating}
            >
              {creating ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <MaterialCommunityIcons name="file-powerpoint-box" size={20} color="#FFFFFF" />
                  <Text style={styles.createButtonText}>Create Presentation</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Add Slide Modal */}
      <Modal
        visible={slideModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSlideModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {selectedPresentation ? `Add Slide to ${selectedPresentation.title}` : 'Add Slide'}
              </Text>
              <TouchableOpacity onPress={() => setSlideModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Slide Title</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Enter slide title"
                  value={slideTitle}
                  onChangeText={setSlideTitle}
                  placeholderTextColor="#999"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Content</Text>
                <TextInput
                  style={[styles.textInput, styles.textArea]}
                  placeholder="Enter slide content"
                  value={slideContent}
                  onChangeText={setSlideContent}
                  placeholderTextColor="#999"
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Slide Layout</Text>
                <View style={styles.layoutGrid}>
                  {layouts.map((layout) => (
                    <TouchableOpacity
                      key={layout.type}
                      style={[
                        styles.layoutOption,
                        slideLayout === layout.type && styles.layoutOptionSelected
                      ]}
                      onPress={() => setSlideLayout(layout.type)}
                    >
                      <MaterialCommunityIcons 
                        name={layout.icon} 
                        size={24} 
                        color={slideLayout === layout.type ? '#FFFFFF' : '#4CD964'} 
                      />
                      <Text style={[
                        styles.layoutText,
                        slideLayout === layout.type && styles.layoutTextSelected
                      ]}>
                        {layout.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <TouchableOpacity 
                style={styles.addSlideButton}
                onPress={addSlide}
              >
                <MaterialCommunityIcons name="plus" size={20} color="#FFFFFF" />
                <Text style={styles.addSlideButtonText}>Add Slide</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* View Presentation Modal */}
      <Modal
        visible={viewModalVisible}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setViewModalVisible(false)}
      >
        <View style={styles.viewModalOverlay}>
          <View style={styles.viewModalContent}>
            <View style={styles.viewModalHeader}>
              <TouchableOpacity 
                style={styles.closeButton}
                onPress={() => setViewModalVisible(false)}
              >
                <MaterialCommunityIcons name="close" size={24} color="#FFFFFF" />
              </TouchableOpacity>
              
              <View style={styles.navigationControls}>
                <TouchableOpacity 
                  style={styles.navButton}
                  onPress={prevSlide}
                  disabled={currentSlideIndex === 0}
                >
                  <MaterialCommunityIcons 
                    name="chevron-left" 
                    size={24} 
                    color={currentSlideIndex === 0 ? '#666' : '#FFFFFF'} 
                  />
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={styles.navButton}
                  onPress={nextSlide}
                  disabled={!selectedPresentation || currentSlideIndex === selectedPresentation.slides.length - 1}
                >
                  <MaterialCommunityIcons 
                    name="chevron-right" 
                    size={24} 
                    color={!selectedPresentation || currentSlideIndex === selectedPresentation.slides.length - 1 ? '#666' : '#FFFFFF'} 
                  />
                </TouchableOpacity>
              </View>
            </View>
            
            {renderCurrentSlide()}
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
  statsBar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 12,
    padding: 16,
  },
  statItem: {
    flex: 1,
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
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  presentationCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    marginBottom: 16,
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
  },
  presentationTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
    flex: 1,
  },
  cardActions: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    padding: 6,
    backgroundColor: 'rgba(0,122,255,0.2)',
    borderRadius: 6,
  },
  deleteButton: {
    padding: 6,
    backgroundColor: 'rgba(255,59,48,0.2)',
    borderRadius: 6,
  },
  cardStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    color: '#CCCCCC',
    fontSize: 12,
  },
  dateText: {
    color: '#888',
    fontSize: 12,
  },
  slidesList: {
    gap: 8,
  },
  slideCard: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 8,
    padding: 12,
    marginRight: 8,
    minWidth: 150,
  },
  slideHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  slideTitleSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  slideTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
    flex: 1,
  },
  slideOrder: {
    color: '#4CD964',
    fontSize: 12,
    fontWeight: 'bold',
  },
  slideContentPreview: {
    color: '#CCCCCC',
    fontSize: 12,
    lineHeight: 16,
  },
  emptySlides: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 8,
  },
  emptySlidesText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 4,
  },
  emptySlidesSubtext: {
    color: '#888',
    fontSize: 12,
    textAlign: 'center',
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
  createFirstButton: {
    backgroundColor: '#4CD964',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  createFirstButtonText: {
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
  layoutGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  layoutOption: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#F8F9FA',
    borderWidth: 2,
    borderColor: '#DDDDDD',
    gap: 8,
  },
  layoutOptionSelected: {
    backgroundColor: '#4CD964',
    borderColor: '#4CD964',
  },
  layoutText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666666',
    textAlign: 'center',
  },
  layoutTextSelected: {
    color: '#FFFFFF',
  },
  createButtonModal: {
    backgroundColor: '#4CD964',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 8,
    gap: 8,
  },
  createButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  addSlideButton: {
    backgroundColor: '#4CD964',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 8,
    gap: 8,
  },
  addSlideButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  viewModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
  },
  viewModalContent: {
    flex: 1,
    backgroundColor: '#001A33',
  },
  viewModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  closeButton: {
    padding: 8,
  },
  navigationControls: {
    flexDirection: 'row',
    gap: 16,
  },
  navButton: {
    padding: 8,
  },
  slideContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  slideContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 40,
    width: '100%',
    maxWidth: 600,
    minHeight: 400,
    justifyContent: 'center',
  },
  presentationViewTitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: '500',
  },
  currentSlide: {
    alignItems: 'center',
  },
  currentSlideTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000000',
    textAlign: 'center',
    marginBottom: 30,
  },
  titleSlide: {
    alignItems: 'center',
    marginTop: 40,
  },
  slideTextContent: {
    fontSize: 18,
    color: '#333333',
    textAlign: 'center',
    lineHeight: 28,
  },
  bulletContent: {
    width: '100%',
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bulletPoint: {
    fontSize: 18,
    color: '#4CD964',
    marginRight: 12,
    marginTop: 2,
  },
  bulletText: {
    fontSize: 18,
    color: '#333333',
    flex: 1,
    lineHeight: 24,
  },
  imageSlide: {
    alignItems: 'center',
    marginTop: 40,
  },
  imagePlaceholder: {
    fontSize: 16,
    color: '#666',
    marginTop: 12,
  },
  slideCounter: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 30,
    fontWeight: '500',
  },
});