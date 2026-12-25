import { FaRegComment } from "react-icons/fa";
import { BiRepost } from "react-icons/bi";
import { FaRegHeart } from "react-icons/fa";
import { FaRegBookmark } from "react-icons/fa6";
import { FaTrash } from "react-icons/fa";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

import LoadingSpinner from "./LoadingSpinner";
import { formatPostDate } from "../../utils/date";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const Post = ({ post }) => {
	const [comment, setComment] = useState("");
	const { authUser } = useAuth();
	const queryClient = useQueryClient();
	const postOwner = post.user;
	const isLiked = authUser ? post.likes.includes(authUser._id) : false;

	const isMyPost = authUser ? authUser._id === post.user._id : false;

	const formattedDate = formatPostDate(post.createdAt);

	const [hasVoted, setHasVoted] = useState(false);
	const [pollResults, setPollResults] = useState(post.poll?.options || []);
	const [isVoting, setIsVoting] = useState(false);

	useEffect(() => {
		if (post.type === "poll" && post.poll && authUser) {
			const voted = post.poll.options.some(opt => opt.votes.some(v => v === authUser._id));
			setHasVoted(voted);
			setPollResults(post.poll.options);
		}
	}, [post, authUser]);

	const pollExpired = post.type === "poll" && post.poll && new Date(post.poll.expiresAt) < new Date();

	const handleVote = async (optionIdx) => {
		if (hasVoted || pollExpired || isVoting) return;
		setIsVoting(true);
		try {
			const res = await fetch(`/api/posts/${post._id}/vote`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				credentials: "include",
				body: JSON.stringify({ optionIdx }),
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.error || "Failed to vote");
			setHasVoted(true);
			setPollResults(data.options);
			toast.success("Vote submitted!");
			queryClient.invalidateQueries({ queryKey: ["posts"] });
		} catch (err) {
			toast.error(err.message);
		} finally {
			setIsVoting(false);
		}
	};

	const { mutate: deletePost, isPending: isDeleting } = useMutation({
		mutationFn: async () => {
			try {
			const res = await fetch(`/api/posts/${post._id}`, {
					method: "DELETE",
					credentials: "include",
				});
				const data = await res.json();

				if (!res.ok) {
					throw new Error(data.error || "Something went wrong");
				}
				return data;
			} catch (error) {
				throw new Error(error);
			}
		},
		onSuccess: () => {
			toast.success("Post deleted successfully");
			queryClient.invalidateQueries({ queryKey: ["posts"] });
		},
	});

	const { mutate: likePost, isPending: isLiking } = useMutation({
		mutationFn: async () => {
			try {
			const res = await fetch(`/api/posts/like/${post._id}`, {
					method: "POST",
					credentials: "include",
				});
				const data = await res.json();
				if (!res.ok) {
					throw new Error(data.error || "Something went wrong");
				}
				return data;
			} catch (error) {
				throw new Error(error);
			}
		},
		onSuccess: (updatedLikes) => {
			queryClient.setQueriesData({ queryKey: ["posts"] }, (oldData) => {
				if (!Array.isArray(oldData)) return oldData;
				return oldData.map((p) => {
					if (p._id === post._id) {
						return { ...p, likes: updatedLikes };
					}
					return p;
				});
			});
		},
		onError: (error) => {
			toast.error(error.message);
		},
	});

	const { mutate: commentPost, isPending: isCommenting } = useMutation({
		mutationFn: async () => {
			try {
				const res = await fetch(`/api/posts/comment/${post._id}`, {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					credentials: "include",
					body: JSON.stringify({ content: comment }),
				});
				const data = await res.json();

				if (!res.ok) {
					throw new Error(data.error || "Something went wrong");
				}
				return data;
			} catch (error) {
				throw new Error(error);
			}
		},
		onSuccess: () => {
			toast.success("Comment posted successfully");
			setComment("");
			queryClient.invalidateQueries({ queryKey: ["posts"] });
		},
		onError: (error) => {
			toast.error(error.message);
		},
	});

	const handleDeletePost = () => {
		deletePost();
	};

	const handlePostComment = (e) => {
		e.preventDefault();
		if (isCommenting) return;
		commentPost();
	};

	const handleLikePost = () => {
		if (isLiking) return;
		likePost();
	};

	return (
		<div className="bg-gapshap-bg-card rounded-2xl border border-gapshap-border p-6 mb-6 hover:border-gapshap-border-accent transition-all duration-300 hover:shadow-card-hover animate-fade-in">
			{/* Header Section */}
			<div className="flex items-start gap-4 mb-4">
				<div className="flex-shrink-0">
					<Link to={`/profile/${postOwner.username}`} className="block group">
						<div className="relative">
							<img 
								src={postOwner.profileImg || "/avatar-placeholder.png"} 
								alt={postOwner.fullName}
								className="w-12 h-12 rounded-full object-cover border-2 border-transparent group-hover:border-primary-500 transition-all duration-300"
							/>
							<div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-gapshap-bg-card animate-pulse"></div>
						</div>
					</Link>
				</div>
				
				<div className="flex-1 min-w-0">
					<div className="flex items-center justify-between mb-2">
						<div className="flex items-center gap-2">
							<Link to={`/profile/${postOwner.username}`} className="font-semibold text-white hover:text-primary-400 transition-colors duration-200">
								{postOwner.fullName}
							</Link>
							<span className="text-gray-400 text-sm">@{postOwner.username}</span>
							<span className="text-gray-500">•</span>
							<span className="text-gray-400 text-sm">{formattedDate}</span>
						</div>
						
						{isMyPost && (
							<button
								onClick={handleDeletePost}
								disabled={isDeleting}
								className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all duration-200 group"
							>
								{!isDeleting ? (
									<FaTrash className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
								) : (
									<LoadingSpinner size="sm" />
								)}
							</button>
						)}
					</div>
				</div>
			</div>

			{/* Content Section */}
			<div className="mb-6">
				{/* Tags */}
				{post.tags && post.tags.length > 0 && (
					<div className="flex flex-wrap gap-2 mb-4">
						{post.tags.map((tag, idx) => (
							<span 
								key={idx} 
								className="bg-primary-500/10 text-primary-400 text-xs px-3 py-1.5 rounded-full border border-primary-500/20 hover:bg-primary-500/20 transition-all duration-200 cursor-pointer"
							>
								#{tag}
							</span>
						))}
					</div>
				)}

				{/* Poll Content */}
				{post.type === "poll" && post.poll ? (
					<div className="bg-gapshap-bg-tertiary rounded-xl p-4 border border-gapshap-border">
						<div className="flex items-center gap-2 mb-4">
							<span className="text-2xl">🗳️</span>
							<h3 className="font-semibold text-white text-lg">{post.poll.question}</h3>
						</div>
						
						<div className="space-y-3">
							{pollResults.map((opt, idx) => {
								const totalVotes = pollResults.reduce((sum, o) => sum + (o.votes?.length || 0), 0);
								const percent = totalVotes ? Math.round(((opt.votes?.length || 0) / totalVotes) * 100) : 0;
								const hasVotedForThis = opt.votes?.includes(authUser?._id);
								
								return (
									<div key={idx} className="relative">
										{!hasVoted && !pollExpired ? (
											<button
												disabled={isVoting}
												onClick={() => handleVote(idx)}
												className="w-full text-left p-3 bg-gapshap-bg-hover border border-gapshap-border rounded-lg hover:border-primary-500 hover:bg-primary-500/5 transition-all duration-200 group"
											>
												<span className="text-white group-hover:text-primary-400 transition-colors duration-200">
													{opt.text}
												</span>
											</button>
										) : (
											<div className="relative p-3 bg-gapshap-bg-hover border border-gapshap-border rounded-lg">
												<div className="flex items-center justify-between mb-2">
													<span className="text-white font-medium">{opt.text}</span>
													<span className="text-sm text-gray-400">{percent}% ({opt.votes?.length || 0})</span>
												</div>
												<div className="w-full bg-gapshap-bg rounded-full h-2.5 overflow-hidden">
													<div 
														className={`h-full rounded-full transition-all duration-1000 ${
															hasVotedForThis 
																? 'bg-gradient-primary' 
																: 'bg-primary-500/60'
														}`}
														style={{ width: `${percent}%` }}
													></div>
												</div>
												{hasVotedForThis && (
													<div className="absolute top-2 right-2 text-primary-400">
														✓
													</div>
												)}
											</div>
										)}
									</div>
								);
							})}
						</div>
						
						<div className="mt-4 pt-3 border-t border-gapshap-border">
							<div className="flex items-center justify-between text-sm">
								<span className="text-gray-400">
									Poll ends: {new Date(post.poll.expiresAt).toLocaleString()}
								</span>
								{pollExpired && (
									<span className="text-red-400 font-medium">(Expired)</span>
								)}
							</div>
						</div>
					</div>
				) : (
					/* Regular Post Content */
					<div className="space-y-4">
						{post.content && (
							<div className="prose prose-invert prose-sm max-w-none">
								<ReactMarkdown
									children={post.content}
									components={{
										code({ inline, className, children, ...props }) {
											const match = /language-(\w+)/.exec(className || "");
											return !inline && match ? (
												<SyntaxHighlighter
													style={oneDark}
													language={match[1]}
													PreTag="div"
													className="rounded-lg"
													{...props}
												>
													{String(children).replace(/\n$/, "")}
												</SyntaxHighlighter>
											) : (
												<code className="bg-gapshap-bg-tertiary px-2 py-1 rounded text-primary-400 font-mono text-sm" {...props}>
													{children}
												</code>
											);
										},
									}}
								/>
							</div>
						)}
						
						{post.code && (
							<div className="bg-gapshap-bg-tertiary rounded-xl p-4 border border-gapshap-border">
								<div className="flex items-center justify-between mb-3">
									<span className="text-sm font-medium text-gray-300">
										{post.language || "Code"}
									</span>
									<div className="flex gap-1">
										<div className="w-3 h-3 bg-red-500 rounded-full"></div>
										<div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
										<div className="w-3 h-3 bg-green-500 rounded-full"></div>
									</div>
								</div>
								<SyntaxHighlighter 
									style={oneDark} 
									language={post.language || "javascript"} 
									PreTag="div"
									className="rounded-lg !bg-transparent"
								>
									{post.code}
								</SyntaxHighlighter>
							</div>
						)}
						
						{post.img && (
							<div className="rounded-xl overflow-hidden border border-gapshap-border">
								<img
									src={post.img}
									className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
									alt="Post image"
								/>
							</div>
						)}
					</div>
				)}
			</div>

			{/* Action Bar */}
			<div className="flex items-center justify-between pt-4 border-t border-gapshap-border">
				<div className="flex items-center gap-6">
					{/* Comments */}
					<button
						onClick={() => document.getElementById("comments_modal" + post._id).showModal()}
						className="flex items-center gap-2 text-gray-400 hover:text-primary-400 transition-all duration-200 group"
					>
						<div className="p-2 rounded-lg group-hover:bg-primary-500/10 transition-all duration-200">
							<FaRegComment className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
						</div>
						<span className="text-sm font-medium">{post.comments.length}</span>
					</button>

					{/* Repost */}
					<button className="flex items-center gap-2 text-gray-400 hover:text-green-400 transition-all duration-200 group">
						<div className="p-2 rounded-lg group-hover:bg-green-500/10 transition-all duration-200">
							<BiRepost className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
						</div>
						<span className="text-sm font-medium">0</span>
					</button>

					{/* Like */}
					<button 
						onClick={handleLikePost}
						disabled={isLiking}
						className="flex items-center gap-2 transition-all duration-200 group"
					>
						{isLiking ? (
							<div className="p-2 rounded-lg">
								<LoadingSpinner size="sm" />
							</div>
						) : (
							<div className={`p-2 rounded-lg transition-all duration-200 ${
								isLiked 
									? 'text-pink-500 bg-pink-500/10' 
									: 'text-gray-400 hover:text-pink-500 hover:bg-pink-500/10'
							}`}>
								<FaRegHeart className={`w-5 h-5 transition-all duration-200 ${
									isLiked ? 'fill-current' : 'group-hover:scale-110'
								}`} />
							</div>
						)}
						<span className={`text-sm font-medium transition-colors duration-200 ${
							isLiked ? 'text-pink-500' : 'text-gray-400 group-hover:text-pink-500'
						}`}>
							{post.likes.length}
						</span>
					</button>
				</div>

				{/* Bookmark */}
				<button className="p-2 text-gray-400 hover:text-accent-500 hover:bg-accent-500/10 rounded-lg transition-all duration-200 group">
					<FaRegBookmark className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
				</button>
			</div>

			{/* Comments Modal */}
			<dialog id={`comments_modal${post._id}`} className="modal border-none outline-none">
				<div className="modal-box rounded-2xl border border-gapshap-border bg-gapshap-bg-card max-w-2xl">
					<div className="flex items-center justify-between mb-6">
						<h3 className="text-xl font-bold text-white">Comments</h3>
						<button 
							onClick={() => document.getElementById(`comments_modal${post._id}`).close()}
							className="p-2 text-gray-400 hover:text-white hover:bg-gapshap-bg-hover rounded-lg transition-all duration-200"
						>
							✕
						</button>
					</div>
					
					<div className="space-y-4 max-h-80 overflow-y-auto mb-6">
						{post.comments.length === 0 ? (
							<div className="text-center py-8">
								<div className="text-4xl mb-2">🤔</div>
								<p className="text-gray-400">No comments yet</p>
								<p className="text-sm text-gray-500">Be the first one to comment!</p>
							</div>
						) : (
							post.comments.map((comment) => (
								<div key={comment._id} className="flex gap-3 p-3 bg-gapshap-bg-tertiary rounded-lg border border-gapshap-border">
									<img
										src={comment.user.profileImg || "/avatar-placeholder.png"}
										alt={comment.user.fullName}
										className="w-8 h-8 rounded-full object-cover"
									/>
									<div className="flex-1">
										<div className="flex items-center gap-2 mb-1">
											<span className="font-medium text-white">{comment.user.fullName}</span>
											<span className="text-sm text-gray-400">@{comment.user.username}</span>
										</div>
										<p className="text-gray-300 text-sm">{comment.text}</p>
									</div>
								</div>
							))
						)}
					</div>
					
					<form onSubmit={handlePostComment} className="space-y-3">
						<textarea
							className="w-full px-4 py-3 bg-gapshap-bg-tertiary border border-gapshap-border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200 resize-none"
							placeholder="Add a comment..."
							value={comment}
							onChange={(e) => setComment(e.target.value)}
							rows={3}
						/>
						<div className="flex justify-end">
							<button 
								type="submit"
								disabled={isCommenting || !comment.trim()}
								className="px-6 py-2 bg-gradient-primary text-white rounded-lg font-medium hover:shadow-neon-hover transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
							>
								{isCommenting ? (
									<div className="flex items-center gap-2">
										<div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
										<span>Posting...</span>
									</div>
								) : (
									"Post Comment"
								)}
							</button>
						</div>
					</form>
				</div>
				<form method="dialog" className="modal-backdrop">
					<button className="outline-none">close</button>
				</form>
			</dialog>
		</div>
	);
};

export default Post;
