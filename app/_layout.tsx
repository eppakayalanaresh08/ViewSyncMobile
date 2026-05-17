












// import { Stack, router } from 'expo-router';
// import { StatusBar } from 'expo-status-bar';
// import { useEffect } from 'react';
// import 'react-native-reanimated';
// import { AuthProvider, useAuth } from "../context/AuthContext";

// function RootLayoutNav() {
//   const { isLoggedIn, isLoading } = useAuth();

//   useEffect(() => {
//     if (!isLoading) {
//       if (isLoggedIn) {
//         // If user is logged in, redirect to home
//         router.replace('/home');
//       } else {
//         // If not logged in, redirect to login
//         router.replace('/login');
//       }
//     }
//   }, [isLoggedIn, isLoading]);

//   if (isLoading) {
//     return null; // Or a loading screen
//   }

//   return (
//     <Stack screenOptions={{ headerShown: false }}>
//       {/* Auth Screens */}
//       <Stack.Screen name="index" options={{ headerShown: false }} />
//       <Stack.Screen name="login" options={{ headerShown: false }} />
      
//       {/* Main App Screens */}
//       <Stack.Screen name="home" options={{ headerShown: false }} />
//       <Stack.Screen name="profile" options={{ headerShown: false }} />
      
//       {/* Media Screens */}
//       <Stack.Screen name="all-media" options={{ headerShown: false }} />
//       <Stack.Screen name="images" options={{ headerShown: false }} />
//       <Stack.Screen name="videos" options={{ headerShown: false }} />
//       <Stack.Screen name="pdf" options={{ headerShown: false }} />
      
//       {/* Feature Screens */}
//       <Stack.Screen name="birthday" options={{ headerShown: false }} />
//       <Stack.Screen name="scrollings" options={{ headerShown: false }} />
//       <Stack.Screen name="presentation" options={{ headerShown: false }} />
//       <Stack.Screen name="help" options={{ headerShown: false }} />
//       <Stack.Screen name="notices" options={{ headerShown: false }} />
      
//       {/* Pair/Connection Screens */}
//       <Stack.Screen name="pair" options={{ headerShown: false }} />
//       <Stack.Screen name="connect" options={{ headerShown: false }} />
      
//       {/* Settings Screens */}
//       <Stack.Screen name="settings" options={{ headerShown: false }} />
//       <Stack.Screen name="edit-profile" options={{ headerShown: false }} />
//       <Stack.Screen name="change-password" options={{ headerShown: false }} />
//             <Stack.Screen name="verification" options={{ headerShown: false }} />

//       {/* Utility Screens */}
//       <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
//       <Stack.Screen name="+not-found" options={{ headerShown: false }} />
//     </Stack>
//   );
// }

// export default function RootLayout() {
//   return (
//     <AuthProvider>
//       <RootLayoutNav />
//       <StatusBar style="auto" />
//     </AuthProvider>
//   );
// }













import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { AuthProvider, useAuth } from "../context/AuthContext";

function RootLayoutNav() {
  const { isLoggedIn, isLoading } = useAuth();

  // Don't navigate immediately, use conditional rendering
  if (isLoading) {
    return null; // Or a loading screen
  }

  // After loading, determine which screen to show
  if (!isLoggedIn) {
    return (
      <>
        <Stack screenOptions={{ headerShown: false }}>
          {/* Show only auth screens when not logged in */}
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="login" options={{ headerShown: false }} />
          <Stack.Screen name="register" options={{ headerShown: false }} />
          <Stack.Screen name="VerificationScreen" options={{ headerShown: false }} />
          {/* Add other auth screens here */}
        </Stack>
        <StatusBar style="auto" />
      </>
    );
  }

  // When logged in, show all app screens
  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        {/* Main App Screens */}
        <Stack.Screen name="home" options={{ headerShown: false }} />
        <Stack.Screen name="profile" options={{ headerShown: false }} />
        
        {/* Media Screens */}
        <Stack.Screen name="all-media" options={{ headerShown: false }} />
        <Stack.Screen name="images" options={{ headerShown: false }} />
        <Stack.Screen name="videos" options={{ headerShown: false }} />
        <Stack.Screen name="pdf" options={{ headerShown: false }} />
        
        {/* Feature Screens */}
        <Stack.Screen name="birthday" options={{ headerShown: false }} />
        <Stack.Screen name="scrollings" options={{ headerShown: false }} />
        <Stack.Screen name="presentation" options={{ headerShown: false }} />
        <Stack.Screen name="help" options={{ headerShown: false }} />
        <Stack.Screen name="notices" options={{ headerShown: false }} />
        
        {/* Pair/Connection Screens */}
        <Stack.Screen name="pair" options={{ headerShown: false }} />
        <Stack.Screen name="connect" options={{ headerShown: false }} />
        
        {/* Settings Screens */}
        <Stack.Screen name="settings" options={{ headerShown: false }} />
        <Stack.Screen name="edit-profile" options={{ headerShown: false }} />
        <Stack.Screen name="change-password" options={{ headerShown: false }} />
        <Stack.Screen name="VerificationScreen" options={{ headerShown: false }} />
                <Stack.Screen name="ForgotPasswordScreen" options={{ headerShown: false }} />

{/* ForgotPasswordScreen */}
        {/* Utility Screens */}
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        <Stack.Screen name="+not-found" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="auto" />
    </>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}
