import Post from "./Post";
import PostSkeleton from "../skeletons/PostSkeleton";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { FaGhost, FaRedo } from "react-icons/fa";

const Posts = ({ feedType, username, userId, tag }) => {
	const getPostEndpoint = () => {
		switch (feedType) {
			case "forYou":
				return "/api/posts/all";
			case "following":
				return "/api/posts/following";
			case "posts":
				return `/api/posts/user/${username}`;
			case "likes":
				return `/api/posts/likes/${userId}`;
			default:
				return tag ? `/api/posts/tag/${tag}` : "/api/posts/all";
		}
	};

	const POST_ENDPOINT = getPostEndpoint();

    const {
		data: posts,
		isLoading,
		refetch,
		isRefetching,
		error,
	} = useQuery({
		queryKey: ["posts", feedType, tag, username, userId],
		queryFn: async () => {
			try {
                const res = await fetch(POST_ENDPOINT, { credentials: "include" });
				const data = await res.json();

				if (!res.ok) {
					throw new Error(data.error || "Something went wrong");
				}

				return data;
			} catch (error) {
				throw new Error(error);
			}
		},
	});

	useEffect(() => {
		refetch();
	}, [feedType, refetch, username, tag]);

	const getEmptyStateMessage = () => {
		switch (feedType) {
			case "forYou":
				return "No posts to show right now. Be the first to share something!";
			case "following":
				return "No posts from people you follow. Try following more users!";
			case "posts":
				return "This user hasn't posted anything yet.";
			case "likes":
				return "No liked posts to show.";
			default:
				return tag ? `No posts found for #${tag}` : "No posts to show right now.";
		}
	};

	const getEmptyStateAction = () => {
		switch (feedType) {
			case "forYou":
				return "Create a Post";
			case "following":
				return "Explore Posts";
			case "posts":
				return "Explore Posts";
			case "likes":
				return "Explore Posts";
			default:
				return "Create a Post";
		}
	};

	if (error) {
		return (
			<div className='flex flex-col items-center justify-center py-16 px-4'>
				<div className='bg-red-500/10 border border-red-500/20 rounded-2xl p-8 max-w-md mx-auto text-center'>
					<div className='w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4'>
						<span className='text-red-400 text-2xl'>⚠️</span>
					</div>
					<h3 className='text-xl font-semibold text-white mb-2'>Oops! Something went wrong</h3>
					<p className='text-gray-400 mb-6'>{error.message}</p>
					<button 
						onClick={() => refetch()}
						className='btn bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white border-0 rounded-xl px-6 py-3 font-semibold transition-all duration-200 transform hover:scale-105 hover:shadow-lg flex items-center gap-2'
					>
						<FaRedo className="w-4 h-4" />
						Try Again
					</button>
				</div>
			</div>
		);
	}

	return (
		<>
			{(isLoading || isRefetching) && (
				<div className='space-y-6'>
					<div className='flex items-center justify-center py-4'>
						<div className='flex items-center gap-3 text-gray-400'>
							<div className='w-5 h-5 border-2 border-primary-500 border-t-transparent rounded-full animate-spin'></div>
							<span className='text-sm font-medium'>Loading posts...</span>
						</div>
					</div>
					<PostSkeleton />
					<PostSkeleton />
					<PostSkeleton />
				</div>
			)}
			
			{!isLoading && !isRefetching && posts?.length === 0 && (
				<div className='flex flex-col items-center justify-center py-16 px-4'>
					<div className='bg-gapshap-bg-card border border-gapshap-border rounded-2xl p-12 max-w-md mx-auto text-center'>
						<div className='w-20 h-20 bg-gapshap-bg-tertiary rounded-full flex items-center justify-center mx-auto mb-6'>
							<FaGhost className='text-4xl text-gray-400' />
						</div>
						<h3 className='text-xl font-semibold text-white mb-3'>No Posts Found</h3>
						<p className='text-gray-400 mb-6 leading-relaxed'>
							{getEmptyStateMessage()}
						</p>
						<button 
							className='btn bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white border-0 rounded-xl px-6 py-3 font-semibold transition-all duration-200 transform hover:scale-105 hover:shadow-lg'
						>
							{getEmptyStateAction()}
						</button>
					</div>
				</div>
			)}
			
			{!isLoading && !isRefetching && posts && posts.length > 0 && (
				<div className='space-y-6'>
					{posts.map((post) => (
						<Post key={post._id} post={post} />
					))}
					
					{/* Load More Section */}
					<div className='flex items-center justify-center pt-6'>
						<div className='bg-gapshap-bg-card border border-gapshap-border rounded-2xl p-6 text-center'>
							<p className='text-gray-400 mb-4'>You've reached the end of the feed</p>
							<button 
								onClick={() => refetch()}
								className='btn bg-transparent border-2 border-primary-500 text-primary-400 hover:bg-primary-500 hover:text-white rounded-xl px-6 py-3 font-semibold transition-all duration-200 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2 mx-auto block'
							>
								<FaRedo className="w-4 h-4" />
								Refresh Feed
							</button>
						</div>
					</div>
				</div>
			)}
		</>
	);
};

export default Posts;