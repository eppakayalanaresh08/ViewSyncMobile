// // screens/VerificationScreen.js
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
// import { useAuth } from '../context/AuthContext';
// import { authApi } from '../services/api';

// const { width } = Dimensions.get('window');

// export default function VerificationScreen() {
//   const { user, token, logout, completeVerification, updateUser } = useAuth();
//   const [otp, setOtp] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [resendLoading, setResendLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');

//   const handleOtpChange = (text) => {
//     // Allow only digits and limit to 6 characters
//     const cleaned = text.replace(/\D/g, '');
//     setOtp(cleaned.substring(0, 6));
//   };

//   const handleVerify = async () => {
//     if (!otp || otp.length !== 6) {
//       setError('Please enter a valid 6-digit code');
//       return;
//     }

//     if (!/^\d{6}$/.test(otp)) {
//       setError('Code must contain only numbers');
//       return;
//     }

//     if (!user) {
//       setError('Session expired. Please login again.');
//       return;
//     }

//     setLoading(true);
//     setError('');
//     setSuccess('');

//     try {
//       const response = await authApi.confirmEmailVerification({
//         username: user.username,
//         otp
//       });

//       if (response?.status === 'success' && response.data) {
//         setSuccess('Email verified successfully!');
//         updateUser(response.data);
//         completeVerification();
        
//         // Redirect to home after delay
//         setTimeout(() => {
//           router.replace('/home');
//         }, 1500);
//       } else {
//         if (response?.message?.includes('Invalid verification code')) {
//           setError('Invalid code. Please check and try again.');
//         } else if (response?.message?.includes('expired')) {
//           setError('Code has expired. Please request a new one.');
//         } else if (response?.message?.includes('No verification request found')) {
//           setError('No verification code found. Please request a new one.');
//         } else {
//           setError(response?.message || 'Verification failed. Please try again.');
//         }
//       }
//     } catch (error) {
//       setError('An unexpected error occurred');
//       console.error('Verification error:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleResend = async () => {
//     if (!user) {
//       setError('Session expired. Please login again.');
//       return;
//     }

//     setResendLoading(true);
//     setError('');
//     setSuccess('');

//     try {
//       const response = await authApi.requestEmailVerification({
//         username: user.username
//       });

//       if (response?.status === 'success') {
//         setSuccess('New verification code sent to your email!');
//         setOtp('');
//       } else {
//         setError(response?.message || 'Failed to resend code. Please try again.');
//       }
//     } catch (error) {
//       setError('An unexpected error occurred');
//       console.error('Resend error:', error);
//     } finally {
//       setResendLoading(false);
//     }
//   };

//   const handleLogout = () => {
//     logout();
//     router.replace('/login');
//   };

//   return (
//     <KeyboardAvoidingView style={styles.container} behavior="padding">
//       <ScrollView contentContainerStyle={styles.scrollContainer}>
//         {/* Header */}
//         <View style={styles.header}>
//           <View style={styles.iconContainer}>
//             <Ionicons name="mail-outline" size={40} color="#34C759" />
//           </View>
//           <Text style={styles.title}>Verify Your Email</Text>
//           <Text style={styles.subtitle}>
//             We sent a 6-digit code to your email address. Enter it below to continue.
//           </Text>
//         </View>

//         {/* Error Message */}
//         {error ? (
//           <View style={styles.errorContainer}>
//             <Ionicons name="alert-circle-outline" size={20} color="#FF3B30" />
//             <Text style={styles.errorText}>{error}</Text>
//           </View>
//         ) : null}

//         {/* Success Message */}
//         {success ? (
//           <View style={styles.successContainer}>
//             <Ionicons name="checkmark-circle-outline" size={20} color="#34C759" />
//             <Text style={styles.successText}>{success}</Text>
//           </View>
//         ) : null}

//         {/* OTP Input */}
//         <View style={styles.otpContainer}>
//           <Text style={styles.otpLabel}>Verification Code</Text>
//           <TextInput
//             style={styles.otpInput}
//             value={otp}
//             onChangeText={handleOtpChange}
//             keyboardType="number-pad"
//             maxLength={6}
//             placeholder="000000"
//             placeholderTextColor="#888"
//             textAlign="center"
//             autoFocus
//           />
//           <Text style={styles.otpHint}>Enter the 6-digit code from your email</Text>
//         </View>

//         {/* Verify Button */}
//         <TouchableOpacity
//           style={[styles.verifyBtn, loading && styles.disabledBtn]}
//           onPress={handleVerify}
//           disabled={loading}
//         >
//           {loading ? (
//             <View style={styles.loadingContainer}>
//               <Ionicons name="refresh" size={20} color="#fff" style={styles.spinner} />
//               <Text style={styles.btnText}>Verifying...</Text>
//             </View>
//           ) : (
//             <Text style={styles.btnText}>Verify Email</Text>
//           )}
//         </TouchableOpacity>

//         {/* Resend and Logout */}
//         <View style={styles.actionContainer}>
//           <TouchableOpacity
//             style={styles.resendBtn}
//             onPress={handleResend}
//             disabled={resendLoading}
//           >
//             {resendLoading ? (
//               <Text style={styles.resendText}>Sending...</Text>
//             ) : (
//               <Text style={styles.resendText}>Resend code</Text>
//             )}
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={styles.logoutBtn}
//             onPress={handleLogout}
//           >
//             <Text style={styles.logoutText}>Logout</Text>
//           </TouchableOpacity>
//         </View>

//         {/* Help Text */}
//         <View style={styles.helpContainer}>
//           <Text style={styles.helpText}>
//             Didn't receive the code? Check your spam folder or click "Resend code"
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
//     backgroundColor: 'rgba(52, 199, 89, 0.1)',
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
//   },
//   otpContainer: {
//     marginBottom: 30,
//   },
//   otpLabel: {
//     color: '#fff',
//     fontSize: 16,
//     marginBottom: 10,
//     textAlign: 'center',
//   },
//   otpInput: {
//     backgroundColor: 'rgba(255,255,255,0.1)',
//     borderWidth: 2,
//     borderColor: 'rgba(255,255,255,0.2)',
//     borderRadius: 15,
//     padding: 20,
//     fontSize: 32,
//     color: '#fff',
//     letterSpacing: 10,
//     textAlign: 'center',
//     marginBottom: 10,
//   },
//   otpHint: {
//     color: 'rgba(255,255,255,0.5)',
//     fontSize: 14,
//     textAlign: 'center',
//   },
//   verifyBtn: {
//     backgroundColor: '#34C759',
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
//   actionContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   resendBtn: {
//     padding: 10,
//   },
//   resendText: {
//     color: '#34C759',
//     fontSize: 16,
//   },
//   logoutBtn: {
//     padding: 10,
//   },
//   logoutText: {
//     color: 'rgba(255,255,255,0.7)',
//     fontSize: 16,
//   },
//   helpContainer: {
//     alignItems: 'center',
//   },
//   helpText: {
//     color: 'rgba(255,255,255,0.5)',
//     fontSize: 14,
//     textAlign: 'center',
//   },
// });


// screens/VerificationScreen.js
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
    Dimensions,
    KeyboardAvoidingView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../services/api';

const { width } = Dimensions.get('window');

export default function VerificationScreen() {
  const { user, logout, updateUser } = useAuth();
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleOtpChange = (text) => {
    const cleaned = text.replace(/\D/g, '');
    setOtp(cleaned.substring(0, 6));
  };

  const handleVerify = async () => {
    if (!otp || otp.length !== 6) {
      setError('Please enter a valid 6-digit code');
      return;
    }

    if (!user) {
      setError('Session expired. Please login again.');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await authApi.confirmEmailVerification({
        username: user.username,
        otp
      });

      console.log('Verify response:', response);

      if (response?.status === 'success' || response?.code === 200) {
        const updatedUser = response.data?.account || response.data;
        
        if (updatedUser) {
          // Update user in context and storage
          await updateUser({
            ...user,
            email_verified: true,
            ...updatedUser
          });
          
          setSuccess('Email verified successfully! Redirecting...');
          
          setTimeout(() => {
            router.replace('/home');
          }, 1500);
        } else {
          setError('Verification successful but user data not received');
        }
      } else {
        if (response?.message?.includes('Invalid') || response?.message?.includes('invalid')) {
          setError('Invalid verification code. Please check and try again.');
        } else if (response?.message?.includes('expired')) {
          setError('Verification code has expired. Please request a new one.');
        } else {
          setError(response?.message || 'Verification failed. Please try again.');
        }
      }
    } catch (error) {
      setError('Network error. Please check your connection.');
      console.error('Verification error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!user) {
      setError('Session expired. Please login again.');
      return;
    }

    setResendLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await authApi.requestEmailVerification({
        username: user.username,
        email: user.email
      });

      console.log('Resend response:', response);

      if (response?.status === 'success' || response?.code === 200) {
        setSuccess('New verification code sent to your email!');
        setOtp('');
      } else {
        setError(response?.message || 'Failed to resend code. Please try again.');
      }
    } catch (error) {
      setError('Network error. Please check your connection.');
      console.error('Resend error:', error);
    } finally {
      setResendLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.replace('/login');
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Ionicons name="mail-outline" size={40} color="#34C759" />
          </View>
          <Text style={styles.title}>Verify Your Email</Text>
          <Text style={styles.subtitle}>
            We sent a 6-digit code to {user?.email || 'your email'}
          </Text>
        </View>

        {/* Error Message */}
        {error ? (
          <View style={styles.errorContainer}>
            <Ionicons name="alert-circle-outline" size={20} color="#FF3B30" />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        {/* Success Message */}
        {success ? (
          <View style={styles.successContainer}>
            <Ionicons name="checkmark-circle-outline" size={20} color="#34C759" />
            <Text style={styles.successText}>{success}</Text>
          </View>
        ) : null}

        {/* OTP Input */}
        <View style={styles.otpContainer}>
          <Text style={styles.otpLabel}>Verification Code</Text>
          <TextInput
            style={styles.otpInput}
            value={otp}
            onChangeText={handleOtpChange}
            keyboardType="number-pad"
            maxLength={6}
            placeholder="000000"
            placeholderTextColor="#888"
            textAlign="center"
            autoFocus
          />
          <Text style={styles.otpHint}>Enter the 6-digit code</Text>
        </View>

        {/* Verify Button */}
        <TouchableOpacity
          style={[styles.verifyBtn, (loading || otp.length !== 6) && styles.disabledBtn]}
          onPress={handleVerify}
          disabled={loading || otp.length !== 6}
        >
          {loading ? (
            <View style={styles.loadingContainer}>
              <Ionicons name="refresh" size={20} color="#fff" style={styles.spinner} />
              <Text style={styles.btnText}>Verifying...</Text>
            </View>
          ) : (
            <Text style={styles.btnText}>Verify Email</Text>
          )}
        </TouchableOpacity>

        {/* Action Buttons */}
        <View style={styles.actionContainer}>
          <TouchableOpacity
            style={styles.resendBtn}
            onPress={handleResend}
            disabled={resendLoading}
          >
            {resendLoading ? (
              <Text style={styles.resendText}>Sending...</Text>
            ) : (
              <Text style={styles.resendText}>Resend Code</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.logoutBtn}
            onPress={handleLogout}
          >
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* Help Text */}
        <View style={styles.helpContainer}>
          <Text style={styles.helpText}>
            Didn't receive the code? Check your spam folder or resend.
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
    justifyContent: "center",
    padding: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(52, 199, 89, 0.1)",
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
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 59, 48, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(255, 59, 48, 0.3)",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  errorText: {
    color: "#FF3B30",
    marginLeft: 10,
    flex: 1,
  },
  successContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(52, 199, 89, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(52, 199, 89, 0.3)",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  successText: {
    color: "#34C759",
    marginLeft: 10,
    flex: 1,
  },
  otpContainer: {
    marginBottom: 30,
  },
  otpLabel: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 10,
    textAlign: "center",
  },
  otpInput: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.2)",
    borderRadius: 15,
    padding: 20,
    fontSize: 32,
    color: "#fff",
    letterSpacing: 10,
    textAlign: "center",
    marginBottom: 10,
  },
  otpHint: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 14,
    textAlign: "center",
  },
  verifyBtn: {
    backgroundColor: "#34C759",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 20,
  },
  disabledBtn: {
    backgroundColor: "rgba(52, 199, 89, 0.5)",
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  spinner: {
    marginRight: 8,
  },
  btnText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  actionContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  resendBtn: {
    padding: 10,
  },
  resendText: {
    color: "#34C759",
    fontSize: 16,
    fontWeight: "500",
  },
  logoutBtn: {
    padding: 10,
  },
  logoutText: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 16,
  },
  helpContainer: {
    alignItems: "center",
  },
  helpText: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 14,
    textAlign: "center",
  },
});