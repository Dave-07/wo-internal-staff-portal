import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { login as loginApi } from "../../services/apiAuth";
import { useNavigate } from "react-router-dom";
import { OWNER_ID } from "../../utils/constants";

export default function useLogin() {
  const message =
    "Limited mode: app records can't be modified, but your account info and password can. Request additional permissions for full access";
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate: login, isPending: isLoggingIn } = useMutation({
    mutationFn: loginApi,
    onSuccess: (data) => {
      queryClient.setQueryData(["user"], data.user);
      navigate("/dashboard", { replace: true });
      toast.success("Successfully logged in", { duration: 3000 });
      if (data.user?.id !== OWNER_ID) {
        toast(message, {
          icon: "ℹ️",
          duration: 10000,
        });
      }
    },
    onError: (err) => {
      toast.error(`Login failed: ${err.message}`);
    },
  });

  return { login, isLoggingIn };
}
