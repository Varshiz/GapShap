import { Navigate, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import LoginPage from "./pages/auth/login/LoginPage";
import SignUpPage from "./pages/auth/signup/SignUpPage";
import HomePage from "./pages/home/HomePage";
import ProfilePage from "./pages/profile/ProfilePage";
import NotificationPage from "./pages/notification/NotificationPage";
import RightPanel from "./components/common/RightPanel";
import { useAuth } from "./context/AuthContext";
import { useState } from "react";
import { useEffect } from "react";

function AppContent() {
    const { authUser, logout } = useAuth();
	const [showFollowedTagsFeed, setShowFollowedTagsFeed] = useState(false);

    useEffect(() => {
        const onLogout = async () => {
            await logout();
        };
        window.addEventListener("app:logout", onLogout);
        return () => window.removeEventListener("app:logout", onLogout);
    }, [logout]);

	return (
		<div className="min-h-screen bg-gapshap-bg text-white">
			<Routes>
                {/* Public routes redirect to home if already logged in */}
                <Route
                    path="/login"
                    element={authUser ? <Navigate to="/" replace /> : <LoginPage />}
                />
                <Route
                    path="/signup"
                    element={authUser ? <Navigate to="/" replace /> : <SignUpPage />}
                />
				<Route
					path="/"
                    element={authUser ? (
                        <div className="flex">
                            <HomePage onShowFollowedTagsFeed={setShowFollowedTagsFeed} />
                            {authUser && (
                                <RightPanel onShowFollowedTagsFeed={setShowFollowedTagsFeed} />
                            )}
                        </div>
                    ) : (
                        <Navigate to="/login" replace />
                    )}
				/>
				<Route
					path="/profile/:username"
                    element={authUser ? (
                        <div className="flex">
                            <ProfilePage />
                            {authUser && (
                                <RightPanel onShowFollowedTagsFeed={setShowFollowedTagsFeed} />
                            )}
                        </div>
                    ) : (
                        <Navigate to="/login" replace />
                    )}
				/>
				<Route
					path="/notifications"
                    element={authUser ? (
                        <div className="flex">
                            <NotificationPage />
                            {authUser && (
                                <RightPanel onShowFollowedTagsFeed={setShowFollowedTagsFeed} />
                            )}
                        </div>
                    ) : (
                        <Navigate to="/login" replace />
                    )}
				/>
                {/* Fallback */}
                <Route path="*" element={<Navigate to={authUser ? "/" : "/login"} replace />} />
			</Routes>
		</div>
	);
}

function App() {
	return (
		<AuthProvider>
			<AppContent />
		</AuthProvider>
	);
}

export default App;