import { netrunnerOperations } from "@/api/netrunner/operations";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Toast from "react-native-toast-message";

export const useFetchNetRunnerProfile = () => {
  return useQuery({
    queryKey: ["Fetch NetRunner Profile"],
    queryFn: netrunnerOperations.fetchNetRunnerProfile,
    retry: false, // Don't retry if 404 (not a netrunner)
  });
};

export const useApplyAsNetRunner = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: netrunnerOperations.applyAsNetRunner,
    onSuccess: () => {
      Toast.show({
        type: "success",
        text1: "Application Submitted",
        text2: "We will review your application shortly.",
      });
      // Invalidate profile to refetch status
      queryClient.invalidateQueries({ queryKey: ["Fetch NetRunner Profile"] });
    },
    onError: (error: any) => {
      Toast.show({
        type: "error",
        text1: "Application Failed",
        text2: error.response?.data?.message || "Something went wrong",
      });
    },
  });
};
