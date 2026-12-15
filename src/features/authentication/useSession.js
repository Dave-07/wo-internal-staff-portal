import { useEffect, useState } from "react";
import { getSession, onAuthChange } from "../../services/apiAuth";

export default function useSession() {
  const [session, setSession] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getSession().then((s) => {
      setSession(s);
      setIsLoading(false);
    });

    return onAuthChange(setSession); // unsubscribe
  }, []);

  return { session, isLoading, isAuthenticated: Boolean(session) };
}
