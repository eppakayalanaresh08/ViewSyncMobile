

// import { Ionicons } from "@expo/vector-icons";
// import { router } from "expo-router";
// import { useState } from "react";
// import {
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View
// } from "react-native";
// import { registerUser } from "../services/api";

// export default function RegisterScreen() {
//   const [form, setForm] = useState({
//     name: "",
//     username: "",
//     email: "",
//     password: "",
//     phone: "",
//   });
  
//   const [isLoading, setIsLoading] = useState(false);
//   const [focusedField, setFocusedField] = useState(null);

//   const handleChange = (key, value) => {
//     setForm({ ...form, [key]: value });
//   };

//   const handleFocus = (field) => setFocusedField(field);
//   const handleBlur = () => setFocusedField(null);

//   const handleRegister = async () => {
//     if (!form.name || !form.username || !form.email || !form.password || !form.phone) {
//       Alert.alert("Error", "All fields are required");
//       return;
//     }

//     if (form.password.length < 6) {
//       Alert.alert("Error", "Password must be at least 6 characters");
//       return;
//     }

//     setIsLoading(true);
    
//     try {
//       const response = await registerUser(form);
//       console.log("Registration Response:", response);
//       console.log("Form Data:", form);

//       if (response.data?.status === true) {
//         Alert.alert("Success", "Account created successfully!", [
//           { text: "OK", onPress: () => router.replace("/login") }
//         ]);
//       } else {
//         Alert.alert("Failed", response?.message || "Something went wrong");
//       }
//     } catch (error) {
//       Alert.alert("Error", "Network error. Please try again.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const getFieldIcon = (field) => {
//     const icons = {
//       name: "person-outline",
//       username: "at-outline",
//       email: "mail-outline",
//       password: "lock-closed-outline",
//       phone: "call-outline"
//     };
//     return icons[field];
//   };

//   return (
//     <KeyboardAvoidingView 
//       style={styles.container}
//       behavior={Platform.OS === "ios" ? "padding" : "height"}
//     >
//       <ScrollView 
//         contentContainerStyle={styles.scrollContainer}
//         showsVerticalScrollIndicator={false}
//       >
//         {/* Header Section */}
//         <View style={styles.header}>
//           <View style={styles.logoContainer}>
//             <Ionicons name="person-add" size={32} color="#007AFF" />
//           </View>
//           <Text style={styles.title}>Create Account</Text>
//           <Text style={styles.subtitle}>Join us today and get started</Text>
//         </View>

//         {/* Form Section */}
//         <View style={styles.formContainer}>
//           {["name", "username", "email", "password", "phone"].map((field) => (
//             <View key={field} style={styles.inputContainer}>
//               <View style={styles.labelContainer}>
//                 <Ionicons 
//                   name={getFieldIcon(field)} 
//                   size={16} 
//                   color={focusedField === field ? "#007AFF" : "#8E8E93"} 
//                 />
//                 <Text style={[
//                   styles.label,
//                   focusedField === field && styles.labelFocused
//                 ]}>
//                   {field.charAt(0).toUpperCase() + field.slice(1)}
//                 </Text>
//               </View>
//               <TextInput
//                 style={[
//                   styles.input,
//                   focusedField === field && styles.inputFocused
//                 ]}
//                 placeholder={`Enter your ${field}`}
//                 placeholderTextColor="#8E8E93"
//                 secureTextEntry={field === "password"}
//                 value={form[field]}
//                 onChangeText={(val) => handleChange(field, val)}
//                 onFocus={() => handleFocus(field)}
//                 onBlur={handleBlur}
//                 autoCapitalize={field === "email" ? "none" : "words"}
//                 keyboardType={
//                   field === "email" ? "email-address" : 
//                   field === "phone" ? "phone-pad" : "default"
//                 }
//               />
//             </View>
//           ))}

//           {/* Register Button */}
//           <TouchableOpacity 
//             style={[
//               styles.registerBtn,
//               isLoading && styles.registerBtnDisabled
//             ]} 
//             onPress={handleRegister}
//             disabled={isLoading}
//           >
//             {isLoading ? (
//               <View style={styles.loadingContainer}>
//                 <Ionicons name="refresh" size={20} color="#fff" />
//                 <Text style={styles.btnText}>Creating Account...</Text>
//               </View>
//             ) : (
//               <View style={styles.btnContent}>
//                 <Text style={styles.btnText}>Create Account</Text>
//                 <Ionicons name="arrow-forward" size={20} color="#fff" />
//               </View>
//             )}
//           </TouchableOpacity>

//           {/* Divider */}
//           <View style={styles.divider}>
//             <View style={styles.dividerLine} />
//             <Text style={styles.dividerText}>OR</Text>
//             <View style={styles.dividerLine} />
//           </View>

//           {/* Login Link */}
//           <TouchableOpacity 
//             style={styles.loginLink} 
//             onPress={() => router.push("/login")}
//           >
//             <Text style={styles.loginText}>
//               Already have an account?{" "}
//               <Text style={styles.loginLinkText}>Sign In</Text>
//             </Text>
//           </TouchableOpacity>
//         </View>

//         {/* Footer */}
//         <View style={styles.footer}>
//           <Text style={styles.footerText}>
//             By registering, you agree to our{" "}
//             <Text style={styles.footerLink}>Terms</Text> and{" "}
//             <Text style={styles.footerLink}>Privacy Policy</Text>
//           </Text>
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#001A33",
//   },
//   scrollContainer: {
//     flexGrow: 1,
//     padding: 24,
//     justifyContent: "center",
//   },
//   header: {
//     alignItems: "center",
//     marginBottom: 40,
//     marginTop:40
//   },
//   logoContainer: {
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     backgroundColor: "rgba(0, 122, 255, 0.1)",
//     justifyContent: "center",
//     alignItems: "center",
//     marginBottom: 16,
//   },
//   title: {
//     fontSize: 32,
//     color: "#fff",
//     fontWeight: "bold",
//     marginBottom: 8,
//     textAlign: "center",
//   },
//   subtitle: {
//     fontSize: 16,
//     color: "rgba(255, 255, 255, 0.7)",
//     textAlign: "center",
//   },
//   formContainer: {
//     marginBottom: 30,
//   },
//   inputContainer: {
//     marginBottom: 20,
//   },
//   labelContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 8,
//   },
//   label: {
//     color: "rgba(255, 255, 255, 0.7)",
//     fontSize: 14,
//     fontWeight: "500",
//     marginLeft: 8,
//   },
//   labelFocused: {
//     color: "#007AFF",
//   },
//   input: {
//     backgroundColor: "rgba(255, 255, 255, 0.08)",
//     borderRadius: 12,
//     padding: 16,
//     color: "#fff",
//     fontSize: 16,
//     borderWidth: 2,
//     borderColor: "transparent",
//   },
//   inputFocused: {
//     backgroundColor: "rgba(255, 255, 255, 0.12)",
//     borderColor: "#007AFF",
//   },
//   registerBtn: {
//     backgroundColor: "#007AFF",
//     padding: 18,
//     borderRadius: 14,
//     alignItems: "center",
//     marginTop: 10,
//     shadowColor: "#007AFF",
//     shadowOffset: {
//       width: 0,
//       height: 4,
//     },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 8,
//   },
//   registerBtnDisabled: {
//     opacity: 0.7,
//   },
//   btnContent: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   loadingContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   btnText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "bold",
//     marginRight: 8,
//   },
//   divider: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginVertical: 30,
//   },
//   dividerLine: {
//     flex: 1,
//     height: 1,
//     backgroundColor: "rgba(255, 255, 255, 0.2)",
//   },
//   dividerText: {
//     color: "rgba(255, 255, 255, 0.5)",
//     paddingHorizontal: 16,
//     fontSize: 14,
//   },
//   loginLink: {
//     alignItems: "center",
//   },
//   loginText: {
//     color: "rgba(255, 255, 255, 0.7)",
//     fontSize: 15,
//   },
//   loginLinkText: {
//     color: "#34C759",
//     fontWeight: "bold",
//   },
//   footer: {
//     alignItems: "center",
//     marginTop: 20,
//   },
//   footerText: {
//     color: "rgba(255, 255, 255, 0.5)",
//     fontSize: 12,
//     textAlign: "center",
//     lineHeight: 16,
//   },
//   footerLink: {
//     color: "rgba(255, 255, 255, 0.7)",
//     fontWeight: "500",
//   },
// });






// screens/RegisterScreen.js
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { authApi } from "../services/api";

export default function RegisterScreen() {
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    phone: "",
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleFocus = (field) => setFocusedField(field);
  const handleBlur = () => setFocusedField(null);

  const handleRegister = async () => {
    if (!form.name || !form.username || !form.email || !form.password || !form.phone) {
      Alert.alert("Error", "All fields are required");
      return;
    }

    if (form.password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await authApi.register(form);
      console.log("Registration Response:", response);

      if (response?.status === "success" || response?.code === 200) {
        Alert.alert(
          "Registration Successful", 
          "Your account has been created! Please check your email for verification code.",
          [
            { 
              text: "OK", 
              onPress: () => {
                // Clear form
                setForm({
                  name: "",
                  username: "",
                  email: "",
                  password: "",
                  phone: "",
                });
                // Go to login
                router.replace("/login");
              }
            }
          ]
        );
      } else {
        Alert.alert(
          "Registration Failed", 
          response?.message || "Something went wrong"
        );
      }
    } catch (error) {
      Alert.alert("Error", "Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const getFieldIcon = (field) => {
    const icons = {
      name: "person-outline",
      username: "at-outline",
      email: "mail-outline",
      password: "lock-closed-outline",
      phone: "call-outline"
    };
    return icons[field];
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Ionicons name="person-add" size={32} color="#007AFF" />
          </View>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Join us today and get started</Text>
        </View>

        {/* Form Section */}
        <View style={styles.formContainer}>
          {["name", "username", "email", "password", "phone"].map((field) => (
            <View key={field} style={styles.inputContainer}>
              <View style={styles.labelContainer}>
                <Ionicons 
                  name={getFieldIcon(field)} 
                  size={16} 
                  color={focusedField === field ? "#007AFF" : "#8E8E93"} 
                />
                <Text style={[
                  styles.label,
                  focusedField === field && styles.labelFocused
                ]}>
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                </Text>
              </View>
              <TextInput
                style={[
                  styles.input,
                  focusedField === field && styles.inputFocused
                ]}
                placeholder={`Enter your ${field}`}
                placeholderTextColor="#8E8E93"
                secureTextEntry={field === "password"}
                value={form[field]}
                onChangeText={(val) => handleChange(field, val)}
                onFocus={() => handleFocus(field)}
                onBlur={handleBlur}
                autoCapitalize={field === "email" ? "none" : "words"}
                keyboardType={
                  field === "email" ? "email-address" : 
                  field === "phone" ? "phone-pad" : "default"
                }
              />
            </View>
          ))}

          {/* Register Button */}
          <TouchableOpacity 
            style={[
              styles.registerBtn,
              isLoading && styles.registerBtnDisabled
            ]} 
            onPress={handleRegister}
            disabled={isLoading}
          >
            {isLoading ? (
              <View style={styles.loadingContainer}>
                <Ionicons name="refresh" size={20} color="#fff" />
                <Text style={styles.btnText}>Creating Account...</Text>
              </View>
            ) : (
              <View style={styles.btnContent}>
                <Text style={styles.btnText}>Create Account</Text>
                <Ionicons name="arrow-forward" size={20} color="#fff" />
              </View>
            )}
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OR</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Login Link */}
          <TouchableOpacity 
            style={styles.loginLink} 
            onPress={() => router.push("/login")}
          >
            <Text style={styles.loginText}>
              Already have an account?{" "}
              <Text style={styles.loginLinkText}>Sign In</Text>
            </Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            By registering, you agree to our{" "}
            <Text style={styles.footerLink}>Terms</Text> and{" "}
            <Text style={styles.footerLink}>Privacy Policy</Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#001A33",
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 24,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
    marginTop:40
  },
  logoContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(0, 122, 255, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.7)",
    textAlign: "center",
  },
  formContainer: {
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 20,
  },
  labelContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  label: {
    color: "rgba(255, 255, 255, 0.7)",
    fontSize: 14,
    fontWeight: "500",
    marginLeft: 8,
  },
  labelFocused: {
    color: "#007AFF",
  },
  input: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 12,
    padding: 16,
    color: "#fff",
    fontSize: 16,
    borderWidth: 2,
    borderColor: "transparent",
  },
  inputFocused: {
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    borderColor: "#007AFF",
  },
  registerBtn: {
    backgroundColor: "#007AFF",
    padding: 18,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },
  registerBtnDisabled: {
    opacity: 0.7,
  },
  btnContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  btnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    marginRight: 8,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 30,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },
  dividerText: {
    color: "rgba(255, 255, 255, 0.5)",
    paddingHorizontal: 16,
    fontSize: 14,
  },
  loginLink: {
    alignItems: "center",
  },
  loginText: {
    color: "rgba(255, 255, 255, 0.7)",
    fontSize: 15,
  },
  loginLinkText: {
    color: "#34C759",
    fontWeight: "bold",
  },
  footer: {
    alignItems: "center",
    marginTop: 20,
  },
  footerText: {
    color: "rgba(255, 255, 255, 0.5)",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 16,
  },
  footerLink: {
    color: "rgba(255, 255, 255, 0.7)",
    fontWeight: "500",
  },
});