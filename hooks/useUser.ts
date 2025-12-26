import { userOperations } from "@/api/user/operations";
import { useAuthStore } from "@/store/authStore";
import { useMutation } from "@tanstack/react-query";
import { router } from "expo-router";
import Toast from "react-native-toast-message";

export const useUserLogin = () => {
  const login = useAuthStore((state) => state.login);

  return useMutation({
    mutationFn: userOperations.userLogin,
    onSuccess: (data) => {
      // Expecting { token, data: { user } }
      login(data.token, data.data.user);
      Toast.show({
        type: "success",
        text1: "Welcome back!",
        text2: "You have successfully signed in.",
      });
      // Navigation handled by AuthStore listener or manually here?
      // Ideally manual is fine for login action
      router.replace("/dashboard");
    },
    onError: (error: any) => {
      Toast.show({
        type: "error",
        text1: "Login Failed",
        text2:
          error.response?.data?.message ||
          error.message ||
          "Something went wrong",
      });
    },
  });
};

export const useUserGoogleLogin = () => {
  const login = useAuthStore((state) => state.login);

  return useMutation({
    mutationFn: userOperations.userGoogleLogin,
    onSuccess: (data) => {
      login(data.token, data.data.user);
      Toast.show({
        type: "success",
        text1: "Welcome back!",
        text2: "You have successfully signed in with Google.",
      });
      router.replace("/dashboard");
    },
    onError: (error: any) => {
      Toast.show({
        type: "error",
        text1: "Google Login Failed",
        text2:
          error.response?.data?.message ||
          error.message ||
          "Something went wrong",
      });
    },
  });
};

export const useUserRegister = () => {
  return useMutation({
    mutationFn: userOperations.userRegister,
    onSuccess: (data, variables: any) => {
      Toast.show({
        type: "success",
        text1: "Registration Successful",
        text2: "Please verify your email.",
      });
      // Use push to allow back navigation if needed, or replace to prevent going back to signup
      router.push({
        pathname: "/auth/verify",
        params: { email: variables.email },
      });
    },
    onError: (error: any) => {
      Toast.show({
        type: "error",
        text1: "Registration Failed",
        text2: error.response?.data?.message || "Something went wrong",
      });
    },
  });
};

export const useUserVerify = () => {
  // If verification logs you in automatically, handle that.
  // Assuming it returns status: OK
  return useMutation({
    mutationFn: userOperations.userVerify,
    onSuccess: () => {
      Toast.show({
        type: "success",
        text1: "Email Verified",
        text2: "You can now sign in.",
      });
      router.replace("/auth/signin");
    },
    onError: (error: any) => {
      Toast.show({
        type: "error",
        text1: "Verification Failed",
        text2: error.response?.data?.message || "Invalid code",
      });
    },
  });
};

export const useUserResendVerification = () => {
  return useMutation({
    mutationFn: userOperations.userResendVerification,
    onSuccess: () => {
      Toast.show({
        type: "success",
        text1: "Code Sent",
        text2: "Please check your email.",
      });
    },
    onError: (error: any) => {
      Toast.show({
        type: "error",
        text1: "Failed to resend code",
        text2: error.response?.data?.message || "Please try again later.",
      });
    },
  });
};
