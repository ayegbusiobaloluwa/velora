import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { AuthContext } from "./AuthContextValue";

const authRequest = async (endpoint, options = {}) => {
  let response;
  try {
    response = await fetch(`/api/auth/${endpoint}`, {
      credentials: "same-origin",
      ...options,
    });
  } catch {
    throw new Error("Unable to reach the authentication server. Try again shortly.");
  }

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(result.error || "Authentication request failed.");
    error.status = response.status;
    throw error;
  }

  return result;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState("");
  const requestId = useRef(0);

  const refreshUser = useCallback(async () => {
    const currentRequestId = ++requestId.current;
    setLoading(true);
    setAuthError("");

    try {
      const result = await authRequest("me");
      if (currentRequestId === requestId.current) setUser(result.user);
    } catch (error) {
      if (currentRequestId === requestId.current) {
        setUser(null);
        setAuthError(error.message);
      }
    } finally {
      if (currentRequestId === requestId.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const signIn = async (credentials) => {
    requestId.current += 1;
    setLoading(false);
    setAuthError("");
    const result = await authRequest("login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    setUser(result.user);
    return result.user;
  };

  const signUp = async (details) => {
    requestId.current += 1;
    setLoading(false);
    setAuthError("");
    const result = await authRequest("signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(details),
    });
    setUser(result.user);
    return result.user;
  };

  const signOut = async (onSignedOut) => {
    requestId.current += 1;
    await authRequest("logout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    onSignedOut?.();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        authError,
        refreshUser,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
