// app/help.tsx
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  icon: string;
}

interface ContactOption {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  action: () => void;
}

export default function HelpScreen() {
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const faqData: FAQItem[] = [
    {
      id: '1',
      question: 'How do I upload images?',
      answer: 'Go to the Images section, tap the + button, and select photos from your gallery. You can add multiple images at once.',
      icon: 'image',
    },
    {
      id: '2',
      question: 'Can I organize my media into folders?',
      answer: 'Currently, media is organized by type (Images, Videos, PDFs). We are working on folder support for future updates.',
      icon: 'folder',
    },
    {
      id: '3',
      question: 'How do birthday reminders work?',
      answer: 'Add birthdays with names and dates. The app will show you how many days are left until each birthday and notify you.',
      icon: 'cake',
    },
    {
      id: '4',
      question: 'Is my data stored securely?',
      answer: 'Yes, all your data is stored locally on your device. We dont upload anything to external servers without your permission.',
      icon: 'shield-check',
    },
    {
      id: '5',
      question: 'How do I delete media files?',
      answer: 'Swipe left on any item or tap the delete icon to remove files. Deleted items cannot be recovered.',
      icon: 'delete',
    },
    {
      id: '6',
      question: 'Can I share media with others?',
      answer: 'Yes! Tap on any media file to view it, then use the share button to send it via other apps.',
      icon: 'share',
    },
  ];

  const contactOptions: ContactOption[] = [
    {
      id: '1',
      title: 'Email Support',
      description: 'Send us an email and we will respond within 24 hours',
      icon: 'email',
      color: '#007AFF',
      action: () => Linking.openURL('mailto:support@viewsync.com?subject=ViewSync Support'),
    },
    {
      id: '2',
      title: 'User Guide',
      description: 'Read our comprehensive user guide and tutorials',
      icon: 'book-open',
      color: '#4CD964',
      action: () => Alert.alert('User Guide', 'Opening user guide...'),
    },
    {
      id: '3',
      title: 'Report Issue',
      description: 'Found a bug? Let us know so we can fix it',
      icon: 'bug',
      color: '#FF3B30',
      action: () => Linking.openURL('mailto:bugs@viewsync.com?subject=Bug Report'),
    },
    {
      id: '4',
      title: 'Feature Request',
      description: 'Suggest new features for future updates',
      icon: 'lightbulb',
      color: '#FF9500',
      action: () => Linking.openURL('mailto:features@viewsync.com?subject=Feature Request'),
    },
  ];

  const quickActions = [
    {
      title: 'Images',
      icon: 'image',
      screen: 'images',
      color: '#4CD964',
    },
    {
      title: 'Videos',
      icon: 'play',
      screen: 'videos',
      color: '#F5A623',
    },
    {
      title: 'PDFs',
      icon: 'file-pdf',
      screen: 'pdf',
      color: '#FF4C4C',
    },
    {
      title: 'Birthdays',
      icon: 'cake',
      screen: 'birthday',
      color: '#8E44AD',
    },
  ];

  const handleBack = () => {
    router.back();
  };

  const toggleFAQ = (id: string) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  const navigateToScreen = (screen: string) => {
    router.push(`/${screen}`);
  };

  const openWebsite = () => {
    Linking.openURL('https://viewsync.com');
  };

  const openPrivacyPolicy = () => {
    Alert.alert('Privacy Policy', 'Our privacy policy ensures your data remains secure and private.');
  };

  const openTerms = () => {
    Alert.alert('Terms of Service', 'By using ViewSync, you agree to our terms of service.');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help & Support</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <View style={styles.welcomeIcon}>
            <MaterialCommunityIcons name="help-circle" size={48} color="#E67E22" />
          </View>
          <Text style={styles.welcomeTitle}>How can we help you?</Text>
          <Text style={styles.welcomeText}>
            Find answers to common questions, get support, or learn how to make the most of ViewSync.
          </Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Access</Text>
          <Text style={styles.sectionSubtitle}>Jump to different sections of the app</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.title}
                style={styles.quickActionCard}
                onPress={() => navigateToScreen(action.screen)}
              >
                <View style={[styles.quickActionIcon, { backgroundColor: action.color }]}>
                  <MaterialCommunityIcons name={action.icon} size={24} color="#FFFFFF" />
                </View>
                <Text style={styles.quickActionText}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* FAQ Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
            <Text style={styles.sectionSubtitle}>Common questions and answers</Text>
          </View>
          
          <View style={styles.faqList}>
            {faqData.map((faq) => (
              <View key={faq.id} style={styles.faqItem}>
                <TouchableOpacity
                  style={styles.faqQuestion}
                  onPress={() => toggleFAQ(faq.id)}
                >
                  <View style={styles.faqQuestionLeft}>
                    <MaterialCommunityIcons 
                      name={faq.icon} 
                      size={20} 
                      color="#E67E22" 
                      style={styles.faqIcon}
                    />
                    <Text style={styles.faqQuestionText}>{faq.question}</Text>
                  </View>
                  <MaterialCommunityIcons 
                    name={expandedFAQ === faq.id ? "chevron-up" : "chevron-down"} 
                    size={20} 
                    color="#666" 
                  />
                </TouchableOpacity>
                
                {expandedFAQ === faq.id && (
                  <View style={styles.faqAnswer}>
                    <Text style={styles.faqAnswerText}>{faq.answer}</Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Contact Support */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Get Help</Text>
            <Text style={styles.sectionSubtitle}>Reach out to our support team</Text>
          </View>
          
          <View style={styles.contactGrid}>
            {contactOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={styles.contactCard}
                onPress={option.action}
              >
                <View style={[styles.contactIcon, { backgroundColor: option.color }]}>
                  <MaterialCommunityIcons name={option.icon} size={24} color="#FFFFFF" />
                </View>
                <View style={styles.contactText}>
                  <Text style={styles.contactTitle}>{option.title}</Text>
                  <Text style={styles.contactDescription}>{option.description}</Text>
                </View>
                <MaterialCommunityIcons name="chevron-right" size={20} color="#666" />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* App Info */}
        <View style={styles.infoSection}>
          <View style={styles.appInfo}>
            <MaterialCommunityIcons name="eye" size={40} color="#F5A623" />
            <Text style={styles.appName}>ViewSync</Text>
            <Text style={styles.appVersion}>Version 2.1.0</Text>
            <Text style={styles.appTagline}>Your Personal Media Organizer</Text>
          </View>

          <View style={styles.infoLinks}>
            {/* <TouchableOpacity style={styles.infoLink} onPress={openWebsite}>
              <MaterialCommunityIcons name="web" size={16} color="#007AFF" />
              <Text style={styles.infoLinkText}>Website</Text>
            </TouchableOpacity>
             */}
            
            <TouchableOpacity style={styles.infoLink} onPress={openPrivacyPolicy}>
              <MaterialCommunityIcons name="shield-account" size={16} color="#4CD964" />
              <Text style={styles.infoLinkText}>Privacy Policy</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.infoLink} onPress={openTerms}>
              <MaterialCommunityIcons name="file-document" size={16} color="#FF9500" />
              <Text style={styles.infoLinkText}>Terms of Service</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Made with ❤️ by ViewSync Team
          </Text>
          <Text style={styles.footerCopyright}>
            © 2024 ViewSync. All rights reserved.
          </Text>
        </View>
      </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  welcomeSection: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 32,
    backgroundColor: 'rgba(255,255,255,0.05)',
    marginHorizontal: 20,
    marginTop: 10,
    borderRadius: 16,
    marginBottom: 24,
  },
  welcomeIcon: {
    marginBottom: 16,
  },
  welcomeTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  welcomeText: {
    color: '#CCCCCC',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
  },
  section: {
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  sectionSubtitle: {
    color: '#CCCCCC',
    fontSize: 14,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickActionCard: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  quickActionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickActionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  faqList: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    overflow: 'hidden',
  },
  faqItem: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  faqQuestion: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  faqQuestionLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
  },
  faqIcon: {
    marginRight: 12,
  },
  faqQuestionText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    flex: 1,
  },
  faqAnswer: {
    padding: 16,
    paddingTop: 0,
    backgroundColor: 'rgba(255,255,255,0.02)',
  },
  faqAnswerText: {
    color: '#CCCCCC',
    fontSize: 14,
    lineHeight: 20,
  },
  contactGrid: {
    gap: 12,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  contactIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactText: {
    flex: 1,
  },
  contactTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  contactDescription: {
    color: '#CCCCCC',
    fontSize: 12,
    lineHeight: 16,
  },
  infoSection: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
  },
  appInfo: {
    alignItems: 'center',
    marginBottom: 20,
  },
  appName: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 4,
  },
  appVersion: {
    color: '#FFDFAF',
    fontSize: 14,
    marginBottom: 8,
  },
  appTagline: {
    color: '#CCCCCC',
    fontSize: 14,
    fontStyle: 'italic',
  },
  infoLinks: {
    flexDirection: 'row',
    justifyContent: 'space-around',

  },
  infoLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  infoLinkText: {
    color: '#CCCCCC',
    fontSize: 12,
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  footerText: {
    color: '#CCCCCC',
    fontSize: 14,
    marginBottom: 4,
  },
  footerCopyright: {
    color: '#888',
    fontSize: 12,
  },
});