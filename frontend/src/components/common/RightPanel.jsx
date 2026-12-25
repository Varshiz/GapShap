import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import useFollow from "../../hooks/useFollow";

const RightPanel = () => {
	const { follow, isPending } = useFollow();
	const [pendingUserId, setPendingUserId] = useState(null);

    const { data: suggestedUsers } = useQuery({
		queryKey: ["suggestedUsers"],
		queryFn: async () => {
			try {
                const res = await fetch("/api/users/suggested", { credentials: "include" });
				const data = await res.json();
				if (!res.ok) throw new Error(data.error);
				return data;
			} catch (error) {
				console.log(error);
				return [];
			}
		},
	});

    const { data: allPosts } = useQuery({
		queryKey: ["trendingTopics"],
		queryFn: async () => {
			try {
                const res = await fetch("/api/posts/all", { credentials: "include" });
				const data = await res.json();
				if (!res.ok) throw new Error(data.error);
				return data;
			} catch (error) {
				console.log(error);
				return [];
			}
		},
	});

	const tagCounts = (allPosts || []).reduce((acc, post) => {
		(post.tags || []).forEach((tag) => {
			const normalized = tag.trim();
			if (normalized) {
				acc[normalized] = (acc[normalized] || 0) + 1;
			}
		});
		return acc;
	}, {});

	const trendingTopics = Object.entries(tagCounts)
		.sort((a, b) => b[1] - a[1])
		.slice(0, 5)
		.map(([name, postCount]) => ({ name, postCount }));

    return (
        <div className="w-80 min-h-screen bg-gapshap-bg-secondary border-l border-gapshap-border p-8 flex flex-col animate-slide-in-right backdrop-blur-sm">
			{/* Header */}
			<div className="mb-8 animate-fade-in">
				<h2 className="text-2xl font-bold text-white mb-2">Discover</h2>
				<p className="text-gray-400 text-sm">Find amazing developers and trending topics</p>
			</div>

			{/* Trending Topics */}
			<div className="mb-8 animate-fade-in">
				<div className="flex items-center justify-between mb-4">
					<h3 className="text-lg font-semibold text-white flex items-center gap-2">
						<span className="text-2xl">🔥</span>
						Trending Topics
					</h3>
					<button className="text-primary-400 hover:text-primary-300 text-sm font-medium transition-colors duration-200">
						See all
					</button>
				</div>
				
				<div className="space-y-3">
					{trendingTopics.map((topic) => (
						<div key={topic.name} className="group cursor-pointer">
							<div className="bg-gapshap-bg-card rounded-xl p-4 border border-gapshap-border hover:border-primary-500 transition-all duration-300 hover:shadow-card-hover">
								<div className="flex items-start justify-between mb-2">
									<span className="text-sm font-medium text-white group-hover:text-primary-400 transition-colors duration-200">
										#{topic.name}
									</span>
									<span className="text-xs text-gray-400 bg-gapshap-bg-hover px-2 py-1 rounded-full">
										{topic.postCount} {topic.postCount === 1 ? "post" : "posts"}
									</span>
								</div>
								<p className="text-xs text-gray-400 line-clamp-2">
									Join the conversation about #{topic.name} in the developer community.
								</p>
							</div>
						</div>
					))}
					
					{(!trendingTopics || trendingTopics.length === 0) && (
						<div className="text-center py-8">
							<div className="text-4xl mb-2">📊</div>
							<p className="text-gray-400 text-sm">No trending topics yet</p>
						</div>
					)}
				</div>
			</div>

			{/* Suggested Users */}
			<div className="mb-8 animate-fade-in">
				<div className="flex items-center justify-between mb-4">
					<h3 className="text-lg font-semibold text-white flex items-center gap-2">
						<span className="text-2xl">👥</span>
						Who to Follow
					</h3>
					<button className="text-primary-400 hover:text-primary-300 text-sm font-medium transition-colors duration-200">
						See all
					</button>
				</div>
				
				<div className="space-y-4">
					{suggestedUsers?.slice(0, 5).map((user) => (
						<div key={user._id} className="group">
							<div className="bg-gapshap-bg-card rounded-xl p-4 border border-gapshap-border hover:border-primary-500 transition-all duration-300 hover:shadow-card-hover">
								<div className="flex items-center space-x-3">
									<Link to={`/profile/${user.username}`} className="flex items-center space-x-3 flex-1 min-w-0">
										<div className="relative flex-shrink-0">
											<img
												src={user.profileImg || "/avatar-placeholder.png"}
												alt={user.fullName}
												className="w-12 h-12 rounded-full object-cover border-2 border-transparent group-hover:border-primary-500 transition-all duration-300"
											/>
											<div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-gapshap-bg-card animate-pulse"></div>
										</div>
										<div className="flex-1 min-w-0">
											<p className="text-sm font-semibold text-white truncate group-hover:text-primary-400 transition-colors duration-200">
												{user.fullName}
											</p>
											<p className="text-xs text-gray-400 truncate group-hover:text-gray-300 transition-colors duration-200">
												@{user.username}
											</p>
											{user.bio && (
												<p className="text-xs text-gray-500 mt-1 line-clamp-2">
													{user.bio}
												</p>
											)}
										</div>
									</Link>
									<button
										type="button"
										disabled={isPending && pendingUserId === user._id}
										onClick={(e) => {
											e.preventDefault();
											e.stopPropagation();
											setPendingUserId(user._id);
											follow(user._id, {
												onSettled: () => setPendingUserId(null),
											});
										}}
										className="px-4 py-2 bg-primary-600 text-white text-xs font-medium rounded-lg hover:bg-primary-700 transition-all duration-200 hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex-shrink-0"
									>
										{isPending && pendingUserId === user._id ? "..." : "Follow"}
									</button>
								</div>
							</div>
						</div>
					))}
					
					{(!suggestedUsers || suggestedUsers.length === 0) && (
						<div className="text-center py-8">
							<div className="text-4xl mb-2">👥</div>
							<p className="text-gray-400 text-sm">No suggestions yet</p>
						</div>
					)}
				</div>
			</div>

			{/* Quick Stats */}
			<div className="mb-8 animate-fade-in">
				<h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
					<span className="text-2xl">📈</span>
					Community Stats
				</h3>
				
				<div className="grid grid-cols-2 gap-3">
					<div className="bg-gradient-to-br from-primary-500/20 to-primary-600/20 rounded-xl p-4 border border-primary-500/30">
						<div className="text-2xl font-bold text-primary-400 mb-1">2.4K</div>
						<div className="text-xs text-gray-400">Active Users</div>
					</div>
					<div className="bg-gradient-to-br from-secondary-500/20 to-secondary-600/20 rounded-xl p-4 border border-secondary-500/30">
						<div className="text-2xl font-bold text-secondary-400 mb-1">15.7K</div>
						<div className="text-xs text-gray-400">Total Posts</div>
					</div>
					<div className="bg-gradient-to-br from-accent-500/20 to-accent-600/20 rounded-xl p-4 border border-accent-500/30">
						<div className="text-2xl font-bold text-accent-400 mb-1">89</div>
						<div className="text-xs text-gray-400">Topics</div>
					</div>
					<div className="bg-gradient-to-br from-info-500/20 to-info-600/20 rounded-xl p-4 border border-info-500/30">
						<div className="text-2xl font-bold text-info-400 mb-1">1.2K</div>
						<div className="text-xs text-gray-400">Comments</div>
					</div>
				</div>
			</div>

			{/* Newsletter Signup */}
			<div className="mb-8 animate-fade-in">
				<div className="bg-gradient-to-br from-primary-500/10 to-secondary-500/10 rounded-xl p-6 border border-primary-500/20">
					<div className="text-center">
						<div className="text-3xl mb-3">📧</div>
						<h4 className="text-lg font-semibold text-white mb-2">Stay Updated</h4>
						<p className="text-sm text-gray-400 mb-4">
							Get the latest developer insights and community updates
						</p>
						<div className="space-y-3">
							<input
								type="email"
								placeholder="Enter your email"
								className="w-full px-4 py-3 bg-gapshap-bg-tertiary border border-gapshap-border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200 text-sm"
							/>
							<button className="w-full bg-gradient-primary text-white py-3 px-4 rounded-lg font-medium hover:shadow-neon-hover transition-all duration-300 transform hover:scale-105 shadow-lg">
								Subscribe
							</button>
						</div>
					</div>
				</div>
			</div>

			{/* Footer Links */}
			<div className="mt-auto animate-fade-in">
				<div className="text-center space-y-4">
					<div className="flex items-center justify-center space-x-6 text-sm">
						<a href="#" className="text-gray-400 hover:text-primary-400 transition-colors duration-200">
							About
						</a>
						<a href="#" className="text-gray-400 hover:text-primary-400 transition-colors duration-200">
							Privacy
						</a>
						<a href="#" className="text-gray-400 hover:text-primary-400 transition-colors duration-200">
							Terms
						</a>
						<a href="#" className="text-gray-400 hover:text-primary-400 transition-colors duration-200">
							Help
						</a>
					</div>
					<div className="text-xs text-gray-600">
						© 2024 GapShap. All rights reserved.
					</div>
				</div>
			</div>
		</div>
	);
};

export default RightPanel;