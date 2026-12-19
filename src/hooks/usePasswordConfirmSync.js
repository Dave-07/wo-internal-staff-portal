import { useEffect } from "react";

export default function usePasswordConfirmSync({ watch, getValues, trigger }) {
  const passwordValue = watch("password");

  useEffect(() => {
    if (getValues("passwordConfirm")) {
      trigger("passwordConfirm");
    }
  }, [passwordValue, getValues, trigger]);
}
