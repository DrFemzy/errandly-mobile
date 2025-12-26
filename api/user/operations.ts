import apiClient from "../apiClient";

export const userOperations = {
  userLogin: async (payload: any) => {
    const response = await apiClient.post("/api/user/login", payload);
    return response.data;
  },
  userRegister: async (payload: any) => {
    const response = await apiClient.post("/api/user/register", payload);
    return response.data;
  },
  userVerify: async (payload: any) => {
    const response = await apiClient.post("/api/user/verify", payload);
    return response.data;
  },
  userResendVerification: async (payload: any) => {
    const response = await apiClient.post("/api/user/resend", payload);
    return response.data;
  },
  userOnboard: async (payload: any) => {
    const response = await apiClient.patch("/api/user/onboard", payload);
    return response.data;
  },
  forgotPassword: async (payload: any) => {
    const response = await apiClient.post("/api/user/forgot-password", payload);
    return response.data;
  },
  resetPassword: async (payload: any) => {
    const response = await apiClient.post("/api/user/reset-password", payload);
    return response.data;
  },
  userGoogleLogin: async (payload: any) => {
    const response = await apiClient.post("/api/user/google-login", payload);
    return response.data;
  },
};
