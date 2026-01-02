// import { router } from "expo-router";
// import { useState } from "react";
// import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
// import { loginUser } from "../services/api";

// export default function LoginScreen() {
//   const [form, setForm] = useState({
//     username: "",
//     password: "",
//   });

//   const [loading, setLoading] = useState(false);

//   const handleChange = (key, value) => {
//     setForm({ ...form, [key]: value });
//   };

//   const handleLogin = async () => {
//     if (!form.username || !form.password) {
//       Alert.alert("Error", "Please enter both username and password");
//       return;
//     }

//     setLoading(true);

//     try {
//       const response = await loginUser(form);
//       console.log("Login Response:", response);

//       if (response?.status === "success" || response?.code === 200) {
//         // Store token and user data (you can use AsyncStorage or Context later)
//         const token = response.data?.token;
//         const userData = response.data?.account;
        
//         // For now, just navigate to home/dashboard
//         Alert.alert("Success", "Login successful!", [
//           { 
//             text: "OK", 
//             onPress: () => router.replace("/(tabs)") // Adjust route as needed
//           }
//         ]);
        
//         // TODO: Store token and user data securely
//         await AsyncStorage.setItem('userToken', token);
//         await AsyncStorage.setItem('userData', JSON.stringify(userData));
        
//       } else {
//         Alert.alert(
//           "Login Failed", 
//           response?.message || "Invalid credentials. Please try again."
//         );
//       }
//     } catch (error) {
//       Alert.alert("Error", "An unexpected error occurred");
//       console.error("Login error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Welcome Back</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="Username"
//         placeholderTextColor="#aaa"
//         value={form.username}
//         onChangeText={(val) => handleChange("username", val)}
//         autoCapitalize="none"
//       />

//       <TextInput
//         style={styles.input}
//         placeholder="Password"
//         placeholderTextColor="#aaa"
//         secureTextEntry
//         value={form.password}
//         onChangeText={(val) => handleChange("password", val)}
//       />

//       <TouchableOpacity 
//         style={[styles.loginBtn, loading && styles.disabledBtn]} 
//         onPress={handleLogin}
//         disabled={loading}
//       >
//         <Text style={styles.btnText}>
//           {loading ? "Signing In..." : "Login"}
//         </Text>
//       </TouchableOpacity>

//       <TouchableOpacity onPress={() => router.push("/register")}>
//         <Text style={styles.linkText}>Don't have an account? Register</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 20, justifyContent: "center", backgroundColor: "#001A33" },
//   title: { fontSize: 28, color: "#fff", textAlign: "center", marginBottom: 30, fontWeight: "bold" },
//   input: {
//     backgroundColor: "rgba(255,255,255,0.12)",
//     borderRadius: 10,
//     padding: 15,
//     color: "#fff",
//     marginBottom: 15,
//     borderWidth: 1,
//     borderColor: "rgba(255,255,255,0.1)",
//   },
//   loginBtn: {
//     backgroundColor: "#34C759",
//     padding: 16,
//     borderRadius: 12,
//     alignItems: "center",
//     marginTop: 10,
//   },
//   disabledBtn: {
//     backgroundColor: "#228B22",
//     opacity: 0.7,
//   },
//   btnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
//   linkText: { marginTop: 15, color: "#007AFF", textAlign: "center", fontWeight: "500" },
// });



// import { router } from "expo-router";
// import { useState } from "react";
// import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
// import { useAuth } from "../context/AuthContext";
// import { loginUser } from "../services/api";

// export default function LoginScreen() {
//   const { login } = useAuth();
//   const [form, setForm] = useState({
//     username: "",
//     password: "",
//   });

//   const [loading, setLoading] = useState(false);

//   const handleChange = (key, value) => {
//     setForm({ ...form, [key]: value });
//   };

//   const handleLogin = async () => {
//     if (!form.username || !form.password) {
//       Alert.alert("Error", "Please enter both username and password");
//       return;
//     }

//     setLoading(true);

//     try {
//       const response = await loginUser(form);
//       console.log("Login Response:", response);

//       if (response?.status === "success" || response?.code === 200) {
//         const token = response.data?.token;
//         const userData = response.data?.account;
        
//         if (token && userData) {
//           // Use the login function from AuthContext
//           await login(token, userData);
          
//           Alert.alert("Success", "Login successful!", [
//             { 
//               text: "OK", 
//               onPress: () => router.replace("/home") // Adjust route as needed
//             }
//           ]);
//         } else {
//           Alert.alert("Error", "Invalid response from server");
//         }
//       } else {
//         Alert.alert(
//           "Login Failed", 
//           response?.message || "Invalid credentials. Please try again."
//         );
//       }
//     } catch (error) {
//       Alert.alert("Error", "An unexpected error occurred");
//       console.error("Login error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Welcome Back</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="Username"
//         placeholderTextColor="#aaa"
//         value={form.username}
//         onChangeText={(val) => handleChange("username", val)}
//         autoCapitalize="none"
//       />

//       <TextInput
//         style={styles.input}
//         placeholder="Password"
//         placeholderTextColor="#aaa"
//         secureTextEntry
//         value={form.password}
//         onChangeText={(val) => handleChange("password", val)}
//       />

//       <TouchableOpacity 
//         style={[styles.loginBtn, loading && styles.disabledBtn]} 
//         onPress={handleLogin}
//         disabled={loading}
//       >
//         <Text style={styles.btnText}>
//           {loading ? "Signing In..." : "Login"}
//         </Text>
//       </TouchableOpacity>

//       <TouchableOpacity onPress={() => router.push("/register")}>
//         <Text style={styles.linkText}>Don't have an account? Register</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, padding: 20, justifyContent: "center", backgroundColor: "#001A33" },
//   title: { fontSize: 28, color: "#fff", textAlign: "center", marginBottom: 30, fontWeight: "bold" },
//   input: {
//     backgroundColor: "rgba(255,255,255,0.12)",
//     borderRadius: 10,
//     padding: 15,
//     color: "#fff",
//     marginBottom: 15,
//     borderWidth: 1,
//     borderColor: "rgba(255,255,255,0.1)",
//   },
//   loginBtn: {
//     backgroundColor: "#34C759",
//     padding: 16,
//     borderRadius: 12,
//     alignItems: "center",
//     marginTop: 10,
//   },
//   disabledBtn: {
//     backgroundColor: "#228B22",
//     opacity: 0.7,
//   },
//   btnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
//   linkText: { marginTop: 15, color: "#007AFF", textAlign: "center", fontWeight: "500" },
// });


















































// import { Ionicons } from "@expo/vector-icons";
// import { router } from "expo-router";
// import { useState } from "react";
// import {
//   Alert,
//   Dimensions,
//   Image,
//   KeyboardAvoidingView,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View
// } from "react-native";
// import { useAuth } from "../context/AuthContext";
// import { loginUser } from "../services/api";

// const { width } = Dimensions.get('window');

// export default function LoginScreen() {
//   const { login } = useAuth();
//   const [form, setForm] = useState({
//     username: "",
//     password: "",
//   });
//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [focusedInput, setFocusedInput] = useState(null);

//   const handleChange = (key, value) => {
//     setForm({ ...form, [key]: value });
//   };

//   const handleLogin = async () => {
//     if (!form.username || !form.password) {
//       Alert.alert("Error", "Please enter both username and password");
//       return;
//     }

//     setLoading(true);

//     try {
//       const response = await loginUser(form);
//       console.log("Login Response:", response);

//       if (response?.status === "success" || response?.code === 200) {
//         const token = response.data?.token;
//         const userData = response.data?.account;
        
//         if (token && userData) {
//           await login(token, userData);
          
//           Alert.alert("Success", "Login successful!", [
//             { 
//               text: "OK", 
//               onPress: () => router.replace("/home")
//             }
//           ]);
//         } else {
//           Alert.alert("Error", "Invalid response from server");
//         }
//       } else {
//         Alert.alert(
//           "Login Failed", 
//           response?.message || "Invalid credentials. Please try again."
//         );
//       }
//     } catch (error) {
//       Alert.alert("Error", "An unexpected error occurred");
//       console.error("Login error:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <KeyboardAvoidingView 
//       style={styles.container}
//       // behavior={Platform.OS === "ios" ? "padding" : "height"}
//     >
//       <ScrollView 
//         contentContainerStyle={styles.scrollContainer}
//         showsVerticalScrollIndicator={false}
//       >
//         {/* Header Section */}
//         <View style={styles.header}>
//            <Image 
//       source={require('../assets/images/‪viewSynclogo.png')}
//       style={styles.logoImage}
//       resizeMode="contain"
//     />
//     {/* <View >
          
//             <Text style={{color:'#fff',fontSize:20,}}>ViewSync</Text>
//           </View> */}
        
//           <Text style={styles.title}>Welcome Back ViewSync</Text>
//           <Text style={styles.subtitle}>Sign in to continue your journey</Text>
//         </View>

//         {/* Form Section */}
//         <View style={styles.formContainer}>
//           {/* Username Input */}
//           <View style={styles.inputContainer}>
//             <Ionicons 
//               name="person-outline" 
//               size={20} 
//               color={focusedInput === 'username' ? '#34C759' : '#888'} 
//               style={styles.inputIcon}
//             />
//             <TextInput
//               style={[
//                 styles.input,
//                 focusedInput === 'username' && styles.inputFocused
//               ]}
//               placeholder="Username"
//               placeholderTextColor="#888"
//               value={form.username}
//               onChangeText={(val) => handleChange("username", val)}
//               onFocus={() => setFocusedInput('username')}
//               onBlur={() => setFocusedInput(null)}
//               autoCapitalize="none"
//               autoComplete="username"
//             />
//           </View>

//           {/* Password Input */}
//           <View style={styles.inputContainer}>
//             <Ionicons 
//               name="lock-closed-outline" 
//               size={20} 
//               color={focusedInput === 'password' ? '#34C759' : '#888'} 
//               style={styles.inputIcon}
//             />
//             <TextInput
//               style={[
//                 styles.input,
//                 focusedInput === 'password' && styles.inputFocused
//               ]}
//               placeholder="Password"
//               placeholderTextColor="#888"
//               secureTextEntry={!showPassword}
//               value={form.password}
//               onChangeText={(val) => handleChange("password", val)}
//               onFocus={() => setFocusedInput('password')}
//               onBlur={() => setFocusedInput(null)}
//               autoComplete="password"
//             />
//             <TouchableOpacity 
//               style={styles.eyeIcon}
//               onPress={() => setShowPassword(!showPassword)}
//             >
//               <Ionicons 
//                 name={showPassword ? "eye-off-outline" : "eye-outline"} 
//                 size={20} 
//                 color="#888" 
//               />
//             </TouchableOpacity>
//           </View>

//           {/* Forgot Password */}
//           {/* <TouchableOpacity style={styles.forgotPassword}>
//             <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
//           </TouchableOpacity> */}

//           {/* Login Button */}
//           <TouchableOpacity 
//             style={[
//               styles.loginBtn, 
//               loading && styles.disabledBtn,
//               // (!form.username || !form.password) && styles.disabledBtn
//             ]} 
//             onPress={handleLogin}
//             disabled={loading || !form.username || !form.password}
//           >
//             {loading ? (
//               <View style={styles.loadingContainer}>
//                 <Ionicons name="refresh" size={20} color="#fff" style={styles.spinner} />
//                 <Text style={styles.btnText}>Signing In...</Text>
//               </View>
//             ) : (
//               <View style={styles.buttonContent}>
//                 <Text style={styles.btnText}>Login</Text>
//                 <Ionicons name="arrow-forward" size={20} color="#fff" />
//               </View>
//             )}
//           </TouchableOpacity>

//           {/* Divider */}
//           <View style={styles.divider}>
//             <View style={styles.dividerLine} />
//             <Text style={styles.dividerText}>or</Text>
//             <View style={styles.dividerLine} />
//           </View>

//           {/* Social Login */}
        
//         </View>

//         {/* Footer */}
//         <View style={styles.footer}>
//           <Text style={styles.footerText}>Don't have an account?</Text>
//           <TouchableOpacity onPress={() => router.push("/register")}>
//             <Text style={styles.registerLink}> Create Account</Text>
//           </TouchableOpacity>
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
//     justifyContent: "center",
//     padding: 20,
//   },
//   logoImage:{
// width:80,
// height:80,
// borderRadius:20
//   },
//   header: {
//     alignItems: "center",
//     marginBottom: 50,
//   },
//   logoContainer: {
//     width: 80,
//     height: 80,
//     borderRadius: 40,
//     // backgroundColor: "rgba(52, 199, 89, 0.1)",
//     justifyContent: "center",
//     alignItems: "center",
//     marginBottom: 20,
//   },
//   title: {
//     fontSize: 20,
//     marginTop:10,
//     color: "#fff",
//     textAlign: "center",
//     fontWeight: "bold",
//     marginBottom: 8,
//   },
//   subtitle: {
//     fontSize: 13,
//     color: "rgba(255,255,255,0.7)",
//     textAlign: "center",
//   },
//   formContainer: {
//     marginBottom: 30,
//   },
//   inputContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "rgba(255,255,255,0.1)",
//     borderRadius: 15,
//     marginBottom: 20,
//     borderWidth: 2,
//     borderColor: "rgba(255,255,255,0.05)",
//   },
//   inputIcon: {
//     marginLeft: 15,
//   },
//   input: {
//     flex: 1,
//     padding: 18,
//     color: "#fff",
//     fontSize: 16,
//   },
//   inputFocused: {
//     // Border color is handled by inputContainer
//   },
//   eyeIcon: {
//     padding: 15,
//   },
//   forgotPassword: {
//     alignSelf: "flex-end",
//     marginBottom: 25,
//   },
//   forgotPasswordText: {
//     color: "#34C759",
//     fontSize: 14,
//     fontWeight: "500",
//   },
//   loginBtn: {
//     backgroundColor: "#1149c3ff",
//     padding: 18,
//     borderRadius: 15,
//     alignItems: "center",
//     marginBottom: 25,
//     // shadowColor: "#34C759",
//     // shadowOffset: {
//     //   width: 0,
//     //   height: 4,
//     // },
//     // shadowOpacity: 0.3,
//     // shadowRadius: 8,
//     // elevation: 8,
//   },
//   disabledBtn: {
//     backgroundColor: "rgba(52, 199, 89, 0.5)",
//     shadowOpacity: 0.1,
    
//   },
//   loadingContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//   },
//   buttonContent: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   spinner: {
//     marginRight: 8,
//   },
//   btnText: {
//     color: "#fff",
//     fontSize: 18,
//     fontWeight: "bold",
//     marginRight: 8,
//   },
//   divider: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 25,
//   },
//   dividerLine: {
//     flex: 1,
//     height: 1,
//     backgroundColor: "rgba(255,255,255,0.2)",
//   },
//   dividerText: {
//     color: "rgba(255,255,255,0.5)",
//     paddingHorizontal: 15,
//     fontSize: 14,
//   },
//   socialContainer: {
//     flexDirection: "row",
//     justifyContent: "center",
//     gap: 15,
//   },
//   socialButton: {
//     width: 50,
//     height: 50,
//     borderRadius: 25,
//     backgroundColor: "rgba(255,255,255,0.1)",
//     justifyContent: "center",
//     alignItems: "center",
//     borderWidth: 1,
//     borderColor: "rgba(255,255,255,0.1)",
//   },
//   footer: {
//     flexDirection: "row",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   footerText: {
//     color: "rgba(255,255,255,0.7)",
//     fontSize: 14,
//   },
//   registerLink: {
//     color: "#34C759",
//     fontSize: 14,
//     fontWeight: "bold",
//   },
// });








































// screens/LoginScreen.js
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Dimensions,
  Image,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { useAuth } from "../context/AuthContext";
import { authApi } from "../services/api";

const { width } = Dimensions.get('window');

export default function LoginScreen() {
  const { login } = useAuth();
  const [form, setForm] = useState({
    username: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [focusedInput, setFocusedInput] = useState(null);

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleLogin = async () => {
    if (!form.username || !form.password) {
      Alert.alert("Error", "Please enter both username and password");
      return;
    }

    setLoading(true);

    try {
      const response = await authApi.login(form);
      console.log("Login Response:", response);

      if (response?.status === "success" || response?.code === 200) {
        const token = response.data?.token;
        const userData = response.data?.account;
        
        if (token && userData) {
          await login(token, userData);
          
          // Check if email needs verification
          if (userData.email_verified === false) {
            // Redirect to verification screen
            Alert.alert(
              "Email Verification Required", 
              "Please verify your email to continue.",
              [
                { 
                  text: "OK", 
                  onPress: () => router.replace("/VerificationScreen")
                }
              ]
            );
          } else {
            // Email is verified, go to home
            Alert.alert("Success", "Login successful!", [
              { 
                text: "OK", 
                onPress: () => router.replace("/home")
              }
            ]);
          }
        } else {
          Alert.alert("Error", "Invalid response from server");
        }
      } else {
        Alert.alert(
          "Login Failed", 
          response?.message || "Invalid credentials. Please try again."
        );
      }
    } catch (error) {
      Alert.alert("Error", "An unexpected error occurred");
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <Image 
          // ../assets/images/‪viewSynclogo.png
            source={require('../assets/images/‪viewSynclogo.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
          <Text style={styles.title}>Welcome Back ViewSync</Text>
          <Text style={styles.subtitle}>Sign in to continue your journey</Text>
        </View>

        {/* Form Section */}
        <View style={styles.formContainer}>
          {/* Username Input */}
          <View style={styles.inputContainer}>
            <Ionicons 
              name="person-outline" 
              size={20} 
              color={focusedInput === 'username' ? '#34C759' : '#888'} 
              style={styles.inputIcon}
            />
            <TextInput
              style={[
                styles.input,
                focusedInput === 'username' && styles.inputFocused
              ]}
              placeholder="Username"
              placeholderTextColor="#888"
              value={form.username}
              onChangeText={(val) => handleChange("username", val)}
              onFocus={() => setFocusedInput('username')}
              onBlur={() => setFocusedInput(null)}
              autoCapitalize="none"
              autoComplete="username"
            />
          </View>

          {/* Password Input */}
          <View style={styles.inputContainer}>
            <Ionicons 
              name="lock-closed-outline" 
              size={20} 
              color={focusedInput === 'password' ? '#34C759' : '#888'} 
              style={styles.inputIcon}
            />
            <TextInput
              style={[
                styles.input,
                focusedInput === 'password' && styles.inputFocused
              ]}
              placeholder="Password"
              placeholderTextColor="#888"
              secureTextEntry={!showPassword}
              value={form.password}
              onChangeText={(val) => handleChange("password", val)}
              onFocus={() => setFocusedInput('password')}
              onBlur={() => setFocusedInput(null)}
              autoComplete="password"
            />
            <TouchableOpacity 
              style={styles.eyeIcon}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons 
                name={showPassword ? "eye-off-outline" : "eye-outline"} 
                size={20} 
                color="#888" 
              />
            </TouchableOpacity>
          </View>

          {/* Forgot Password */}
          <TouchableOpacity 
            style={styles.forgotPassword}
            onPress={() => router.push("/ForgotPasswordScreen")}
          >
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity 
            style={[
              styles.loginBtn, 
              loading && styles.disabledBtn,
            ]} 
            onPress={handleLogin}
            disabled={loading || !form.username || !form.password}
          >
            {loading ? (
              <View style={styles.loadingContainer}>
                <Ionicons name="refresh" size={20} color="#fff" style={styles.spinner} />
                <Text style={styles.btnText}>Signing In...</Text>
              </View>
            ) : (
              <View style={styles.buttonContent}>
                <Text style={styles.btnText}>Login</Text>
                <Ionicons name="arrow-forward" size={20} color="#fff" />
              </View>
            )}
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or</Text>
            <View style={styles.dividerLine} />
          </View>

        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account?</Text>
          <TouchableOpacity onPress={() => router.push("/register")}>
            <Text style={styles.registerLink}> Create Account</Text>
          </TouchableOpacity>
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
    justifyContent: "center",
    padding: 20,
  },
  logoImage:{
    width:80,
    height:80,
    borderRadius:20
  },
  header: {
    alignItems: "center",
    marginBottom: 50,
  },
  title: {
    fontSize: 20,
    marginTop:10,
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    color: "rgba(255,255,255,0.7)",
    textAlign: "center",
  },
  formContainer: {
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.05)",
  },
  inputIcon: {
    marginLeft: 15,
  },
  input: {
    flex: 1,
    padding: 18,
    color: "#fff",
    fontSize: 16,
  },
  inputFocused: {
    // Border color is handled by inputContainer
  },
  eyeIcon: {
    padding: 15,
  },
  forgotPassword: {
    alignSelf: "flex-end",
    marginBottom: 25,
  },
  forgotPasswordText: {
    color: "#34C759",
    fontSize: 14,
    fontWeight: "500",
  },
  loginBtn: {
    backgroundColor: "#1149c3ff",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 25,
  },
  disabledBtn: {
    backgroundColor: "rgba(52, 199, 89, 0.5)",
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  spinner: {
    marginRight: 8,
  },
  btnText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginRight: 8,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  dividerText: {
    color: "rgba(255,255,255,0.5)",
    paddingHorizontal: 15,
    fontSize: 14,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  footerText: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 14,
  },
  registerLink: {
    color: "#34C759",
    fontSize: 14,
    fontWeight: "bold",
  },
});