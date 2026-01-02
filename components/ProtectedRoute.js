// components/ProtectedRoute.js
import { router } from 'expo-router';
import { useEffect } from 'react';
import { Text, View } from "react-native";
import { useAuth } from '../context/AuthContext';


export default function ProtectedRoute({ children }) {
  const { isLoggedIn, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      router.replace('/login');
    }
  }, [isLoading, isLoggedIn]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#001A33' }}>
        <Text style={{ color: '#fff' }}>Loading...</Text>
      </View>
    );
  }

  return isLoggedIn ? children : null;
}