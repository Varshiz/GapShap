import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../context/AuthContext";
import CreatePost from "./CreatePost";
import Posts from "../../components/common/Posts";
import Sidebar from "../../components/common/Sidebar";
import LoadingSpinner from "../../components/common/LoadingSpinner";

const HomePage = () => {
	const { authUser } = useAuth();

    const { data: posts, isLoading, error } = useQuery({
		queryKey: ["posts"],
		queryFn: async () => {
			try {
                const res = await fetch("/api/posts/all", { credentials: "include" });
				const data = await res.json();
				if (!res.ok) throw new Error(data.error);
				return data;
			} catch (error) {
				throw new Error(error.message);
			}
		},
	});

	if (error) {
		return (
			<div className="min-h-screen bg-gapshap-bg flex items-center justify-center">
				<div className="text-center">
					<div className="text-6xl mb-4">😞</div>
					<h2 className="text-2xl font-bold text-white mb-2">Something went wrong</h2>
					<p className="text-gray-400 mb-4">{error.message}</p>
					<button 
						onClick={() => window.location.reload()} 
						className="px-6 py-3 bg-gradient-primary text-white rounded-lg font-medium hover:shadow-neon-hover transition-all duration-300"
					>
						Try Again
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gapshap-bg flex">
			{/* Sidebar */}
			<Sidebar />

			{/* Main Content */}
			<main className="flex-1 flex flex-col min-h-screen">
				{/* Header */}
				<header className="bg-gapshap-bg-card border-b border-gapshap-border px-8 py-6 backdrop-blur-sm">
					<div className="max-w-4xl mx-auto">
						<div className="flex items-center justify-between">
							<div>
								<h1 className="text-3xl font-bold text-white mb-2">Welcome back, {authUser?.fullName?.split(' ')[0] || 'Developer'}! 👋</h1>
								<p className="text-gray-400">What's happening in the developer world today?</p>
							</div>
							<div className="flex items-center gap-3">
								{/* <div className="text-right">
									<p className="text-sm text-gray-400">Posts today</p>
									<p className="text-2xl font-bold text-primary-400">{posts?.length || 0}</p>
								</div> */}
								<div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center shadow-lg">
									<span className="text-white font-bold text-lg">🚀</span>
								</div>
							</div>
						</div>
					</div>
				</header>

				{/* Content Area */}
                <div className="flex-1 flex">
					{/* Posts Section */}
					<div className="flex-1 max-w-4xl mx-auto px-8 py-8">
						{/* Create Post */}
						<div className="mb-8 animate-fade-in">
							<CreatePost />
						</div>

						{/* Posts Feed */}
						<div className="space-y-6">
							{/* Feed Header */}
							<div className="flex items-center justify-between mb-6">
								<div className="flex items-center gap-4">
									<h2 className="text-xl font-semibold text-white">Latest Posts</h2>
									<div className="flex items-center gap-2">
										<div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
										<span className="text-sm text-gray-400">Live updates</span>
									</div>
								</div>
								<div className="flex items-center gap-2">
									<button className="px-4 py-2 bg-gapshap-bg-tertiary text-gray-300 rounded-lg hover:bg-gapshap-bg-hover hover:text-white transition-all duration-200 text-sm">
										Latest
									</button>
									<button className="px-4 py-2 bg-gapshap-bg-tertiary text-gray-300 rounded-lg hover:bg-gapshap-bg-hover hover:text-white transition-all duration-200 text-sm">
										Trending
									</button>
									<button className="px-4 py-2 bg-gapshap-bg-tertiary text-gray-300 rounded-lg hover:bg-gapshap-bg-hover hover:text-white transition-all duration-200 text-sm">
										Following
									</button>
								</div>
							</div>

							{/* Posts */}
							{isLoading ? (
								<div className="space-y-6">
									{/* Loading Skeletons */}
									{Array.from({ length: 3 }).map((_, idx) => (
										<div key={idx} className="bg-gapshap-bg-card rounded-2xl border border-gapshap-border p-6 animate-pulse">
											<div className="flex items-start gap-4 mb-4">
												<div className="w-12 h-12 bg-gapshap-bg-tertiary rounded-full"></div>
												<div className="flex-1 space-y-2">
													<div className="h-4 bg-gapshap-bg-tertiary rounded w-1/3"></div>
													<div className="h-3 bg-gapshap-bg-tertiary rounded w-1/4"></div>
												</div>
											</div>
											<div className="space-y-3">
												<div className="h-4 bg-gapshap-bg-tertiary rounded w-full"></div>
												<div className="h-4 bg-gapshap-bg-tertiary rounded w-3/4"></div>
												<div className="h-4 bg-gapshap-bg-tertiary rounded w-1/2"></div>
											</div>
										</div>
									))}
								</div>
							) : posts && posts.length > 0 ? (
								<Posts posts={posts} />
							) : (
								<div className="text-center py-16 animate-fade-in">
									<div className="text-6xl mb-4">📝</div>
									<h3 className="text-xl font-semibold text-white mb-2">No posts yet</h3>
									<p className="text-gray-400 mb-6">Be the first to share something amazing with the community!</p>
									<button className="px-6 py-3 bg-gradient-primary text-white rounded-lg font-medium hover:shadow-neon-hover transition-all duration-300 transform hover:scale-105">
										Create Your First Post
									</button>
								</div>
							)}
						</div>

						{/* Load More */}
						{posts && posts.length > 0 && (
							<div className="mt-8 text-center">
								<button className="px-8 py-3 bg-gapshap-bg-tertiary text-gray-300 rounded-xl hover:bg-gapshap-bg-hover hover:text-white transition-all duration-300 border border-gapshap-border hover:border-primary-500">
									Load More Posts
								</button>
							</div>
						)}
					</div>

                    {/* Right Panel is rendered by the app layout */}
				</div>
			</main>
		</div>
	);
};

export default HomePage;