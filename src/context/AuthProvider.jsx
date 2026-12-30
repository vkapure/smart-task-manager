import { useCallback, useEffect, useMemo, useState } from "react";
import {
  clearToken,
  getToken,
  onUnauthorized,
  setToken,
} from "@/services/apiClient";
import * as authService from "@/services/authService";
import { AuthContext } from "./AuthContext";

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // "loading" while a saved session is restored, "error" if that failed,
  // "logged-out" after the user chose to log out, otherwise "ready"
  const [status, setStatus] = useState(() => (getToken() ? "loading" : "ready"));

  const endSession = useCallback((nextStatus) => {
    clearToken();
    setUser(null);
    setStatus(nextStatus);
  }, []);

  const logout = useCallback(() => endSession("logged-out"), [endSession]);

  useEffect(() => {
    onUnauthorized(() => endSession("ready"));
  }, [endSession]);

  // Loads the account that the saved token belongs to.
  useEffect(() => {
    if (status !== "loading") {
      return;
    }

    let ignore = false; // set if the user logs out before the answer arrives
    authService.getCurrentUser().then(
      (currentUser) => {
        if (!ignore) {
          setUser(currentUser);
          setStatus("ready");
        }
      },
      (error) => {
        // onUnauthorized has already ended an expired session (401).
        if (!ignore && error.status !== 401) {
          setStatus("error");
        }
      },
    );
    return () => {
      ignore = true;
    };
  }, [status]);

  const retry = useCallback(() => setStatus("loading"), []);

  const login = useCallback(async (credentials) => {
    const { access_token } = await authService.login(credentials);
    setToken(access_token);
    try {
      setUser(await authService.getCurrentUser());
      setStatus("ready");
    } catch (error) {
      clearToken();
      throw error;
    }
  }, []);

  const signup = useCallback(
    async (values) => {
      await authService.signup(values);
      await login(values);
    },
    [login],
  );

  const updateProfile = useCallback(async (values) => {
    setUser(await authService.updateProfile(values));
  }, []);

  const value = useMemo(
    () => ({ user, status, login, signup, logout, retry, updateProfile }),
    [user, status, login, signup, logout, retry, updateProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
