import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const Sidebar = () => {
	const { authUser } = useAuth();
	const location = useLocation();
	const [isHovered, setIsHovered] = useState(null);

    const { data: notifications } = useQuery({
		queryKey: ["notifications"],
		queryFn: async () => {
			try {
                const res = await fetch("/api/notifications", { credentials: "include" });
				const data = await res.json();
				if (!res.ok) throw new Error(data.error);
				return data;
			} catch (error) {
				console.log(error);
				return [];
			}
		},
	});

	const unreadCount = notifications?.filter((n) => !n.read).length || 0;

	const navItems = [
		{
			path: "/",
			icon: (
				<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
				</svg>
			),
			label: "Home",
		},
		{
			path: "/notifications",
			icon: (
				<div className="relative">
					<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4.83 12.004a.75.75 0 01.75-.75h.75a.75.75 0 01.75.75v.75a.75.75 0 01-.75.75h-.75a.75.75 0 01-.75-.75v-.75zM4.83 15.004a.75.75 0 01.75-.75h.75a.75.75 0 01.75.75v.75a.75.75 0 01-.75.75h-.75a.75.75 0 01-.75-.75v-.75zM4.83 18.004a.75.75 0 01.75-.75h.75a.75.75 0 01.75.75v.75a.75.75 0 01-.75.75h-.75a.75.75 0 01-.75-.75v-.75zM4.83 21.004a.75.75 0 01.75-.75h.75a.75.75 0 01.75.75v.75a.75.75 0 01-.75.75h-.75a.75.75 0 01-.75-.75v-.75zM4.83 24.004a.75.75 0 01.75-.75h.75a.75.75 0 01.75.75v.75a.75.75 0 01-.75.75h-.75a.75.75 0 01-.75-.75v-.75z" />
					</svg>
					{unreadCount > 0 && (
						<span className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center animate-pulse-slow shadow-lg">
							{unreadCount}
						</span>
					)}
				</div>
			),
			label: "Notifications",
		},
		{
			path: `/profile/${authUser?.username}`,
			icon: (
				<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
				</svg>
			),
			label: "Profile",
		},
	];

	return (
		<div className="w-72 min-h-screen bg-gapshap-bg-secondary border-r border-gapshap-border p-8 flex flex-col animate-slide-in-left backdrop-blur-sm">
			{/* Logo Section */}
			<div className="mb-10 animate-fade-in">
				<Link to="/" className="flex items-center space-x-4 group">
					<div className="relative">
						<div className="w-12 h-12 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-neon group-hover:shadow-neon-hover transition-all duration-500 transform group-hover:scale-110">
							<span className="text-white font-bold text-2xl">G</span>
						</div>
						<div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-gapshap-bg-secondary animate-pulse"></div>
					</div>
					<div className="flex flex-col">
						<h1 className="text-3xl font-bold bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent group-hover:from-primary-300 group-hover:to-secondary-300 transition-all duration-300">
							GapShap
						</h1>
						<p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">Developer Community</p>
					</div>
				</Link>
			</div>

			{/* Navigation */}
			<nav className="flex-1 space-y-3">
				{navItems.map((item) => {
					const isActive = location.pathname === item.path;
					const isItemHovered = isHovered === item.path;

					return (
						<Link
							key={item.path}
							to={item.path}
							onMouseEnter={() => setIsHovered(item.path)}
							onMouseLeave={() => setIsHovered(null)}
							className={`group relative flex items-center space-x-4 px-6 py-4 rounded-2xl transition-all duration-300 ${
								isActive
									? "bg-gradient-primary text-white shadow-lg shadow-primary-600/25 transform scale-105"
									: "text-gray-300 hover:bg-gapshap-bg-hover hover:text-white hover:transform hover:scale-105"
							} ${isItemHovered ? "scale-105" : "scale-100"}`}
						>
							{/* Active indicator */}
							{isActive && (
								<div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-10 bg-white rounded-r-full shadow-lg"></div>
							)}
							
							{/* Icon */}
							<div className={`transition-all duration-300 ${
								isActive 
									? "text-white" 
									: "text-gray-400 group-hover:text-white"
							}`}>
								{item.icon}
							</div>
							
							{/* Label */}
							<span className="font-semibold text-base">{item.label}</span>
							
							{/* Hover effect */}
							{isItemHovered && !isActive && (
								<div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-secondary-500/10 rounded-2xl"></div>
							)}
							
							{/* Ripple effect */}
							{isItemHovered && (
								<div className="absolute inset-0 bg-white/5 rounded-2xl animate-pulse"></div>
							)}
						</Link>
					);
				})}
			</nav>

			{/* User Profile Section */}
			<div className="mt-8 animate-fade-in">
				<div className="bg-gapshap-bg-card rounded-2xl p-5 border border-gapshap-border hover:border-primary-500 transition-all duration-300 group hover:shadow-card-hover">
					<div className="flex items-center space-x-4">
						<div className="relative">
							<img
								src={authUser?.profilePic || "/avatar-placeholder.png"}
								alt="Profile"
								className="w-12 h-12 rounded-full object-cover border-2 border-transparent group-hover:border-primary-500 transition-all duration-300 shadow-lg"
							/>
							<div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gapshap-bg-card animate-pulse"></div>
						</div>
                        <div className="flex-1 min-w-0">
                            <Link to={`/profile/${authUser?.username}`} className="block">
                                <p className="text-sm font-semibold text-white truncate group-hover:text-primary-400 transition-colors duration-300">
                                    {authUser?.fullName || "User"}
                                </p>
                                <p className="text-xs text-gray-400 truncate group-hover:text-gray-300 transition-colors duration-300">
                                    @{authUser?.username || "username"}
                                </p>
                            </Link>
                        </div>
                        <details className="dropdown dropdown-end">
                            <summary className="btn btn-ghost btn-xs p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gapshap-bg-hover">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </summary>
                            <ul className="dropdown-content z-[1] menu p-2 shadow-lg bg-gapshap-bg-card border border-gapshap-border rounded-xl w-48 mt-2">
                                <li>
                                    <Link to={`/profile/${authUser?.username}`}>Profile</Link>
                                </li>
                                <li>
                                    <Link to="/notifications">Notifications</Link>
                                </li>
                                <li>
                                    <button onClick={() => window.dispatchEvent(new CustomEvent("app:logout"))}>Logout</button>
                                </li>
                            </ul>
                        </details>
					</div>
				</div>
			</div>

			{/* Quick Actions */}
			{/* <div className="mt-6 animate-fade-in">
				<button className="w-full bg-gradient-primary text-white py-4 px-6 rounded-2xl font-semibold hover:shadow-neon-hover transition-all duration-300 transform hover:scale-105 shadow-lg group">
					<div className="flex items-center justify-center gap-3">
						<span className="text-lg group-hover:scale-110 transition-transform duration-300">✨</span>
						<span>New Post</span>
					</div>
				</button>
			</div> */}

			{/* Footer */}
			<div className="mt-8 pt-6 border-t border-gapshap-border animate-fade-in">
				<div className="text-center">
					<p className="text-xs text-gray-500 mb-2">Made with ❤️ for developers</p>
					<div className="flex items-center justify-center space-x-2 text-xs text-gray-600">
						<span>v1.0.0</span>
						<span>•</span>
						<span>2024</span>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Sidebar;