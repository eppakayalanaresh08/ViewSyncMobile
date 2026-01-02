



// // context/AuthContext.js
// import { createContext, useContext, useEffect, useState } from 'react';
// import { clearUserData, getToken, getUserData, storeUserData } from '../services/api';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [userToken, setUserToken] = useState(null);
//   const [userData, setUserData] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     // Check if user is logged in on app start
//     checkLoginStatus();
//   }, []);

//   const checkLoginStatus = async () => {
//     try {
//       const token = await getToken();
//       const user = await getUserData();
      
//       if (token && user) {
//         setUserToken(token);
//         setUserData(user);
//       }
//     } catch (error) {
//       console.error('Error checking login status:', error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const login = async (token, user) => {
//     try {
//       await storeUserData(token, user);
//       setUserToken(token);
//       setUserData(user);
//     } catch (error) {
//       console.error('Error during login:', error);
//       throw error;
//     }
//   };

//   const logout = async () => {
//     try {
//       // Clear AsyncStorage first
//       await clearUserData();
//       // Then update state
//       setUserToken(null);
//       setUserData(null);
//     } catch (error) {
//       console.error('Error during logout:', error);
//       throw error;
//     }
//   };

//   const updateUserData = async (updatedData) => {
//     try {
//       setUserData(updatedData);
//       // Also update in AsyncStorage
//       await AsyncStorage.setItem('userData', JSON.stringify(updatedData));
//     } catch (error) {
//       console.error('Error updating user data:', error);
//       throw error;
//     }
//   };

//   return (
//     <AuthContext.Provider value={{
//       userToken,
//       userData,
//       isLoading,
//       login,
//       logout,
//       updateUserData,
//       isLoggedIn: !!userToken,
//     }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };



// // context/AuthContext.js
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import React, { createContext, useContext, useEffect, useState } from 'react';

// const AuthContext = createContext({});

// export const useAuth = () => useContext(AuthContext);

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [requiresVerification, setRequiresVerification] = useState(false);

//   useEffect(() => {
//     loadStoredAuth();
//   }, []);

//   const loadStoredAuth = async () => {
//     try {
//       const storedToken = await AsyncStorage.getItem('userToken');
//       const storedUser = await AsyncStorage.getItem('userData');
      
//       if (storedToken && storedUser) {
//         const userData = JSON.parse(storedUser);
        
//         // Check if email is verified
//         if (userData.email_verified === false) {
//           setRequiresVerification(true);
//         }
//         setUser(userData);
//         setToken(storedToken);
//       }
//     } catch (error) {
//       console.error('Failed to load auth:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const login = async (authToken, userData) => {
//     try {
//       await AsyncStorage.setItem('userToken', authToken);
//       await AsyncStorage.setItem('userData', JSON.stringify(userData));
      
//       setToken(authToken);
//       setUser(userData);
      
//       // Check if email verification is required
//       if (userData.email_verified === false) {
//         setRequiresVerification(true);
//       } else {
//         setRequiresVerification(false);
//       }
      
//     } catch (error) {
//       console.error('Login error:', error);
//       throw error;
//     }
//   };

//   const logout = async () => {
//     try {
//       await AsyncStorage.multiRemove(['userToken', 'userData']);
//       setToken(null);
//       setUser(null);
//       setRequiresVerification(false);
//     } catch (error) {
//       console.error('Logout error:', error);
//     }
//   };

//   const updateUser = async (updatedUserData) => {
//     try {
//       await AsyncStorage.setItem('userData', JSON.stringify(updatedUserData));
//       setUser(updatedUserData);
      
//       // Update verification status
//       if (updatedUserData.email_verified === true) {
//         setRequiresVerification(false);
//       }
//     } catch (error) {
//       console.error('Update user error:', error);
//     }
//   };

//   const completeVerification = () => {
//     setRequiresVerification(false);
//   };

//   return (
//     <AuthContext.Provider value={{
//       user,
//       token,
//       loading,
//       requiresVerification,
//       login,
//       logout,
//       updateUser,
//       completeVerification,
//       isAuthenticated: !!token,
//     }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };



// context/AuthContext.js
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null); // Add this
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [requiresVerification, setRequiresVerification] = useState(false);

  useEffect(() => {
    loadStoredAuth();
  }, []);

  const loadStoredAuth = async () => {
    try {
      console.log('Loading stored auth...');
      const storedToken = await AsyncStorage.getItem('userToken');
      const storedUser = await AsyncStorage.getItem('userData');
      
      console.log('Stored token:', storedToken);
      console.log('Stored user:', storedUser);
      
      if (storedToken && storedUser) {
        const parsedUserData = JSON.parse(storedUser);
        console.log('Parsed user data:', parsedUserData);
        
        // Set both user and userData for compatibility
        setUser(parsedUserData);
        setUserData(parsedUserData); // Set userData too
        setToken(storedToken);
        
        // Check if email is verified
        if (parsedUserData.email_verified === false) {
          setRequiresVerification(true);
        }
      }
    } catch (error) {
      console.error('Failed to load auth:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (authToken, userData) => {
    try {
      console.log('Logging in with:', { authToken, userData });
      
      await AsyncStorage.setItem('userToken', authToken);
      await AsyncStorage.setItem('userData', JSON.stringify(userData));
      
      setToken(authToken);
      setUser(userData);
      setUserData(userData); // Set userData too
      
      // Check if email verification is required
      if (userData.email_verified === false) {
        setRequiresVerification(true);
      } else {
        setRequiresVerification(false);
      }
      
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      console.log('Logging out...');
      await AsyncStorage.multiRemove(['userToken', 'userData']);
      setToken(null);
      setUser(null);
      setUserData(null); // Clear userData too
      setRequiresVerification(false);
      console.log('Logout successful');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const updateUser = async (updatedUserData) => {
    try {
      await AsyncStorage.setItem('userData', JSON.stringify(updatedUserData));
      setUser(updatedUserData);
      setUserData(updatedUserData); // Update userData too
      
      // Update verification status
      if (updatedUserData.email_verified === true) {
        setRequiresVerification(false);
      }
    } catch (error) {
      console.error('Update user error:', error);
    }
  };

  const completeVerification = () => {
    setRequiresVerification(false);
  };

  return (
    <AuthContext.Provider value={{
      user,
      userData, // Add this line
      token,
      loading,
      requiresVerification,
      login,
      logout,
      updateUser,
      completeVerification,
      isAuthenticated: !!token,
    }}>
      {children}
    </AuthContext.Provider>
  );
};