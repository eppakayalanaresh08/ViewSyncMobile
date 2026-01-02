// // screens/ForgotPasswordScreen.js
// import { Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { useState } from 'react';
// import {
//     Dimensions,
//     KeyboardAvoidingView,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     View
// } from 'react-native';
// import { authApi } from './../services/api';

// const { width } = Dimensions.get('window');

// export default function ForgotPasswordScreen() {
//   const [emailOrUsername, setEmailOrUsername] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');

//   const handleSubmit = async () => {
//     if (!emailOrUsername.trim()) {
//       setError('Please enter your email or username');
//       return;
//     }

//     setLoading(true);
//     setError('');
//     setSuccess('');

//     try {
//       const response = await authApi.requestPasswordReset({
//         email: emailOrUsername
//       });

//       if (response?.status === 'success') {
//         const emailAddress = response.data?.email || 'your registered email';
//         setSuccess(`Password reset email has been sent successfully to ${emailAddress}. Please check your inbox and follow the instructions.`);
//         setEmailOrUsername('');
//       } else {
//         if (response?.errors?.email?.[0]) {
//           setError(response.errors.email[0]);
//         } else if (response?.errors?.username?.[0]) {
//           setError(response.errors.username[0]);
//         } else if (response?.errors?.detail) {
//           setError(response.errors.detail);
//         } else {
//           setError(response?.message || 'Failed to send reset link. Please try again.');
//         }
//       }
//     } catch (error) {
//       setError('An unexpected error occurred');
//       console.error('Forgot password error:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const goToLogin = () => {
//     router.replace('/login');
//   };

//   return (
//     <KeyboardAvoidingView style={styles.container} behavior="padding">
//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         {/* Header */}
//         <View style={styles.header}>
//           <View style={styles.iconContainer}>
//             <Ionicons name="lock-closed-outline" size={40} color="#007AFF" />
//           </View>
//           <Text style={styles.title}>Forgot Password</Text>
//           <Text style={styles.subtitle}>
//             Enter your email to receive a password reset link
//           </Text>
//         </View>

//         {/* Success Message */}
//         {success ? (
//           <View style={styles.successContainer}>
//             <Ionicons name="checkmark-circle-outline" size={20} color="#34C759" />
//             <Text style={styles.successText}>{success}</Text>
//           </View>
//         ) : null}

//         {/* Error Message */}
//         {error ? (
//           <View style={styles.errorContainer}>
//             <Ionicons name="alert-circle-outline" size={20} color="#FF3B30" />
//             <Text style={styles.errorText}>{error}</Text>
//           </View>
//         ) : null}

//         {/* Form */}
//         <View style={styles.formContainer}>
//           <Text style={styles.label}>Email Address</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="your-email@example.com"
//             placeholderTextColor="#888"
//             value={emailOrUsername}
//             onChangeText={setEmailOrUsername}
//             keyboardType="email-address"
//             autoCapitalize="none"
//             autoComplete="email"
//             editable={!loading}
//           />
//           <Text style={styles.hint}>
//             Enter your registered email address
//           </Text>

//           <TouchableOpacity
//             style={[styles.submitBtn, loading && styles.disabledBtn]}
//             onPress={handleSubmit}
//             disabled={loading}
//           >
//             {loading ? (
//               <View style={styles.loadingContainer}>
//                 <Ionicons name="refresh" size={20} color="#fff" style={styles.spinner} />
//                 <Text style={styles.btnText}>Sending...</Text>
//               </View>
//             ) : (
//               <Text style={styles.btnText}>Send Reset Link</Text>
//             )}
//           </TouchableOpacity>
//         </View>

//         {/* Back to Login */}
//         <TouchableOpacity style={styles.backBtn} onPress={goToLogin}>
//           <Ionicons name="arrow-back" size={20} color="#007AFF" />
//           <Text style={styles.backText}>Back to Login</Text>
//         </TouchableOpacity>

//         {/* Footer */}
//         <View style={styles.footer}>
//           <Text style={styles.footerText}>
//             Secure password reset • ViewSync
//           </Text>
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#001A33',
//   },
//   scrollContainer: {
//     flexGrow: 1,
//     justifyContent: 'center',
//     padding: 20,
//   },
//   header: {
//     alignItems: 'center',
//     marginBottom: 40,
//   },
//   iconContainer: {
//     width: 80,
//     height: 80,
//     borderRadius: 40,
//     backgroundColor: 'rgba(0, 122, 255, 0.1)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   title: {
//     fontSize: 28,
//     color: '#fff',
//     fontWeight: 'bold',
//     textAlign: 'center',
//     marginBottom: 10,
//   },
//   subtitle: {
//     fontSize: 16,
//     color: 'rgba(255,255,255,0.7)',
//     textAlign: 'center',
//     lineHeight: 24,
//   },
//   successContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: 'rgba(52, 199, 89, 0.1)',
//     borderWidth: 1,
//     borderColor: 'rgba(52, 199, 89, 0.3)',
//     borderRadius: 10,
//     padding: 15,
//     marginBottom: 20,
//   },
//   successText: {
//     color: '#34C759',
//     marginLeft: 10,
//     flex: 1,
//     fontSize: 14,
//   },
//   errorContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255, 59, 48, 0.1)',
//     borderWidth: 1,
//     borderColor: 'rgba(255, 59, 48, 0.3)',
//     borderRadius: 10,
//     padding: 15,
//     marginBottom: 20,
//   },
//   errorText: {
//     color: '#FF3B30',
//     marginLeft: 10,
//     flex: 1,
//   },
//   formContainer: {
//     marginBottom: 30,
//   },
//   label: {
//     color: '#fff',
//     fontSize: 16,
//     marginBottom: 8,
//   },
//   input: {
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     borderWidth: 2,
//     borderColor: 'rgba(255,255,255,0.2)',
//     borderRadius: 15,
//     padding: 18,
//     fontSize: 16,
//     color: '#fff',
//     marginBottom: 8,
//   },
//   hint: {
//     color: 'rgba(255,255,255,0.5)',
//     fontSize: 14,
//     marginBottom: 20,
//   },
//   submitBtn: {
//     backgroundColor: '#007AFF',
//     padding: 18,
//     borderRadius: 15,
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   disabledBtn: {
//     opacity: 0.7,
//   },
//   loadingContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   spinner: {
//     marginRight: 8,
//   },
//   btnText: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   backBtn: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 30,
//   },
//   backText: {
//     color: '#007AFF',
//     fontSize: 16,
//     marginLeft: 8,
//   },
//   footer: {
//     alignItems: 'center',
//   },
//   footerText: {
//     color: 'rgba(255,255,255,0.5)',
//     fontSize: 12,
//   },
// });



















// screens/ForgotPasswordScreen.js
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { authApi } from "./../services/api";

export default function ForgotPasswordScreen() {
  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const emailRegex = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/, []);
  const trimmed = emailOrUsername.trim();
  const isEmail = emailRegex.test(trimmed);

  const handleSubmit = async () => {
    if (!trimmed) {
      setError("Please enter your email or username");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      // ✅ SAME AS YOUR SVELTE: send email OR username
      const payload = isEmail ? { email: trimmed } : { username: trimmed };

      const response = await authApi.requestPasswordReset(payload);

      /**
       * Your backend / clients might return different shapes:
       * - { status: "success", data: { email: "..." } }
       * - { email: "..." }  (apiClient typed version)
       * - { message: "...", errors: {...} }
       */
      const ok =
        response?.status === "success" ||
        response?.success === true ||
        !!response?.data?.email ||
        !!response?.email;

      if (ok) {
        const emailAddress =
          response?.data?.email || response?.email || "your registered email";
        setSuccess(
          `Password reset email has been sent successfully to ${emailAddress}. Please check your inbox and follow the instructions.`
        );
        setEmailOrUsername("");
      } else {
        // ✅ Better error extraction (covers both email + username errors)
        const msg =
          response?.errors?.email?.[0] ||
          response?.errors?.username?.[0] ||
          response?.errors?.detail ||
          response?.detail ||
          response?.message ||
          "Failed to send reset link. Please try again.";
        setError(String(msg));
      }
    } catch (e) {
      console.error("Forgot password error:", e);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const goToLogin = () => router.replace("/login");

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons name="lock-closed-outline" size={40} color="#007AFF" />
          </View>
          <Text style={styles.title}>Forgot Password</Text>
          <Text style={styles.subtitle}>
            Enter your email or username to receive a password reset link
          </Text>
        </View>

        {/* Success Message */}
        {!!success && (
          <View style={styles.successContainer}>
            <Ionicons
              name="checkmark-circle-outline"
              size={20}
              color="#34C759"
            />
            <Text style={styles.successText}>{success}</Text>
          </View>
        )}

        {/* Error Message */}
        {!!error && (
          <View style={styles.errorContainer}>
            <Ionicons name="alert-circle-outline" size={20} color="#FF3B30" />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* Form */}
        <View style={styles.formContainer}>
          <Text style={styles.label}>Email or Username</Text>

          <TextInput
            style={styles.input}
            placeholder="your-email@example.com or username"
            placeholderTextColor="#888"
            value={emailOrUsername}
            onChangeText={(t) => {
              setEmailOrUsername(t);
              if (error) setError("");
              if (success) setSuccess("");
            }}
            keyboardType={isEmail ? "email-address" : "default"}
            autoCapitalize="none"
            autoCorrect={false}
            editable={!loading}
            returnKeyType="send"
            onSubmitEditing={handleSubmit}
          />

          <Text style={styles.hint}>
            We’ll send a reset link to the email on your account.
          </Text>

          <TouchableOpacity
            style={[styles.submitBtn, loading && styles.disabledBtn]}
            onPress={handleSubmit}
            disabled={loading}
            activeOpacity={0.85}
          >
            {loading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator color="#fff" />
                <Text style={[styles.btnText, { marginLeft: 10 }]}>
                  Sending...
                </Text>
              </View>
            ) : (
              <Text style={styles.btnText}>Send Reset Link</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Back to Login */}
        <TouchableOpacity style={styles.backBtn} onPress={goToLogin}>
          <Ionicons name="arrow-back" size={20} color="#007AFF" />
          <Text style={styles.backText}>Back to Login</Text>
        </TouchableOpacity>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Secure password reset • ViewSync</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#001A33" },
  scrollContainer: { flexGrow: 1, justifyContent: "center", padding: 20 },

  header: { alignItems: "center", marginBottom: 40 },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(0, 122, 255, 0.12)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "rgba(255,255,255,0.7)",
    textAlign: "center",
    lineHeight: 24,
  },

  successContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(52, 199, 89, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(52, 199, 89, 0.3)",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  successText: { color: "#34C759", marginLeft: 10, flex: 1, fontSize: 14 },

  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 59, 48, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(255, 59, 48, 0.3)",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  errorText: { color: "#FF3B30", marginLeft: 10, flex: 1 },

  formContainer: { marginBottom: 30 },
  label: { color: "#fff", fontSize: 16, marginBottom: 8 },

  input: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.2)",
    borderRadius: 15,
    padding: 18,
    fontSize: 16,
    color: "#fff",
    marginBottom: 8,
  },
  hint: { color: "rgba(255,255,255,0.5)", fontSize: 14, marginBottom: 20 },

  submitBtn: {
    backgroundColor: "#007AFF",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 20,
  },
  disabledBtn: { opacity: 0.7 },

  loadingContainer: { flexDirection: "row", alignItems: "center" },
  btnText: { color: "#fff", fontSize: 18, fontWeight: "bold" },

  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  },
  backText: { color: "#007AFF", fontSize: 16, marginLeft: 8 },

  footer: { alignItems: "center" },
  footerText: { color: "rgba(255,255,255,0.5)", fontSize: 12 },
});
