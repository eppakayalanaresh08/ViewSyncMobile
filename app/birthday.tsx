





// import { MaterialCommunityIcons } from '@expo/vector-icons';
// import DateTimePicker from '@react-native-community/datetimepicker';
// import * as ImagePicker from "expo-image-picker";
// import { useEffect, useState } from "react";
// import {
//   Alert,
//   FlatList,
//   Image,
//   Modal,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View
// } from "react-native";
// import { useAuth } from "../context/AuthContext";
// import { birthdayApi, BirthdayItem } from "../services/api";

// export default function BirthdayScreen() {
//   const { userData } = useAuth();
//   const [items, setItems] = useState<BirthdayItem[]>([]);
//   const [name, setName] = useState("");
//   const [dob, setDob] = useState(""); // YYYY-MM-DD
//   const [date, setDate] = useState(new Date());
//   const [photo, setPhoto] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [showDatePicker, setShowDatePicker] = useState(false);
//   const [addModalVisible, setAddModalVisible] = useState(false);

//   const username = userData?.username || "abc";

//   useEffect(() => {
//     loadData();
//   }, []);

//   const loadData = async () => {
//     setLoading(true);
//     const res = await birthdayApi.getBirthdays(username);
//     console.log(res, 'res');
//     if (res.success) {
//       setItems(res.data);
//     } else {
//       Alert.alert("Error", res.message || "Failed to load birthdays");
//     }
//     setLoading(false);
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
//         aspect: [1, 1],
//         quality: 0.8,
//       });

//       if (!result.canceled && result.assets[0]) {
//         setPhoto(result.assets[0].uri);
//       }
//     } catch (error) {
//       console.error('Error picking image:', error);
//       Alert.alert('Error', 'Failed to pick image');
//     }
//   };

//   const handleDateChange = (event, selectedDate) => {
//     setShowDatePicker(false);
//     if (selectedDate) {
//       setDate(selectedDate);
//       // Format date as YYYY-MM-DD
//       const formattedDate = selectedDate.toISOString().split('T')[0];
//       setDob(formattedDate);
//     }
//   };

//   const showDatepicker = () => {
//     setShowDatePicker(true);
//   };

//   const handleAdd = async () => {
//     if (!name || !dob || !photo) {
//       Alert.alert("Error", "Please fill all fields and upload a photo");
//       return;
//     }

//     const res = await birthdayApi.addBirthday(name, dob, username, photo);
    
//     if (res.success) {
//       Alert.alert("Success", "Birthday added successfully!");
//       setName("");
//       setDob("");
//       setDate(new Date());
//       setPhoto(null);
//       setAddModalVisible(false);
//       loadData(); // Refresh the list
//     } else {
//       Alert.alert("Error", res.message || "Failed to add birthday");
//     }
//   };

//   const deleteBirthday = async (id: string) => {
//     Alert.alert(
//       "Delete Birthday",
//       "Are you sure you want to delete this birthday?",
//       [
//         { text: "Cancel", style: "cancel" },
//         {
//           text: "Delete",
//           style: "destructive",
//           onPress: async () => {
//             try {
//               const result = await birthdayApi.deleteBirthday(id);
              
//               if (result.success) {
//                 setItems(prev => prev.filter(item => item.id !== id));
//                 Alert.alert("Success", "Birthday deleted successfully");
//               } else {
//                 Alert.alert("Error", result.message || "Failed to delete birthday");
//               }
//             } catch (error) {
//               console.error('Delete error:', error);
//               Alert.alert("Error", "Failed to delete birthday");
//             }
//           }
//         }
//       ]
//     );
//   };

//   const formatDisplayDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric'
//     });
//   };

//   const getDaysUntilBirthday = (dob: string) => {
//     const today = new Date();
//     const birthDate = new Date(dob);
//     const nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    
//     if (nextBirthday < today) {
//       nextBirthday.setFullYear(today.getFullYear() + 1);
//     }
    
//     const diffTime = nextBirthday.getTime() - today.getTime();
//     const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
//     return diffDays;
//   };

//   const renderEmptyList = () => (
//     <View style={styles.emptyContainer}>
//       <MaterialCommunityIcons name="cake-variant" size={80} color="#CCCCCC" />
//       <Text style={styles.emptyText}>No birthdays found</Text>
//       <Text style={styles.emptySubText}>Add a new birthday to get started</Text>
//       <TouchableOpacity 
//         style={styles.addFirstButton}
//         onPress={() => setAddModalVisible(true)}
//       >
//         <Text style={styles.addFirstButtonText}>Add First Birthday</Text>
//       </TouchableOpacity>
//     </View>
//   );

//   const BirthdayCard = ({ item }: { item: BirthdayItem }) => {
//     const daysUntil = getDaysUntilBirthday(item.dob);
    
//     return (
//       <View style={styles.card}>
//         <Image 
//           source={{ uri: `https://viewsync.cloud/${item.photo}` }} 
//           style={styles.avatar} 
//         />
//         <View style={styles.cardContent}>
//           <Text style={styles.name}>{item.name}</Text>
//           <Text style={styles.dob}>{formatDisplayDate(item.dob)}</Text>
//           <View style={styles.daysContainer}>
//             <Text style={styles.daysText}>
//               {daysUntil === 0 ? "🎉 Today!" : `${daysUntil} days until birthday`}
//             </Text>
//           </View>
//         </View>
//         <TouchableOpacity 
//           style={styles.deleteButton}
//           onPress={() => deleteBirthday(item.id)}
//         >
//           <MaterialCommunityIcons name="delete-outline" size={20} color="#FF3B30" />
//         </TouchableOpacity>
//       </View>
//     );
//   };

//   return (
//     // <ProtectedRoute>
//       <View style={styles.container}>
//         {/* Header */}
//         <View style={styles.header}>
//           <Text style={styles.title}>Birthdays</Text>
//           <Text style={styles.subtitle}>User: {username}</Text>
//         </View>

//         {/* Stats Bar */}
//         {items.length > 0 && (
//           <View style={styles.statsBar}>
//             <Text style={styles.statsText}>
//               {items.length} {items.length === 1 ? 'Birthday' : 'Birthdays'}
//             </Text>
//             <Text style={styles.statsText}>
//               Next: {items.length > 0 ? getDaysUntilBirthday(items[0].dob) + ' days' : 'N/A'}
//             </Text>
//           </View>
//         )}

//         {/* Add Button */}
//         <TouchableOpacity 
//           style={styles.addButton}
//           onPress={() => setAddModalVisible(true)}
//         >
//           <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
//           <Text style={styles.addButtonText}>Add Birthday</Text>
//         </TouchableOpacity>

//         {/* List */}
//         {loading ? (
//           <View style={styles.loadingContainer}>
//             <Text style={styles.loadingText}>Loading birthdays...</Text>
//           </View>
//         ) : (
//           <FlatList
//             data={items}
//             keyExtractor={(item) => item.id.toString()}
//             ListEmptyComponent={renderEmptyList}
//             renderItem={({ item }) => <BirthdayCard item={item} />}
//             showsVerticalScrollIndicator={false}
//             contentContainerStyle={styles.listContent}
//           />
//         )}

//         {/* Add Birthday Modal */}
//         <Modal
//           visible={addModalVisible}
//           animationType="slide"
//           transparent={true}
//           onRequestClose={() => setAddModalVisible(false)}
//         >
//           <View style={styles.modalOverlay}>
//             <View style={styles.modalContent}>
//               <View style={styles.modalHeader}>
//                 <Text style={styles.modalTitle}>Add Birthday</Text>
//                 <TouchableOpacity onPress={() => setAddModalVisible(false)}>
//                   <MaterialCommunityIcons name="close" size={24} color="#001A33" />
//                 </TouchableOpacity>
//               </View>

//               <TextInput 
//                 style={styles.input} 
//                 placeholder="Name" 
//                 value={name} 
//                 onChangeText={setName} 
//                 placeholderTextColor="#999"
//               />

//               {/* Date Picker */}
//               <TouchableOpacity style={styles.dateInput} onPress={showDatepicker}>
//                 <Text style={dob ? styles.dateText : styles.datePlaceholder}>
//                   {dob ? formatDisplayDate(dob) : "Select Date of Birth"}
//                 </Text>
//                 <MaterialCommunityIcons name="calendar" size={20} color="#007AFF" />
//               </TouchableOpacity>

//               {showDatePicker && (
//                 <DateTimePicker
//                   value={date}
//                   mode="date"
//                   display="spinner"
//                   onChange={handleDateChange}
//                   maximumDate={new Date()}
//                 />
//               )}

//               {/* Photo Upload */}
//               <TouchableOpacity style={styles.photoBox} onPress={pickImage}>
//                 {photo ? (
//                   <Image source={{ uri: photo }} style={styles.photo} />
//                 ) : (
//                   <View style={styles.photoPlaceholder}>
//                     <MaterialCommunityIcons name="camera" size={32} color="#007AFF" />
//                     <Text style={styles.photoText}>Upload Photo</Text>
//                   </View>
//                 )}
//               </TouchableOpacity>

//               <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
//                 <Text style={styles.addBtnText}>Add Birthday</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </Modal>
//       </View>
//     // </ProtectedRoute>
//   );
// }

// const styles = StyleSheet.create({
//   container: { 
//     flex: 1, 
//     padding: 20, 
//     backgroundColor: "#001A33" 
//   },
//   header: {
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   title: { 
//     color: "#fff", 
//     fontSize: 28, 
//     fontWeight: "bold",
//     marginBottom: 5,
//   },
//   subtitle: {
//     color: "#34C759",
//     fontSize: 16,
//   },
//   statsBar: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingHorizontal: 20,
//     paddingVertical: 12,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     borderRadius: 12,
//     marginBottom: 15,
//   },
//   statsText: {
//     color: '#FFDFAF',
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   addButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: '#007AFF',
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 20,
//   },
//   addButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//     marginLeft: 8,
//   },
//   listContent: {
//     flexGrow: 1,
//   },
//   emptyContainer: {
//     alignItems: "center",
//     padding: 40,
//     marginTop: 50,
//   },
//   emptyText: {
//     color: "#fff",
//     fontSize: 18,
//     fontWeight: 'bold',
//     textAlign: "center",
//     marginTop: 16,
//     marginBottom: 8,
//   },
//   emptySubText: {
//     color: "#aaa",
//     fontSize: 14,
//     textAlign: "center",
//     marginBottom: 20,
//   },
//   addFirstButton: {
//     backgroundColor: '#007AFF',
//     paddingHorizontal: 24,
//     paddingVertical: 12,
//     borderRadius: 12,
//   },
//   addFirstButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   loadingContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   loadingText: {
//     color: "#fff",
//     fontSize: 16,
//   },
//   card: { 
//     flexDirection: "row", 
//     alignItems: "center", 
//     backgroundColor: "rgba(255,255,255,0.1)", 
//     padding: 16, 
//     borderRadius: 16, 
//     marginBottom: 12,
//     position: 'relative',
//   },
//   avatar: { 
//     width: 60, 
//     height: 60, 
//     borderRadius: 30, 
//     marginRight: 16,
//   },
//   cardContent: {
//     flex: 1,
//   },
//   name: { 
//     color: "#fff", 
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 4,
//   },
//   dob: { 
//     color: "#ccc", 
//     fontSize: 14,
//     marginBottom: 4,
//   },
//   daysContainer: {
//     backgroundColor: 'rgba(52, 199, 89, 0.2)',
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 8,
//     alignSelf: 'flex-start',
//   },
//   daysText: {
//     color: '#34C759',
//     fontSize: 12,
//     fontWeight: '600',
//   },
//   deleteButton: {
//     position: 'absolute',
//     top: 12,
//     right: 12,
//     backgroundColor: 'rgba(0,0,0,0.7)',
//     borderRadius: 12,
//     padding: 6,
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
//   input: { 
//     backgroundColor: "#F8F9FA", 
//     borderWidth: 1,
//     borderColor: '#DDDDDD',
//     borderRadius: 12, 
//     padding: 16, 
//     fontSize: 16,
//     marginBottom: 16,
//   },
//   dateInput: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: "#F8F9FA", 
//     borderWidth: 1,
//     borderColor: '#DDDDDD',
//     borderRadius: 12, 
//     padding: 16, 
//     marginBottom: 16,
//   },
//   dateText: {
//     fontSize: 16,
//     color: '#001A33',
//   },
//   datePlaceholder: {
//     fontSize: 16,
//     color: '#999',
//   },
//   photoBox: { 
//     height: 150, 
//     borderRadius: 12, 
//     backgroundColor: "#F8F9FA", 
//     justifyContent: "center", 
//     alignItems: "center", 
//     marginBottom: 20,
//     borderWidth: 1,
//     borderColor: '#DDDDDD',
//     borderStyle: 'dashed',
//   },
//   photo: { 
//     width: "100%", 
//     height: "100%", 
//     borderRadius: 12,
//   },
//   photoPlaceholder: {
//     alignItems: 'center',
//   },
//   photoText: {
//     color: '#007AFF',
//     fontSize: 14,
//     fontWeight: '500',
//     marginTop: 8,
//   },
//   addBtn: { 
//     backgroundColor: "#007AFF", 
//     padding: 16, 
//     borderRadius: 12, 
//     alignItems: "center",
//   },
//   addBtnText: { 
//     color: "#fff", 
//     fontSize: 16,
//     fontWeight: "bold" 
//   },
// });




import { MaterialCommunityIcons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as ImagePicker from "expo-image-picker";
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { useAuth } from "../context/AuthContext";
import { birthdayApi, BirthdayItem } from "../services/api";

export default function BirthdayScreen() {
  const { userData } = useAuth();
  const [items, setItems] = useState<BirthdayItem[]>([]);
  const [name, setName] = useState("");
  const [dob, setDob] = useState(""); // YYYY-MM-DD
  const [date, setDate] = useState(new Date());
  const [photo, setPhoto] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [addModalVisible, setAddModalVisible] = useState(false);

  const username = userData?.username || "abc";

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const res = await birthdayApi.getBirthdays(username);
    console.log(res, 'res');
    if (res.success) {
      setItems(res.data);
    } else {
      Alert.alert("Error", res.message || "Failed to load birthdays");
    }
    setLoading(false);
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
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setPhoto(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDate(selectedDate);
      // Format date as YYYY-MM-DD
      const formattedDate = selectedDate.toISOString().split('T')[0];
      setDob(formattedDate);
    }
  };

  const showDatepicker = () => {
    setShowDatePicker(true);
  };

  const handleAdd = async () => {
    try {
      if (!name || !dob || !photo) {
        Alert.alert("Error", "Please fill all fields and upload a photo");
        return;
      }

      console.log('Adding birthday with:', { name, dob, username, photo });
      const res = await birthdayApi.addBirthday(name, dob, photo);
      console.log('Add birthday response:', res);
      
      if (res.success) {
        Alert.alert("Success", "Birthday added successfully!");
        setName("");
        setDob("");
        setDate(new Date());
        setPhoto(null);
        setAddModalVisible(false);
        loadData(); // Refresh the list
      } else {
        Alert.alert("Error", res.message || "Failed to add birthday");
      }
    } catch (error: any) {
      console.error('Error in handleAdd:', error);
      Alert.alert("Error", error.message || "Network request failed");
    }
  };

  const deleteBirthday = async (id: string) => {
    Alert.alert(
      "Delete Birthday",
      "Are you sure you want to delete this birthday?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              const result = await birthdayApi.deleteBirthday(id);
              
              if (result.success) {
                setItems(prev => prev.filter(item => item.id !== id));
                Alert.alert("Success", "Birthday deleted successfully");
              } else {
                Alert.alert("Error", result.message || "Failed to delete birthday");
              }
            } catch (error) {
              console.error('Delete error:', error);
              Alert.alert("Error", "Failed to delete birthday");
            }
          }
        }
      ]
    );
  };

  const formatDisplayDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getDaysUntilBirthday = (dob: string) => {
    const today = new Date();
    const birthDate = new Date(dob);
    const nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    
    if (nextBirthday < today) {
      nextBirthday.setFullYear(today.getFullYear() + 1);
    }
    
    const diffTime = nextBirthday.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays;
  };

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <MaterialCommunityIcons name="cake-variant" size={80} color="#CCCCCC" />
      <Text style={styles.emptyText}>No birthdays found</Text>
      <Text style={styles.emptySubText}>Add a new birthday to get started</Text>
      <TouchableOpacity 
        style={styles.addFirstButton}
        onPress={() => setAddModalVisible(true)}
      >
        <Text style={styles.addFirstButtonText}>Add First Birthday</Text>
      </TouchableOpacity>
    </View>
  );

  const BirthdayCard = ({ item }: { item: BirthdayItem }) => {
    const daysUntil = getDaysUntilBirthday(item.dob);
    
    return (
      <View style={styles.card}>
        <Image 
          source={{ uri: `https://viewsync.cloud/${item.photo}` }} 
          style={styles.avatar} 
        />
        <View style={styles.cardContent}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.dob}>{formatDisplayDate(item.dob)}</Text>
          <View style={styles.daysContainer}>
            <Text style={styles.daysText}>
              {daysUntil === 0 ? "🎉 Today!" : `${daysUntil} days until birthday`}
            </Text>
          </View>
        </View>
        <TouchableOpacity 
          style={styles.deleteButton}
          onPress={() => deleteBirthday(item.id)}
        >
          <MaterialCommunityIcons name="delete-outline" size={20} color="#FF3B30" />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Birthdays</Text>
        <Text style={styles.subtitle}>User: {username}</Text>
      </View>

      {/* Stats Bar */}
      {items.length > 0 && (
        <View style={styles.statsBar}>
          <Text style={styles.statsText}>
            {items.length} {items.length === 1 ? 'Birthday' : 'Birthdays'}
          </Text>
          <Text style={styles.statsText}>
            Next: {items.length > 0 ? getDaysUntilBirthday(items[0].dob) + ' days' : 'N/A'}
          </Text>
        </View>
      )}

      {/* Add Button */}
      <TouchableOpacity 
        style={styles.addButton}
        onPress={() => setAddModalVisible(true)}
      >
        <MaterialCommunityIcons name="plus" size={24} color="#FFFFFF" />
        <Text style={styles.addButtonText}>Add Birthday</Text>
      </TouchableOpacity>

      {/* List */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading birthdays...</Text>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id.toString()}
          ListEmptyComponent={renderEmptyList}
          renderItem={({ item }) => <BirthdayCard item={item} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      )}

      {/* Add Birthday Modal */}
      <Modal
        visible={addModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setAddModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Birthday</Text>
              <TouchableOpacity onPress={() => setAddModalVisible(false)}>
                <MaterialCommunityIcons name="close" size={24} color="#001A33" />
              </TouchableOpacity>
            </View>

            <TextInput 
              style={styles.input} 
              placeholder="Name" 
              value={name} 
              onChangeText={setName} 
              placeholderTextColor="#999"
            />

            {/* Date Picker */}
            <TouchableOpacity style={styles.dateInput} onPress={showDatepicker}>
              <Text style={dob ? styles.dateText : styles.datePlaceholder}>
                {dob ? formatDisplayDate(dob) : "Select Date of Birth"}
              </Text>
              <MaterialCommunityIcons name="calendar" size={20} color="#007AFF" />
            </TouchableOpacity>

            {showDatePicker && (
              <DateTimePicker
                value={date}
                mode="date"
                display="spinner"
                onChange={handleDateChange}
                maximumDate={new Date()}
              />
            )}

            {/* Photo Upload */}
            <TouchableOpacity style={styles.photoBox} onPress={pickImage}>
              {photo ? (
                <Image source={{ uri: photo }} style={styles.photo} />
              ) : (
                <View style={styles.photoPlaceholder}>
                  <MaterialCommunityIcons name="camera" size={32} color="#007AFF" />
                  <Text style={styles.photoText}>Upload Photo</Text>
                </View>
              )}
            </TouchableOpacity>

            <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
              <Text style={styles.addBtnText}>Add Birthday</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    paddingTop:40,
    padding: 10, 
    backgroundColor: "#001A33" 
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: { 
    color: "#fff", 
    fontSize: 28, 
    fontWeight: "bold",
    marginBottom: 5,
  },
  subtitle: {
    color: "#34C759",
    fontSize: 16,
  },
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    marginBottom: 15,
  },
  statsText: {
    color: '#FFDFAF',
    fontSize: 14,
    fontWeight: '600',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  listContent: {
    flexGrow: 1,
  },
  emptyContainer: {
    alignItems: "center",
    padding: 40,
    marginTop: 50,
  },
  emptyText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: "center",
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubText: {
    color: "#aaa",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 20,
  },
  addFirstButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  addFirstButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: "#fff",
    fontSize: 16,
  },
  card: { 
    flexDirection: "row", 
    alignItems: "center", 
    backgroundColor: "rgba(255,255,255,0.1)", 
    padding: 16, 
    borderRadius: 16, 
    marginBottom: 12,
    position: 'relative',
  },
  avatar: { 
    width: 60, 
    height: 60, 
    borderRadius: 30, 
    marginRight: 16,
  },
  cardContent: {
    flex: 1,
  },
  name: { 
    color: "#fff", 
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  dob: { 
    color: "#ccc", 
    fontSize: 14,
    marginBottom: 4,
  },
  daysContainer: {
    backgroundColor: 'rgba(52, 199, 89, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  daysText: {
    color: '#34C759',
    fontSize: 12,
    fontWeight: '600',
  },
  deleteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 12,
    padding: 6,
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
  input: { 
    backgroundColor: "#F8F9FA", 
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 12, 
    padding: 16, 
    fontSize: 16,
    marginBottom: 16,
  },
  dateInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: "#F8F9FA", 
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 12, 
    padding: 16, 
    marginBottom: 16,
  },
  dateText: {
    fontSize: 16,
    color: '#001A33',
  },
  datePlaceholder: {
    fontSize: 16,
    color: '#999',
  },
  photoBox: { 
    height: 150, 
    borderRadius: 12, 
    backgroundColor: "#F8F9FA", 
    justifyContent: "center", 
    alignItems: "center", 
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderStyle: 'dashed',
  },
  photo: { 
    width: "100%", 
    height: "100%", 
    borderRadius: 12,
  },
  photoPlaceholder: {
    alignItems: 'center',
  },
  photoText: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 8,
  },
  addBtn: { 
    backgroundColor: "#007AFF", 
    padding: 16, 
    borderRadius: 12, 
    alignItems: "center",
  },
  addBtnText: { 
    color: "#fff", 
    fontSize: 16,
    fontWeight: "bold" 
  },
});