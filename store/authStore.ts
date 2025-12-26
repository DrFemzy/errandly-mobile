import * as SecureStore from "expo-secure-store";
import { create } from "zustand";

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  isOnboarded: boolean;
  // Add other user fields as needed
}

interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, user: User) => Promise<void>;
  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  isAuthenticated: false,
  isLoading: true, // Start loading to check persistence

  login: async (token, user) => {
    await SecureStore.setItemAsync("appToken", token);
    // You might want to store user data in SecureStore or AsyncStorage too if needed for offline persistence
    // For now we just verify token is saved
    set({ token, user, isAuthenticated: true });
  },

  logout: async () => {
    await SecureStore.deleteItemAsync("appToken");
    set({ token: null, user: null, isAuthenticated: false });
  },

  hydrate: async () => {
    try {
      const token = await SecureStore.getItemAsync("appToken");
      if (token) {
        // Here we might verify the token or fetch the user profile if not stored
        // For simplicity, we assume if token exists we are tentatively authenticated
        // The API interceptor will handle invalid tokens (401)
        set({ token, isAuthenticated: true, isLoading: false });
      } else {
        set({ token: null, isAuthenticated: false, isLoading: false });
      }
    } catch (e) {
      console.error("Failed to hydrate auth store", e);
      set({ token: null, isAuthenticated: false, isLoading: false });
    }
  },
}));
