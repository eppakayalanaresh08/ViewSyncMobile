


// services/api.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = "https://viewsync.cloud/api";

// Get stored token
export const getToken = async () => {
  try {
    return await AsyncStorage.getItem('userToken');

  } catch (error) {
    console.error('Error getting token:', error);
    return null;
  }
};







// Update authApi object
export const authApi = {
  // Register user
  register: async (data) => {
    try {
      const response = await fetch(`${BASE_URL}/register/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      return await response.json();
    } catch (error) {
      return { status: "error", message: "Network Error" };
    }
  },

  // Login user
  login: async (data) => {
    try {
      const response = await fetch(`${BASE_URL}/login/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      return await response.json();
    } catch (error) {
      return { status: "error", message: "Network Error" };
    }
  },

  // Check email verification status
  checkEmailVerification: async () => {
    try {
      const token = await getToken();
      if (!token) {
        return { status: "error", message: "No token found" };
      }

      const response = await fetch(`${BASE_URL}/email-verification/status/`, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      return await response.json();
    } catch (error) {
      return { status: "error", message: "Network Error" };
    }
  },

  // Request email verification
  requestEmailVerification: async (data) => {
    try {
      const token = await getToken();
      const response = await fetch(`${BASE_URL}/email-verification/request/`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      return await response.json();
    } catch (error) {
      return { status: "error", message: "Network Error" };
    }
  },

  // Confirm email verification
  confirmEmailVerification: async (data) => {
    try {
      const token = await getToken();
      const response = await fetch(`${BASE_URL}/email-verification/confirm/`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      return await response.json();
    } catch (error) {
      return { status: "error", message: "Network Error" };
    }
  },

  // Request password reset
  requestPasswordReset: async (data) => {
    try {
      const response = await fetch(`${BASE_URL}/password-reset/request/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      return await response.json();
    } catch (error) {
      return { status: "error", message: "Network Error" };
    }
  },

  // Confirm password reset
  confirmPasswordReset: async (data) => {
    try {
      const response = await fetch(`${BASE_URL}/password-reset/confirm/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      return await response.json();
    } catch (error) {
      return { status: "error", message: "Network Error" };
    }
  },
};
// Store token and user data
export const storeUserData = async (token, userData) => {
  try {
    await AsyncStorage.setItem('userToken', token);
    await AsyncStorage.setItem('userData', JSON.stringify(userData));
  } catch (error) {
    console.error('Error storing user data:', error);
  }
};

// Clear user data (logout)
export const clearUserData = async () => {
  try {
    await AsyncStorage.multiRemove(['userToken', 'userData']);
  } catch (error) {
    console.error('Error clearing user data:', error);
  }
};

// Get user data
export const getUserData = async () => {
  try {
    const userData = await AsyncStorage.getItem('userData');
    return userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error('Error getting user data:', error);
    return null;
  }
};

// Check if user is logged in
export const isLoggedIn = async () => {
  try {
    const token = await getToken();
    return !!token;
  } catch (error) {
    console.error('Error checking login status:', error);
    return false;
  }
};

export const registerUser = async (data) => {
  try {
    const response = await fetch(`${BASE_URL}/register/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    return result;
  } catch (error) {
    return { status: "error", message: "Network Error" };
  }
};

export const loginUser = async (data) => {
  try {
    const response = await fetch(`${BASE_URL}/login/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    return result;
  } catch (error) {
    return { status: "error", message: "Network Error" };
  }
};



export const imagesApi = {
  // Get images for a specific account - filter only media_type 5
  getImages: async (accountId: number) => {
    try {
      const token = await getToken(); // Get stored token
      console.log(token,'token')
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      const response = await fetch(`${BASE_URL}/media/?account=${accountId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`, // Add token to header
        },
      });

      // Handle authentication errors
      if (response.status === 401) {
        await clearUserData(); // Clear invalid token
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      console.log(result,'result')

      if (result.status === 'success' && result.data) {
        // Transform API response to match ImageItem interface and filter only media_type 5
        const transformedData = result.data
          .filter((item: any) => item.media_type === 5) // Filter only media_type 5
          .map((item: any) => ({
            id: item.id.toString(),
            name: item.name || `Image_${item.id}`,
            uri: item.file || item.uri,
            size: item.size || 0,
            date: item.created_at ? new Date(item.created_at).toLocaleDateString() : 'Unknown',
            account: item.account?.toString() || accountId.toString(),
            media_type: item.media_type || 5,
          }));
        
        console.log('Filtered images (media_type 5):', transformedData);
        return { success: true, data: transformedData };
      } else {
        return { success: false, message: result.message || 'Failed to fetch images' };
      }
    } catch (error) {
      console.error('Get images error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  // Upload image with token - set media_type to 5
  uploadImage: async (formData: FormData) => {
    try {
      const token = await getToken(); // Get stored token
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      const response = await fetch(`${BASE_URL}/media/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`, // Add token to header
        },
        body: formData,
      });

      // Handle authentication errors
      if (response.status === 401) {
        await clearUserData(); // Clear invalid token
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      
      if (result.status === 'success') {
        return { success: true, data: result.data };
      } else {
        return { success: false, message: result.message || 'Upload failed' };
      }
    } catch (error) {
      console.error('Upload image error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  // Delete image with token
  deleteImage: async (id: string) => {
    try {
      const token = await getToken(); // Get stored token
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      const response = await fetch(`${BASE_URL}/media/${id}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`, // Add token to header
        },
      });

      // Handle authentication errors
      if (response.status === 401) {
        await clearUserData(); // Clear invalid token
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      
      if (result.status === 'success') {
        return { success: true };
      } else {
        return { success: false, message: result.message || 'Delete failed' };
      }
    } catch (error) {
      console.error('Delete image error:', error);
      return { success: false, message: 'Network error' };
    }
  },
};


// export const birthdayApi = {
//   // Get birthdays for the current logged-in user
//   getBirthdays: async () => {
//     try {
//       const token = await getToken(); // Get stored token
//       const userData = await getUserData(); // Get user data to get username
      
//       if (!token) {
//         return { success: false, message: 'No authentication token found' };
//       }

//       if (!userData || !userData.username) {
//         return { success: false, message: 'User data not found' };
//       }

//       const username = userData.username;
      
//       const response = await fetch(`${BASE_URL}/birthdays/?username=${username}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`,
//         },
//       });

//       // Handle authentication errors
//       if (response.status === 401) {
//         await clearUserData();
//         return { success: false, message: 'Authentication failed', shouldLogout: true };
//       }

//       const result = await response.json();
//       console.log('Birthdays API Response for user:', username, result);
      
//       if (result.status === 'success' && result.data) {
//         // Filter birthdays by username to ensure we only get current user's birthdays
//         const userBirthdays = result.data.filter((item: any) => 
//           item.username_username === username || item.username_name === userData.name
//         );
        
//         return { success: true, data: userBirthdays };
//       } else {
//         return { success: false, message: result.message || 'Failed to fetch birthdays' };
//       }
//     } catch (error) {
//       console.error('Get birthdays error:', error);
//       return { success: false, message: 'Network error' };
//     }
//   },

//   // Add birthday for current user
//   addBirthday: async (name, dob, photoUri) => {
//     try {
//       const token = await getToken();
//       const userData = await getUserData();
      
//       if (!token) {
//         return { success: false, message: 'No authentication token found' };
//       }

//       if (!userData || !userData.username) {
//         return { success: false, message: 'User data not found' };
//       }

//       const username = userData.username;
//       const formData = new FormData();
      
//       // Add text fields
//       formData.append('name', name);
//       formData.append('dob', dob);
//       formData.append('username', username);
      
//       // Add photo if available
//       if (photoUri) {
//         const fileExtension = photoUri.split('.').pop() || 'jpg';
//         const fileName = `birthday_${Date.now()}.${fileExtension}`;
        
//         formData.append('photo', {
//           uri: photoUri,
//           type: `image/${fileExtension}`,
//           name: fileName,
//         });
//       }

//       const response = await fetch(`${BASE_URL}/birthdays/`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'multipart/form-data',
//           'Authorization': `Bearer ${token}`,
//         },
//         body: formData,
//       });

//       // Handle authentication errors
//       if (response.status === 401) {
//         await clearUserData();
//         return { success: false, message: 'Authentication failed', shouldLogout: true };
//       }

//       const result = await response.json();
//       console.log('Add birthday response:', result);
      
//       if (result.status === 'success') {
//         return { success: true, data: result.data };
//       } else {
//         return { success: false, message: result.message || 'Failed to add birthday' };
//       }
//     } catch (error) {
//       console.error('Add birthday error:', error);
//       return { success: false, message: 'Network error' };
//     }
//   },

//   // Delete birthday
//   deleteBirthday: async (id) => {
//     try {
//       const token = await getToken();
      
//       if (!token) {
//         return { success: false, message: 'No authentication token found' };
//       }

//       const response = await fetch(`${BASE_URL}/birthdays/${id}/`, {
//         method: 'DELETE',
//         headers: {
//           'Authorization': `Bearer ${token}`,
//         },
//       });

//       // Handle authentication errors
//       if (response.status === 401) {
//         await clearUserData();
//         return { success: false, message: 'Authentication failed', shouldLogout: true };
//       }

//       const result = await response.json();
      
//       if (result.status === 'success') {
//         return { success: true };
//       } else {
//         return { success: false, message: result.message || 'Delete failed' };
//       }
//     } catch (error) {
//       console.error('Delete birthday error:', error);
//       return { success: false, message: 'Network error' };
//     }
//   },

//   // Update birthday for current user
//   updateBirthday: async (id, name, dob, photoUri) => {
//     try {
//       const token = await getToken();
//       const userData = await getUserData();
      
//       if (!token) {
//         return { success: false, message: 'No authentication token found' };
//       }

//       if (!userData || !userData.username) {
//         return { success: false, message: 'User data not found' };
//       }

//       const username = userData.username;
//       const formData = new FormData();
      
//       // Add text fields
//       formData.append('name', name);
//       formData.append('dob', dob);
//       formData.append('username', username);
      
//       // Add photo if available
//       if (photoUri) {
//         const fileExtension = photoUri.split('.').pop() || 'jpg';
//         const fileName = `birthday_${Date.now()}.${fileExtension}`;
        
//         formData.append('photo', {
//           uri: photoUri,
//           type: `image/${fileExtension}`,
//           name: fileName,
//         });
//       }

//       const response = await fetch(`${BASE_URL}/birthdays/${id}/`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'multipart/form-data',
//           'Authorization': `Bearer ${token}`,
//         },
//         body: formData,
//       });

//       // Handle authentication errors
//       if (response.status === 401) {
//         await clearUserData();
//         return { success: false, message: 'Authentication failed', shouldLogout: true };
//       }

//       const result = await response.json();
//       console.log('Update birthday response:', result);
      
//       if (result.status === 'success') {
//         return { success: true, data: result.data };
//       } else {
//         return { success: false, message: result.message || 'Failed to update birthday' };
//       }
//     } catch (error) {
//       console.error('Update birthday error:', error);
//       return { success: false, message: 'Network error' };
//     }
//   },

//   // Get birthdays by specific username (if needed for admin purposes)
//   getBirthdaysByUsername: async (specificUsername) => {
//     try {
//       const token = await getToken();
      
//       if (!token) {
//         return { success: false, message: 'No authentication token found' };
//       }

//       const response = await fetch(`${BASE_URL}/birthdays/?username=${specificUsername}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${token}`,
//         },
//       });

//       // Handle authentication errors
//       if (response.status === 401) {
//         await clearUserData();
//         return { success: false, message: 'Authentication failed', shouldLogout: true };
//       }

//       const result = await response.json();
      
//       if (result.status === 'success' && result.data) {
//         return { success: true, data: result.data };
//       } else {
//         return { success: false, message: result.message || 'Failed to fetch birthdays' };
//       }
//     } catch (error) {
//       console.error('Get birthdays by username error:', error);
//       return { success: false, message: 'Network error' };
//     }
//   },
// };

export interface BirthdayItem {
  id: string;
  name: string;
  dob: string;
  photo: string;
  username: string;
}




export const birthdayApi = {
  // Get birthdays for the current logged-in user
  getBirthdays: async (username: string) => {
    try {
      const token = await getToken();
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      const response = await fetch(`${BASE_URL}/birthdays/?username=${username}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      // Handle authentication errors
      if (response.status === 401) {
        await clearUserData();
        return { 
          success: false, 
          message: 'Authentication failed', 
          shouldLogout: true 
        };
      }

      const result = await response.json();
      console.log('Birthdays API Response:', result);
      
      if (result.status === 'success' && result.data) {
        return { success: true, data: result.data };
      } else {
        return { 
          success: false, 
          message: result.message || 'Failed to fetch birthdays' 
        };
      }
    } catch (error) {
      console.error('Get birthdays error:', error);
      return { 
        success: false, 
        message: 'Network error' 
      };
    }
  },

  // Add birthday for current user
  addBirthday: async (name: string, dob: string, photoUri: string) => {
    try {
      const token = await getToken();
      const userData = await getUserData();
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      if (!userData || !userData.username) {
        return { success: false, message: 'User data not found' };
      }

      const username = userData.username;
      const formData = new FormData();
      
      // Add text fields
      formData.append('name', name);
      formData.append('dob', dob);
      formData.append('username', username);
      
      // Add photo if available
      if (photoUri) {
        // For React Native, create file object from URI
        const filename = photoUri.split('/').pop() || 'photo.jpg';
        const match = /\.(\w+)$/.exec(filename);
        const type = match ? `image/${match[1]}` : 'image/jpeg';
        
        formData.append('photo', {
          uri: photoUri,
          type,
          name: filename,
        } as any); // Cast to any for React Native FormData
      }

      console.log('Sending birthday data:', { name, dob, username });
      console.log('Photo URI:', photoUri);

      const response = await fetch(`${BASE_URL}/birthdays/`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          // Don't set Content-Type for FormData - React Native will set it
        },
        body: formData,
      });

      console.log('Response status:', response.status);

      // Handle authentication errors
      if (response.status === 401) {
        await clearUserData();
        return { 
          success: false, 
          message: 'Authentication failed', 
          shouldLogout: true 
        };
      }

      const result = await response.json();
      console.log('Add birthday API response:', result);
      
      if (result.status === 'success') {
        return { success: true, data: result.data };
      } else {
        return { 
          success: false, 
          message: result.message || 'Failed to add birthday' 
        };
      }
    } catch (error: any) {
      console.error('Add birthday error:', error);
      return { 
        success: false, 
        message: error.message || 'Network error' 
      };
    }
  },

  // Delete birthday
  deleteBirthday: async (id: string) => {
    try {
      const token = await getToken();
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      const response = await fetch(`${BASE_URL}/birthdays/${id}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      // Handle authentication errors
      if (response.status === 401) {
        await clearUserData();
        return { 
          success: false, 
          message: 'Authentication failed', 
          shouldLogout: true 
        };
      }

      const result = await response.json();
      
      if (result.status === 'success') {
        return { success: true };
      } else {
        return { 
          success: false, 
          message: result.message || 'Delete failed' 
        };
      }
    } catch (error: any) {
      console.error('Delete birthday error:', error);
      return { 
        success: false, 
        message: error.message || 'Network error' 
      };
    }
  },

  // Update birthday for current user
  updateBirthday: async (id: string, name: string, dob: string, photoUri?: string) => {
    try {
      const token = await getToken();
      const userData = await getUserData();
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      if (!userData || !userData.username) {
        return { success: false, message: 'User data not found' };
      }

      const username = userData.username;
      const formData = new FormData();
      
      // Add text fields
      formData.append('name', name);
      formData.append('dob', dob);
      formData.append('username', username);
      
      // Add photo if available
      if (photoUri) {
        const filename = photoUri.split('/').pop() || 'photo.jpg';
        const match = /\.(\w+)$/.exec(filename);
        const type = match ? `image/${match[1]}` : 'image/jpeg';
        
        formData.append('photo', {
          uri: photoUri,
          type,
          name: filename,
        } as any);
      }

      const response = await fetch(`${BASE_URL}/birthdays/${id}/`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      // Handle authentication errors
      if (response.status === 401) {
        await clearUserData();
        return { 
          success: false, 
          message: 'Authentication failed', 
          shouldLogout: true 
        };
      }

      const result = await response.json();
      console.log('Update birthday response:', result);
      
      if (result.status === 'success') {
        return { success: true, data: result.data };
      } else {
        return { 
          success: false, 
          message: result.message || 'Failed to update birthday' 
        };
      }
    } catch (error: any) {
      console.error('Update birthday error:', error);
      return { 
        success: false, 
        message: error.message || 'Network error' 
      };
    }
  },
};







export const pdfApi = {
  // Get PDFs for a specific account - filter only media_type 7
  getPDFs: async (accountId: number) => {
    try {
      const token = await getToken(); // Get stored token
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      const response = await fetch(`${BASE_URL}/media/?account=${accountId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`, // Add token to header
        },
      });

      // Handle authentication errors
      if (response.status === 401) {
        await clearUserData(); // Clear invalid token
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      console.log('PDF API Response:', result);

      if (result.status === 'success' && result.data) {
        // Transform API response to match PDFItem interface and filter only media_type 7
        const transformedData = result.data
          .filter((item: any) => item.media_type === 7) // Filter only media_type 7
          .map((item: any) => ({
            id: item.id.toString(),
            name: item.name || `PDF_${item.id}`,
            uri: item.file || item.uri,
            size: item.size || 0,
            date: item.created_at ? new Date(item.created_at).toLocaleDateString() : 'Unknown',
            account: item.account?.toString() || accountId.toString(),
            media_type: item.media_type || 7,
          }));
        
        console.log('Filtered PDFs (media_type 7):', transformedData);
        return { success: true, data: transformedData };
      } else {
        return { success: false, message: result.message || 'Failed to fetch PDFs' };
      }
    } catch (error) {
      console.error('Get PDFs error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  // Upload PDF with token - set media_type to 7
  uploadPDF: async (formData: FormData) => {
    try {
      const token = await getToken(); // Get stored token
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      const response = await fetch(`${BASE_URL}/media/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`, // Add token to header
        },
        body: formData,
      });

      // Handle authentication errors
      if (response.status === 401) {
        await clearUserData(); // Clear invalid token
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      
      if (result.status === 'success') {
        return { success: true, data: result.data };
      } else {
        return { success: false, message: result.message || 'Upload failed' };
      }
    } catch (error) {
      console.error('Upload PDF error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  // Delete PDF with token
  deletePDF: async (id: string) => {
    try {
      const token = await getToken(); // Get stored token
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      const response = await fetch(`${BASE_URL}/media/${id}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`, // Add token to header
        },
      });

      // Handle authentication errors
      if (response.status === 401) {
        await clearUserData(); // Clear invalid token
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      
      if (result.status === 'success') {
        return { success: true };
      } else {
        return { success: false, message: result.message || 'Delete failed' };
      }
    } catch (error) {
      console.error('Delete PDF error:', error);
      return { success: false, message: 'Network error' };
    }
  },
};



export const videosApi = {
  // Get videos for a specific account - filter only media_type 6
  getVideos: async (accountId: number) => {
    try {
      const token = await getToken(); // Get stored token
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      const response = await fetch(`${BASE_URL}/media/`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`, // Add token to header
        },
      });

      // Handle authentication errors
      if (response.status === 401) {
        await clearUserData(); // Clear invalid token
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      
      if (result.status === 'success' && result.data) {
        // Transform API response to match VideoItem interface and filter only media_type 6
        const transformedData = result.data
          .filter((item: any) => item.media_type === 6) // Filter only media_type 6
          .map((item: any) => ({
            id: item.id.toString(),
            name: item.name || `Video_${item.id}`,
            uri: item.file || item.uri,
            size: item.size || 0,
            date: item.created_at ? new Date(item.created_at).toLocaleDateString() : 'Unknown',
            account: item.account?.toString() || accountId.toString(),
            media_type: item.media_type || 6,
            duration: item.duration || 0,
            thumbnail: item.thumbnail || null,
          }));
        
        console.log('Filtered videos (media_type 6):', transformedData);
        return { success: true, data: transformedData };
      } else {
        return { success: false, message: result.message || 'Failed to fetch videos' };
      }
    } catch (error) {
      console.error('Get videos error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  // Upload video with token - set media_type to 6
  uploadVideo: async (formData: FormData) => {
    try {
      const token = await getToken(); // Get stored token
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      const response = await fetch(`${BASE_URL}/media/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`, // Add token to header
        },
        body: formData,
      });

      // Handle authentication errors
      if (response.status === 401) {
        await clearUserData(); // Clear invalid token
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      
      if (result.status === 'success') {
        return { success: true, data: result.data };
      } else {
        return { success: false, message: result.message || 'Upload failed' };
      }
    } catch (error) {
      console.error('Upload video error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  // Delete video with token
  deleteVideo: async (id: string) => {
    try {
      const token = await getToken(); // Get stored token
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      const response = await fetch(`${BASE_URL}/media/${id}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`, // Add token to header
        },
      });

      // Handle authentication errors
      if (response.status === 401) {
        await clearUserData(); // Clear invalid token
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      
      if (result.status === 'success') {
        return { success: true };
      } else {
        return { success: false, message: result.message || 'Delete failed' };
      }
    } catch (error) {
      console.error('Delete video error:', error);
      return { success: false, message: 'Network error' };
    }
  },
};






export const playlistApi = {
  // Get all playlists for current user (filtered by username)
  getPlaylists: async () => {
    try {
      const token = await getToken();
      const userData = await getUserData();
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      if (!userData) {
        return { success: false, message: 'No user data found' };
      }

      const response = await fetch(`${BASE_URL}/playlists/`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        await clearUserData();
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      console.log('Get playlists response:', result);
      
      if (result.status === 'success' && result.data) {
        // Filter playlists by current user's username
        const userPlaylists = result.data.filter(playlist => 
          playlist.account_username === userData.username
        );
        console.log(userPlaylists,'userPlaylists')
        // Sort items by order in each playlist
        const sortedPlaylists = userPlaylists.map(playlist => ({
          ...playlist,
          items: (playlist.items || []).sort((a, b) => a.order - b.order)
        }));
        
        return { success: true, data: sortedPlaylists };
      } else {
        return { success: false, message: result.message || 'Failed to fetch playlists' };
      }
    } catch (error) {
      console.error('Get playlists error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  // Create new playlist with current user's username
  createPlaylist: async (name, description) => {
    try {
      const token = await getToken();
      const userData = await getUserData();
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      if (!userData) {
        return { success: false, message: 'No user data found' };
      }

      const response = await fetch(`${BASE_URL}/playlists/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: name,
          description: description,
          is_active: true,
          username: userData.username // Add username to payload
        }),
      });

      if (response.status === 401) {
        await clearUserData();
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      console.log('Create playlist response:', result);
      
      if (result.status === 'success') {
        return { success: true, data: result.data };
      } else {
        return { success: false, message: result.message || 'Failed to create playlist' };
      }
    } catch (error) {
      console.error('Create playlist error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  // Get specific playlist details (only if belongs to current user)
  getPlaylistDetails: async (playlistId) => {
    try {
      const token = await getToken();
      const userData = await getUserData();
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      if (!userData) {
        return { success: false, message: 'No user data found' };
      }

      const response = await fetch(`${BASE_URL}/playlists/${playlistId}/`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        await clearUserData();
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      console.log('Get playlist details response:', result);
      
      if (result.status === 'success') {
        // Check if playlist belongs to current user
        if (result.data.account_username !== userData.username) {
          return { success: false, message: 'Access denied to this playlist' };
        }
        
        // Sort items by order
        const sortedPlaylist = {
          ...result.data,
          items: (result.data.items || []).sort((a, b) => a.order - b.order)
        };
        
        return { success: true, data: sortedPlaylist };
      } else {
        return { success: false, message: result.message || 'Failed to fetch playlist details' };
      }
    } catch (error) {
      console.error('Get playlist details error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  // Add item to playlist (only if playlist belongs to current user)
  addItemToPlaylist: async (playlistId, media_id, order = 0) => {
    try {
      const token = await getToken();
      const userData = await getUserData();
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      if (!userData) {
        return { success: false, message: 'No user data found' };
      }

      // First verify the playlist belongs to current user
      const playlistResponse = await fetch(`${BASE_URL}/playlists/${playlistId}/`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (playlistResponse.status === 401) {
        await clearUserData();
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const playlistResult = await playlistResponse.json();
      
      if (playlistResult.status !== 'success' || playlistResult.data.account_username !== userData.username) {
        return { success: false, message: 'Access denied to this playlist' };
      }

      // Now add the item
      const response = await fetch(`${BASE_URL}/playlists/${playlistId}/items/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          media_id: media_id,
          order: order
        }),
      });

      if (response.status === 401) {
        await clearUserData();
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      console.log('Add item to playlist response:', result);
      
      if (result.status === 'success') {
        return { 
          success: true, 
          data: result.data
        };
      } else {
        return { success: false, message: result.message || 'Failed to add item to playlist' };
      }
    } catch (error) {
      console.error('Add item to playlist error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  // Remove item from playlist (only if playlist belongs to current user)
  removeItemFromPlaylist: async (playlistId, itemId) => {
    try {
      const token = await getToken();
      const userData = await getUserData();
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      if (!userData) {
        return { success: false, message: 'No user data found' };
      }

      // First verify the playlist belongs to current user
      const playlistResponse = await fetch(`${BASE_URL}/playlists/${playlistId}/`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (playlistResponse.status === 401) {
        await clearUserData();
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const playlistResult = await playlistResponse.json();
      
      if (playlistResult.status !== 'success' || playlistResult.data.account_username !== userData.username) {
        return { success: false, message: 'Access denied to this playlist' };
      }

      const response = await fetch(`${BASE_URL}/playlists/${playlistId}/items/${itemId}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        await clearUserData();
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      console.log('Remove item from playlist response:', result);
      
      if (result.status === 'success') {
        return { success: true };
      } else {
        return { success: false, message: result.message || 'Failed to remove item from playlist' };
      }
    } catch (error) {
      console.error('Remove item from playlist error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  // Update playlist (only if belongs to current user)
  updatePlaylist: async (playlistId, name, description, is_active = true) => {
    try {
      const token = await getToken();
      const userData = await getUserData();
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      if (!userData) {
        return { success: false, message: 'No user data found' };
      }

      // First verify the playlist belongs to current user
      const playlistResponse = await fetch(`${BASE_URL}/playlists/${playlistId}/`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (playlistResponse.status === 401) {
        await clearUserData();
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const playlistResult = await playlistResponse.json();
      
      if (playlistResult.status !== 'success' || playlistResult.data.account_username !== userData.username) {
        return { success: false, message: 'Access denied to this playlist' };
      }

      const response = await fetch(`${BASE_URL}/playlists/${playlistId}/`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: name,
          description: description,
          is_active: is_active,
          account_username: userData.username // Include username in update
        }),
      });

      if (response.status === 401) {
        await clearUserData();
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      console.log('Update playlist response:', result);
      
      if (result.status === 'success') {
        return { success: true, data: result.data };
      } else {
        return { success: false, message: result.message || 'Failed to update playlist' };
      }
    } catch (error) {
      console.error('Update playlist error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  // Delete playlist (only if belongs to current user)
  deletePlaylist: async (playlistId) => {
    try {
      const token = await getToken();
      const userData = await getUserData();
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      if (!userData) {
        return { success: false, message: 'No user data found' };
      }

      // First verify the playlist belongs to current user
      const playlistResponse = await fetch(`${BASE_URL}/playlists/${playlistId}/`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (playlistResponse.status === 401) {
        await clearUserData();
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const playlistResult = await playlistResponse.json();
      
      if (playlistResult.status !== 'success' || playlistResult.data.account_username !== userData.username) {
        return { success: false, message: 'Access denied to this playlist' };
      }

      const response = await fetch(`${BASE_URL}/playlists/${playlistId}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        await clearUserData();
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      console.log('Delete playlist response:', result);
      
      if (result.status === 'success') {
        return { success: true };
      } else {
        return { success: false, message: result.message || 'Failed to delete playlist' };
      }
    } catch (error) {
      console.error('Delete playlist error:', error);
      return { success: false, message: 'Network error' };
    }
  }
};























// Update the interface to include account_username
export interface CreatePlaylistRequest {
  name: string;
  description: string;
  is_active: boolean;
  account_username: string;
}

export interface UpdatePlaylistRequest {
  name?: string;
  description?: string;
  is_active?: boolean;
  account_username?: string;
}




// Birthday interface
// export interface BirthdayItem {
//   id: string;
//   name: string;
//   dob: string;
//   username: string;
//   photo: string;
//   created_at?: string;
//   updated_at?: string;
// }


// PDF interface
export interface PDFItem {
  id: string;
  name: string;
  uri: string;
  size: number;
  date: string;
  account: string;
  media_type: number;
}

// export interface Playlist {
//   id: string;
//   account_name: string;
//   account_username: string;
//   name: string;
//   description: string;
//   is_active: boolean;
//   items: PlaylistItem[];
//   items_count: number;
//   created_at: string;
//   updated_at: string;
// }

// Image interface
export interface ImageItem {
  id: string;
  name: string;
  uri: string;
  size: number;
  date: string;
  account: string;
}

export interface VideoItem {
  id: string;
  name: string;
  uri: string;
  size: number;
  date: string;
  account: string;
  media_type: number;
  duration: number;
  thumbnail: string | null;
}






export const mediaApi = {
  // Get all user media (images, videos, PDFs)
  getUserMedia: async (accountId: number) => {
    try {
      const token = await getToken();
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      const response = await fetch(`${BASE_URL}/media/?account=${accountId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        await clearUserData();
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      console.log('Get user media response:', result);
      
      if (result.status === 'success' && result.data) {
        return { success: true, data: result.data };
      } else {
        return { success: false, message: result.message || 'Failed to fetch media' };
      }
    } catch (error) {
      console.error('Get user media error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  // Get images only (media_type 1 or 5)
  getUserImages: async (accountId: number) => {
    try {
      const token = await getToken();
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      const response = await fetch(`${BASE_URL}/media/?account=${accountId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        await clearUserData();
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      
      if (result.status === 'success' && result.data) {
        const images = result.data.filter((item: any) => 
          item.media_type === 1 || item.media_type === 5
        );
        return { success: true, data: images };
      } else {
        return { success: false, message: result.message || 'Failed to fetch images' };
      }
    } catch (error) {
      console.error('Get user images error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  // Get videos only (media_type 2 or 6)
  getUserVideos: async (accountId: number) => {
    try {
      const token = await getToken();
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      const response = await fetch(`${BASE_URL}/media/?account=${accountId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        await clearUserData();
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      
      if (result.status === 'success' && result.data) {
        const videos = result.data.filter((item: any) => 
          item.media_type === 2 || item.media_type === 6
        );
        return { success: true, data: videos };
      } else {
        return { success: false, message: result.message || 'Failed to fetch videos' };
      }
    } catch (error) {
      console.error('Get user videos error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  // Get PDFs only (media_type 7)
  getUserPDFs: async (accountId: number) => {
    try {
      const token = await getToken();
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      const response = await fetch(`${BASE_URL}/media/?account=${accountId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        await clearUserData();
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      
      if (result.status === 'success' && result.data) {
        const pdfs = result.data.filter((item: any) => item.media_type === 7);
        return { success: true, data: pdfs };
      } else {
        return { success: false, message: result.message || 'Failed to fetch PDFs' };
      }
    } catch (error) {
      console.error('Get user PDFs error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  // Upload media (images, videos, PDFs)
  uploadMedia: async (formData: FormData) => {
    try {
      const token = await getToken();
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      const response = await fetch(`${BASE_URL}/media/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      if (response.status === 401) {
        await clearUserData();
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      
      if (result.status === 'success') {
        return { success: true, data: result.data };
      } else {
        return { success: false, message: result.message || 'Upload failed' };
      }
    } catch (error) {
      console.error('Upload media error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  // Delete media
  deleteMedia: async (id: string) => {
    try {
      const token = await getToken();
      
      if (!token) {
        return { success: false, message: 'No authentication token found' };
      }

      const response = await fetch(`${BASE_URL}/media/${id}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        await clearUserData();
        return { success: false, message: 'Authentication failed', shouldLogout: true };
      }

      const result = await response.json();
      
      if (result.status === 'success') {
        return { success: true };
      } else {
        return { success: false, message: result.message || 'Delete failed' };
      }
    } catch (error) {
      console.error('Delete media error:', error);
      return { success: false, message: 'Network error' };
    }
  }
};

// Media interface
export interface MediaItem {
  id: string;
  file: string;
  full_url: string;
  account: number;
  account_name: string;
  media_type: number;
  media_type_name: string;
  original_name: string;
  size: number;
  uploaded_at: string;
}









