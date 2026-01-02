// import { ThemedText } from '@/components/themed-text';
// import { ThemedView } from '@/components/themed-view';
// import { router } from 'expo-router';
// import { useState } from 'react';
// import { Alert, StyleSheet, TextInput } from 'react-native';

// export default function LoginScreen() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   // Default credentials
//   const defaultCredentials = {
//     email: 'rakesh@gmail.com',
//     password: 'rakesh' // Using username as password based on your data
//   };

//   const handleLogin = () => {
//     // More specific validation
//     if (email.trim() === '' || password.trim() === '') {
//       Alert.alert('Error', 'Please enter both email and password');
//       return;
//     }

//     // Check against default credentials
//     if (email === defaultCredentials.email && password === defaultCredentials.password) {
//       console.log('Login successful with:', { 
//         email, 
//         password,
//         user: {
//           id: 3,
//           name: "Rakesh",
//           username: "rakesh",
//           email: "rakesh@gmail.com",
//           phone: "1234567890",
//           role: 4,
//           role_name: "Customer",
//           status: true
//         }
//       });
//       router.replace('/home');
//     } else {
//       Alert.alert('Login Failed', 'Invalid email or password. Use: rakesh@gmail.com / rakesh');
//     }
//   };

//   // Optional: Auto-fill for demo purposes
//   const fillDemoCredentials = () => {
//     setEmail(defaultCredentials.email);
//     setPassword(defaultCredentials.password);
//   };

//   return (
//     <ThemedView style={styles.container}>
//       <ThemedView style={styles.header}>
//         <ThemedText type="title" style={styles.title}>
//           Welcome
//         </ThemedText>
//         <ThemedText type="default" style={styles.subtitle}>
//           Sign in to continue
//         </ThemedText>
//       </ThemedView>

//       <ThemedView style={styles.form}>
//         <ThemedView style={styles.inputContainer}>
//           <ThemedText type="default" style={styles.label}>
//             Email
//           </ThemedText>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter your email"
//             placeholderTextColor="#999"
//             value={email}
//             onChangeText={setEmail}
//             autoCapitalize="none"
//             keyboardType="email-address"
//           />
//         </ThemedView>

//         <ThemedView style={styles.inputContainer}>
//           <ThemedText type="default" style={styles.label}>
//             Password
//           </ThemedText>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter your password"
//             placeholderTextColor="#999"
//             value={password}
//             onChangeText={setPassword}
//             secureTextEntry
//           />
//         </ThemedView>

//         <ThemedView style={styles.loginButton} onTouchEnd={handleLogin}>
//           <ThemedText type="defaultSemiBold" style={styles.loginButtonText}>
//             Login
//           </ThemedText>
//         </ThemedView>

//         {/* Auto-fill demo credentials button */}
//         <ThemedView style={styles.demoButton} onTouchEnd={fillDemoCredentials}>
//           <ThemedText type="default" style={styles.demoButtonText}>
//             Auto-fill Demo Credentials
//           </ThemedText>
//         </ThemedView>

//         <ThemedText type="default" style={styles.demoText}>
//           Demo: Use rakesh@gmail.com / rakesh
//         </ThemedText>
//       </ThemedView>

//       <ThemedView style={styles.footer}>
//         <ThemedText type="default" style={styles.footerText}>
//           <ThemedText type="link">Sign up</ThemedText>
//         </ThemedText>
//       </ThemedView>
//     </ThemedView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     padding: 20,
//   },
//   header: {
//     alignItems: 'center',
//     marginBottom: 50,
//   },
//   title: {
//     fontSize: 32,
//     marginBottom: 10,
//   },
//   subtitle: {
//     fontSize: 16,
//     opacity: 0.7,
//   },
//   form: {
//     gap: 20,
//   },
//   inputContainer: {
//     gap: 8,
//   },
//   label: {
//     fontSize: 16,
//     marginBottom: 4,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 10,
//     padding: 16,
//     fontSize: 16,
//     backgroundColor: '#f9f9f9',
//   },
//   demoText: {
//     textAlign: 'center',
//     opacity: 0.6,
//     fontStyle: 'italic',
//     marginTop: 10,
//   },
//   loginButton: {
//     backgroundColor: '#007AFF',
//     padding: 16,
//     borderRadius: 10,
//     alignItems: 'center',
//     marginTop: 10,
//   },
//   loginButtonText: {
//     color: 'white',
//     fontSize: 16,
//   },
//   demoButton: {
//     backgroundColor: '#34C759',
//     padding: 12,
//     borderRadius: 10,
//     alignItems: 'center',
//     marginTop: 5,
//   },
//   demoButtonText: {
//     color: 'white',
//     fontSize: 14,
//   },
//   footer: {
//     marginTop: 30,
//     alignItems: 'center',
//   },
//   footerText: {
//     fontSize: 14,
//   },
// });

// import { router } from 'expo-router';
// import { useState } from 'react';
// import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// export default function LoginScreen() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');

//   // Default credentials
//   const defaultCredentials = {
//     email: 'rakesh@gmail.com',
//     password: 'rakesh'
//   };

//   const handleLogin = () => {
//     if (email.trim() === '' || password.trim() === '') {
//       Alert.alert('Error', 'Please enter both email and password');
//       return;
//     }

//     if (email === defaultCredentials.email && password === defaultCredentials.password) {
//       console.log('Login successful with:', { 
//         email, 
//         password,
//         user: {
//           id: 3,
//           name: "Rakesh",
//           username: "rakesh",
//           email: "rakesh@gmail.com",
//           phone: "1234567890",
//           role: 4,
//           role_name: "Customer",
//           status: true
//         }
//       });
//       router.replace('/home');
//     } else {
//       Alert.alert('Login Failed', 'Invalid email or password. Use: rakesh@gmail.com / rakesh');
//     }
//   };

//   const fillDemoCredentials = () => {
//     setEmail(defaultCredentials.email);
//     setPassword(defaultCredentials.password);
//   };

//   return (
//     <View style={styles.container}>
//       {/* Header with Logo */}
//       <View style={styles.header}>
//         <View style={styles.logoContainer}>
//           {/* <MaterialCommunityIcons name="eye" size={80} color="#F5A623" /> */}
//           <View style={styles.titleContainer}>
//             <Text style={styles.titleTelugu}>వ్యూ సింక్</Text>
//             <Text style={styles.titleEnglish}>ViewSync</Text>
//           </View>
//         </View>
//         <Text style={styles.welcomeText}>Welcome Back</Text>
//         <Text style={styles.subtitle}>Sign in to continue to your account</Text>
//       </View>

//       {/* Login Form */}
//       <View style={styles.form}>
//         <View style={styles.inputContainer}>
//           <Text style={styles.label}>Email</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter your email"
//             placeholderTextColor="#999"
//             value={email}
//             onChangeText={setEmail}
//             autoCapitalize="none"
//             keyboardType="email-address"
//           />
//         </View>

//         <View style={styles.inputContainer}>
//           <Text style={styles.label}>Password</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter your password"
//             placeholderTextColor="#999"
//             value={password}
//             onChangeText={setPassword}
//             secureTextEntry
//           />
//         </View>

//         <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
//           <Text style={styles.loginButtonText}>Login</Text>
//         </TouchableOpacity>

//         {/* Auto-fill demo credentials button */}
//         <TouchableOpacity style={styles.demoButton} onPress={fillDemoCredentials}>
//           <Text style={styles.demoButtonText}>Auto-fill Demo Credentials</Text>
//         </TouchableOpacity>

//         <Text style={styles.demoText}>
//           Demo: Use rakesh@gmail.com / rakesh
//         </Text>
//       </View>

//       <View style={styles.footer}>
//         <Text style={styles.footerText}>
//           Don't have an account? <Text style={styles.signupText}>Sign up</Text>
//         </Text>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     padding: 20,
//     backgroundColor: '#001A33', // Your app's background color
//   },
//   header: {
//     alignItems: 'center',
//     marginBottom: 50,
//   },
//   logoContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 20,
//   },
//   titleContainer: {
//     marginLeft: 15,
//   },
//   titleTelugu: {
//     fontFamily: 'Telugu-Title',
//     color: '#FFFFFF',
//     fontSize: 35,
//     letterSpacing: 1,
//   },
//   titleEnglish: {
//     fontFamily: 'English-Title',
//     color: '#FFDFAF',
//     fontSize: 30,
//     marginTop: -2,
//   },
//   welcomeText: {
//     color: '#FFFFFF',
//     fontSize: 28,
//     fontWeight: 'bold',
//     marginBottom: 8,
//   },
//   subtitle: {
//     color: '#CCCCCC',
//     fontSize: 16,
//     opacity: 0.8,
//   },
//   form: {
//     gap: 20,
//   },
//   inputContainer: {
//     gap: 8,
//   },
//   label: {
//     fontSize: 16,
//     color: '#FFFFFF',
//     fontWeight: '600',
//     marginBottom: 4,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.3)',
//     borderRadius: 12,
//     padding: 16,
//     fontSize: 16,
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     color: '#FFFFFF',
//   },
//   demoText: {
//     textAlign: 'center',
//     color: '#CCCCCC',
//     opacity: 0.7,
//     fontStyle: 'italic',
//     marginTop: 10,
//     fontSize: 14,
//   },
//   loginButton: {
//     backgroundColor: '#007AFF',
//     padding: 18,
//     borderRadius: 12,
//     alignItems: 'center',
//     marginTop: 10,
//     shadowColor: '#007AFF',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 6,
//   },
//   loginButtonText: {
//     color: 'white',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   demoButton: {
//     backgroundColor: '#34C759',
//     padding: 15,
//     borderRadius: 12,
//     alignItems: 'center',
//     marginTop: 5,
//     shadowColor: '#34C759',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 6,
//   },
//   demoButtonText: {
//     color: 'white',
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   footer: {
//     marginTop: 30,
//     alignItems: 'center',
//   },
//   footerText: {
//     fontSize: 14,
//     color: '#CCCCCC',
//   },
//   signupText: {
//     color: '#007AFF',
//     fontWeight: '600',
//   },
// });



// import { router } from "expo-router";
// import { useState } from "react";
// import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
// import { registerUser } from "../../services/api";

// export default function RegisterScreen() {
//   const [name, setName] = useState("");
//   const [username, setUsername] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");
//   const [password, setPassword] = useState("");

//   const handleRegister = async () => {
//     if (!name || !username || !email || !phone || !password) {
//       Alert.alert("Error", "Please fill all fields");
//       return;
//     }

//     const payload = {
//       name,
//       username,
//       email,
//       phone,
//       password
//     };

//     const result = await registerUser(payload);

//     console.log("Registration result:", result);

//     if (result?.data.status === true || result.data.status === "success") {
//       Alert.alert("Success", "Account created successfully", [
//         { text: "OK", onPress: () => router.replace("/home") }
//       ]);
//     } else {
//       Alert.alert("Failed", result?.message || "Registration failed");
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Create Account</Text>

//       <TextInput placeholder="Full Name" style={styles.input} placeholderTextColor="#aaa" value={name} onChangeText={setName} />
//       <TextInput placeholder="Username" style={styles.input} placeholderTextColor="#aaa" value={username} onChangeText={setUsername} autoCapitalize="none" />
//       <TextInput placeholder="Email" style={styles.input} placeholderTextColor="#aaa" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
//       <TextInput placeholder="Phone Number" style={styles.input} placeholderTextColor="#aaa" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
//       <TextInput placeholder="Password" style={styles.input} placeholderTextColor="#aaa" value={password} onChangeText={setPassword} secureTextEntry />

//       <TouchableOpacity style={styles.button} onPress={handleRegister}>
//         <Text style={styles.buttonText}>Register</Text>
//       </TouchableOpacity>

//       <TouchableOpacity onPress={() => router.replace("/")}>
//         <Text style={styles.loginText}>Already have an account? Login</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }


// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#001A33",
//     justifyContent: "center",
//     padding: 20,
//   },
//   title: {
//     color: "white",
//     fontSize: 28,
//     fontWeight: "600",
//     textAlign: "center",
//     marginBottom: 30,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "rgba(255,255,255,0.25)",
//     backgroundColor: "rgba(255,255,255,0.12)",
//     borderRadius: 12,
//     padding: 15,
//     marginBottom: 15,
//     color: "white",
//   },
//   button: {
//     backgroundColor: "#007AFF",
//     padding: 18,
//     borderRadius: 12,
//     marginTop: 10,
//   },
//   buttonText: {
//     color: "white",
//     fontSize: 16,
//     textAlign: "center",
//     fontWeight: "bold",
//   },
//   loginText: {
//     textAlign: "center",
//     color: "#CCCCCC",
//     marginTop: 20,
//   }
// });





import { router } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { registerUser } from "../../services/api";

export default function RegisterScreen() {
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    phone: "",
  });

  

  const [loading, setLoading] = useState(false);

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleRegister = async () => {
    // Validation
    if (!form.name || !form.username || !form.email || !form.password || !form.phone) {
      Alert.alert("Error", "All fields are required");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      Alert.alert("Error", "Please enter a valid email address");
      return;
    }

    // Password validation (at least 6 characters)
    if (form.password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters long");
      return;
    }

    setLoading(true);

    try {
      const response = await registerUser(form);
      console.log("Registration Response:", response);

      // Check for success based on your API response structure
      if (response?.status === "success" || response?.code === 201) {
        Alert.alert("Success", response?.message || "Account created successfully!", [
          { 
            text: "OK", 
            onPress: () => router.replace("/login") 
          }
        ]);
      } else {
        Alert.alert(
          "Registration Failed", 
          response?.message || "Something went wrong. Please try again."
        );
      }
    } catch (error) {
      Alert.alert("Error", "An unexpected error occurred");
      console.error("Registration error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      {["name", "username", "email", "password", "phone"].map((field) => (
        <TextInput
          key={field}
          style={styles.input}
          placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
          placeholderTextColor="#aaa"
          secureTextEntry={field === "password"}
          value={form[field]}
          onChangeText={(val) => handleChange(field, val)}
          autoCapitalize={field === "email" ? "none" : "words"}
          keyboardType={
            field === "email" ? "email-address" : 
            field === "phone" ? "phone-pad" : "default"
          }
        />
      ))}

      <TouchableOpacity 
        style={[styles.registerBtn, loading && styles.disabledBtn]} 
        onPress={handleRegister}
        disabled={loading}
      >
        <Text style={styles.btnText}>
          {loading ? "Creating Account..." : "Register"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/login")}>
        {/* <Text style={styles.linkText}>Already have an account? Login</Text> */}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center", backgroundColor: "#001A33" },
  title: { fontSize: 28, color: "#fff", textAlign: "center", marginBottom: 30, fontWeight: "bold" },
  input: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 10,
    padding: 15,
    color: "#fff",
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  registerBtn: {
    backgroundColor: "#007AFF",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  disabledBtn: {
    backgroundColor: "#0056b3",
    opacity: 0.7,
  },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  linkText: { marginTop: 15, color: "#34C759", textAlign: "center", fontWeight: "500" },
});