import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import CreatePost from "./CreatePost";
import Posts from "../../components/common/Posts";
import Sidebar from "../../components/common/Sidebar";

const HomePage = () => {
	const { authUser } = useAuth();
	const [feedType, setFeedType] = useState("forYou");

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
									<button
										onClick={() => setFeedType("forYou")}
										className={`px-4 py-2 rounded-lg transition-all duration-200 text-sm ${
											feedType === "forYou"
												? "bg-gradient-primary text-white"
												: "bg-gapshap-bg-tertiary text-gray-300 hover:bg-gapshap-bg-hover hover:text-white"
										}`}
									>
										Latest
									</button>
									<button
										onClick={() => setFeedType("following")}
										className={`px-4 py-2 rounded-lg transition-all duration-200 text-sm ${
											feedType === "following"
												? "bg-gradient-primary text-white"
												: "bg-gapshap-bg-tertiary text-gray-300 hover:bg-gapshap-bg-hover hover:text-white"
										}`}
									>
										Following
									</button>
								</div>
							</div>

							{/* Posts */}
							<Posts feedType={feedType} />
						</div>
					</div>

                    {/* Right Panel is rendered by the app layout */}
				</div>
			</main>
		</div>
	);
};

export default HomePage;