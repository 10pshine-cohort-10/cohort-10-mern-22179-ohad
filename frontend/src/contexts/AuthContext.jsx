import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        const getCurrentUser = async () => {
            try {
                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/users/me`,
                    {
                        credentials: "include",
                        signal: controller.signal,
                    }
                );

                if (response.status === 401) return;

                if (!response.ok) {
                    throw new Error(`Session check failed (${response.status})`);
                }

                const { data } = await response.json();

                if (!controller.signal.aborted) {
                    setUser(data);
                }
            } catch {
                if (!controller.signal.aborted) {
                    setError("Could not check your session.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        getCurrentUser();
        return () => controller.abort();
    }, []);

    const logout = async () => {
        try {
            await fetch(`${import.meta.env.VITE_API_URL}/users/logout`,
                {
                    method: "POST",
                    credentials: "include"
                })
        } catch {
            throw new Error("Could not log out. Try again.")
        } finally {
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider value={{ user, setUser, loading, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);