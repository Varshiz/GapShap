import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const useAuth = () => {
	const context = useContext(AuthContext);
	if (!context) {
		throw new Error("useAuth must be used within an AuthProvider");
	}
	return context;
};

export const AuthProvider = ({ children }) => {
	const [authUser, setAuthUser] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const checkAuthStatus = async () => {
			try {
                const res = await fetch("/api/auth/me", {
                    credentials: "include",
                });
                if (res.ok) {
                    const data = await res.json();
                    setAuthUser(data);
                } else {
                    setAuthUser(null);
                }
			} catch (error) {
				console.error("Auth check failed:", error);
                setAuthUser(null);
			} finally {
				setLoading(false);
			}
		};

		checkAuthStatus();
	}, []);

    const login = async (username, password) => {
		try {
            const res = await fetch("/api/auth/login", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
                credentials: "include",
				body: JSON.stringify({ username, password }),
			});

			const data = await res.json();
			if (!res.ok) {
				throw new Error(data.error || "Login failed");
			}
            // After successful login (cookie set), fetch current user
            const meRes = await fetch("/api/auth/me", { credentials: "include" });
            if (meRes.ok) {
                const me = await meRes.json();
                setAuthUser(me);
            }
			return { success: true };
		} catch (error) {
			return { success: false, error: error.message };
		}
	};

    const signup = async (userData) => {
		try {
            const res = await fetch("/api/auth/signup", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
                credentials: "include",
				body: JSON.stringify(userData),
			});

			const data = await res.json();
			if (!res.ok) {
				throw new Error(data.error || "Signup failed");
			}
            // After successful signup (cookie set), fetch current user
            const meRes = await fetch("/api/auth/me", { credentials: "include" });
            if (meRes.ok) {
                const me = await meRes.json();
                setAuthUser(me);
            }
			return { success: true };
		} catch (error) {
			return { success: false, error: error.message };
		}
	};

    const logout = async () => {
        try {
            await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
        } catch (error) {
            console.error("Logout request failed:", error);
        }
        setAuthUser(null);
    };

	const updateUser = (updatedUser) => {
		setAuthUser(updatedUser);
	};

	const value = {
		authUser,
		loading,
		login,
		signup,
		logout,
		updateUser,
	};

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
