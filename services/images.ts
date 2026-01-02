// app/api/images.ts
const API_BASE_URL = 'https://viewsync.cloud/api/media/';

export interface ImageItem {
  id: string;
  uri: string;
  name: string;
  size: number;
  date: string;
  account?: number;
  media_type?: number;
}

export interface ApiResponse {
  success: boolean;
  message?: string;
  data?: any;
}

export const imagesApi = {
  // Upload image
  async uploadImage(imageData: FormData): Promise<ApiResponse> {
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        body: imageData,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const data = await response.json();
      
      if (response.ok) {
        return { success: true, data };
      } else {
        return { success: false, message: data.message || 'Upload failed' };
      }
    } catch (error) {
      console.error('Upload error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  // Get images for account
  async getImages(accountId: number): Promise<{success: boolean; data?: ImageItem[]; message?: string}> {
    try {
      const response = await fetch(`${API_BASE_URL}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch images');
      }

      const output = await response.json();
    //   console.log(data,'data from api images')
      
      // Transform API response to ImageItem format
      const images: ImageItem[] = output.data.map((item: any) => ({
        id: item.id.toString(),
        uri: `${API_BASE_URL}/${item.file}`, // Adjust based on your API response
        name: item.file_name || `Image_${item.id}`,
        size: item.file_size || 0,
        date: new Date(item.created_at).toLocaleDateString() || new Date().toLocaleDateString(),
        account: item.account,
        media_type: item.media_type,
      }));

      return { success: true, data: images };
    } catch (error) {
      console.error('Fetch images error:', error);
      return { success: false, message: 'Failed to load images' };
    }
  },

  // Delete image
  async deleteImage(imageId: string): Promise<ApiResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/${imageId}`, {
        method: 'DELETE',
      });

      const data = await response.json();
      
      if (response.ok) {
        return { success: true, data };
      } else {
        return { success: false, message: data.message || 'Delete failed' };
      }
    } catch (error) {
      console.error('Delete error:', error);
      return { success: false, message: 'Network error' };
    }
  },
};