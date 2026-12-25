import { useMutation } from "@tanstack/react-query";
import { signup as signupApi } from "../../services/apiAuth";
import toast from "react-hot-toast";

export default function useSignup() {
  const { mutate: signup, isPending: isSigningUp } = useMutation({
    mutationFn: signupApi,
    onSuccess: () =>
      toast.success(
        "Account successfully created! Please verify the new account from the user's email address.",
        { duration: 8000 },
      ),
    onError: (err) => toast.error(`Sign up failed: ${err.message}`),
  });
  return { signup, isSigningUp };
}
