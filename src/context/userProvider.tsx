import { UserContext } from "./userContext";
import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import axios from "axios";

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  username?: string;
  phone?: string;
  dateOfBirth?: string;
}

interface UserProviderProps {
  children: ReactNode;
}

export function UserProvider({ children }: UserProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUserProfile = async () => {
      // Only fetch if we have a token or session
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const response = await axios.get(
          "http://localhost:3000/api/auth/profile/",
          {
            withCredentials: true,
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        await setUser(response.data);
        // console.log("User profile fetched:", response.data);
      } catch (err) {
        console.error("Failed to fetch user profile:", err);
        if (axios.isAxiosError(err)) {
          setError(
            err.response?.data?.message || "Failed to fetch user profile"
          );
          // Clear token if unauthorized
          if (err.response?.status === 401) {
            localStorage.removeItem("token");
          }
        } else {
          setError("Failed to fetch user profile");
        }
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []); // Remove 'user' from dependency array to prevent infinite loop

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.post(
        "http://localhost:3000/api/auth/login",
        { email, password },
        { withCredentials: true }
      );

      // console.log("Login response:", response.data);

      // Extract token from response (adjust based on your backend structure)
      const token = response.data.token || response.data.accessToken;

      // Save token to localStorage
      if (token) {
        localStorage.setItem("token", token);
        console.log("Token saved:", token);
      }

      // Fetch user profile after successful login
      const profileResponse = await axios.get(
        "http://localhost:3000/api/auth/profile/",
        {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // console.log("User profile fetched after login:", profileResponse.data);
      setUser(profileResponse.data);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        const errorMessage = err.response?.data?.message || "Login failed";
        setError(errorMessage);
        throw new Error(errorMessage);
      } else {
        setError("Login failed");
        throw new Error("Login failed");
      }
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
    // Optionally call backend logout endpoint
    axios
      .post(
        "http://localhost:3000/api/auth/logout",
        {},
        { withCredentials: true }
      )
      .catch((err) => console.error("Logout error:", err));
  };

  const isAuthenticated = !!user;

  return (
    <UserContext.Provider
      value={{ user, setUser, loading, error, login, logout, isAuthenticated }}
    >
      {children}
    </UserContext.Provider>
  );
}
