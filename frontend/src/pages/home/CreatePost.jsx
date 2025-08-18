import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../context/AuthContext";
import toast from "react-hot-toast";

const CreatePost = () => {
	const { authUser } = useAuth();
	const queryClient = useQueryClient();
	const [isPoll, setIsPoll] = useState(false);
	const [content, setContent] = useState("");
	const [code, setCode] = useState("");
	const [language, setLanguage] = useState("");
	const [tags, setTags] = useState("");
	const [img, setImg] = useState("");
	const [pollQuestion, setPollQuestion] = useState("");
	const [pollOptions, setPollOptions] = useState(["", ""]);
	const [pollExpiresAt, setPollExpiresAt] = useState("");

    const { mutate: createPost, isPending } = useMutation({
		mutationFn: async (postData) => {
            const res = await fetch("/api/posts/create", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
                credentials: "include",
				body: JSON.stringify(postData),
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.error);
			return data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["posts"] });
			setContent("");
			setCode("");
			setLanguage("");
			setTags("");
			setImg("");
			setPollQuestion("");
			setPollOptions(["", ""]);
			setPollExpiresAt("");
			setIsPoll(false);
			toast.success("Post created successfully!");
		},
		onError: (error) => {
			toast.error(error.message);
		},
	});

	const handleSubmit = (e) => {
		e.preventDefault();
		if (isPoll) {
			if (!pollQuestion.trim() || pollOptions.some(opt => !opt.trim())) {
				toast.error("Please fill in all poll fields");
				return;
			}
			if (!pollExpiresAt) {
				toast.error("Please set poll expiration");
				return;
			}
            createPost({
                type: "poll",
                poll: {
                    question: pollQuestion,
                    options: pollOptions.filter(opt => opt.trim()),
                    expiresAt: pollExpiresAt,
                },
            });
		} else {
			if (!content.trim() && !code.trim() && !img) {
				toast.error("Please add some content");
				return;
			}
			createPost({
				content,
				code: code.trim() || undefined,
				language: language.trim() || undefined,
				tags: tags.trim() ? tags.split(",").map(tag => tag.trim()) : [],
				img: img.trim() || undefined,
			});
		}
	};

	const addPollOption = () => {
		if (pollOptions.length < 6) {
			setPollOptions([...pollOptions, ""]);
		}
	};

	const removePollOption = (index) => {
		if (pollOptions.length > 2) {
			setPollOptions(pollOptions.filter((_, i) => i !== index));
		}
	};

	const handlePollOptionChange = (index, value) => {
		const newOptions = [...pollOptions];
		newOptions[index] = value;
		setPollOptions(newOptions);
	};

	const minPollDate = new Date().toISOString().slice(0, 16);
	const maxPollDate = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().slice(0, 16);

	return (
		<div className="bg-gapshap-bg-card rounded-2xl border border-gapshap-border p-8 animate-scale-in hover:border-gapshap-border-accent transition-all duration-300 hover:shadow-card-hover">
			{/* Header */}
			<div className="flex items-center space-x-4 mb-8">
				<div className="relative">
					<img
						src={authUser?.profilePic || "/avatar-placeholder.png"}
						alt="Profile"
						className="w-12 h-12 rounded-full object-cover border-2 border-primary-500 shadow-lg"
					/>
					<div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gapshap-bg-card animate-pulse"></div>
				</div>
				<div className="flex-1">
					<h3 className="text-xl font-bold text-white mb-1">
						Create a {isPoll ? "Poll" : "Post"}
					</h3>
					<p className="text-gray-400">
						Share your thoughts with the GapShap community
					</p>
				</div>
			</div>

			{/* Post Type Toggle */}
			<div className="flex items-center space-x-3 mb-8 p-1 bg-gapshap-bg-tertiary rounded-xl border border-gapshap-border">
				<button
					type="button"
					onClick={() => setIsPoll(false)}
					className={`flex-1 px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
						!isPoll
							? "bg-gradient-primary text-white shadow-lg transform scale-105"
							: "text-gray-400 hover:text-white hover:bg-gapshap-bg-hover"
					}`}
				>
					<div className="flex items-center justify-center gap-2">
						<span className="text-lg">📝</span>
						<span>Regular Post</span>
					</div>
				</button>
				<button
					type="button"
					onClick={() => setIsPoll(true)}
					className={`flex-1 px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
						isPoll
							? "bg-gradient-secondary text-white shadow-lg transform scale-105"
							: "text-gray-400 hover:text-white hover:bg-gapshap-bg-hover"
					}`}
				>
					<div className="flex items-center justify-center gap-2">
						<span className="text-lg">🗳️</span>
						<span>Poll</span>
					</div>
				</button>
			</div>

			<form onSubmit={handleSubmit} className="space-y-6">
				{isPoll ? (
					/* Poll Creation UI */
					<div className="space-y-6 animate-fade-in">
						{/* Poll Question */}
						<div className="space-y-3">
							<label className="block text-sm font-semibold text-white">
								Poll Question
							</label>
							<input
								type="text"
								className="w-full px-5 py-4 bg-gapshap-bg-tertiary border border-gapshap-border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200 text-lg"
								placeholder="What would you like to ask the community?"
								value={pollQuestion}
								onChange={(e) => setPollQuestion(e.target.value)}
								required
							/>
						</div>

						{/* Poll Options */}
						<div className="space-y-4">
							<div className="flex items-center justify-between">
								<label className="block text-sm font-semibold text-white">
									Poll Options
								</label>
								<span className="text-sm text-gray-400 bg-gapshap-bg-hover px-3 py-1 rounded-full">
									{pollOptions.length}/6
								</span>
							</div>
							<div className="space-y-3">
								{pollOptions.map((opt, idx) => (
									<div key={idx} className="flex items-center space-x-3">
										<div className="flex-1 relative">
											<input
												type="text"
												className="w-full px-4 py-3 bg-gapshap-bg-tertiary border border-gapshap-border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200"
												placeholder={`  Option ${idx + 1}`}
												value={opt}
												onChange={(e) => handlePollOptionChange(idx, e.target.value)}
												required
											/>
											<div className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 bg-primary-500 rounded-full"></div>
										</div>
										{pollOptions.length > 2 && (
											<button
												type="button"
												onClick={() => removePollOption(idx)}
												className="px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all duration-200 hover:scale-105 shadow-lg"
											>
												−
											</button>
										)}
										{idx === pollOptions.length - 1 && pollOptions.length < 6 && (
											<button
												type="button"
												onClick={addPollOption}
												className="px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-200 hover:scale-105 shadow-lg"
											>
												+
											</button>
										)}
									</div>
								))}
							</div>
						</div>

						{/* Poll Expiration */}
						<div className="space-y-3">
							<label className="block text-sm font-semibold text-white">
								Poll ends at
							</label>
							<input
								type="datetime-local"
								className="w-full px-5 py-4 bg-gapshap-bg-tertiary border border-gapshap-border rounded-xl text-white focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200"
								min={minPollDate}
								max={maxPollDate}
								value={pollExpiresAt}
								onChange={(e) => setPollExpiresAt(e.target.value)}
								required
							/>
							<div className="flex items-center gap-2 text-sm text-gray-400">
								<span className="w-2 h-2 bg-accent-500 rounded-full"></span>
								<span>Poll can run for up to 365 days</span>
							</div>
						</div>
					</div>
				) : (
					/* Regular Post UI */
					<div className="space-y-6 animate-fade-in">
						{/* Content */}
						<div className="space-y-3">
							<label className="block text-sm font-semibold text-white">
								What's on your mind?
							</label>
							<textarea
								className="w-full px-5 py-4 bg-gapshap-bg-tertiary border border-gapshap-border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200 resize-none text-base"
								placeholder="Share something with the dev community (Markdown supported) ✨"
								value={content}
								onChange={(e) => setContent(e.target.value)}
								rows={4}
							/>
							<div className="flex items-center gap-2 text-sm text-gray-400">
								<span className="w-2 h-2 bg-primary-500 rounded-full"></span>
								<span>Supports Markdown formatting</span>
							</div>
						</div>

						{/* Code Snippet */}
						<div className="space-y-3">
							<label className="block text-sm font-semibold text-white">
								Code Snippet (Optional)
							</label>
							<textarea
								className="w-full px-5 py-4 bg-gapshap-bg-tertiary border border-gapshap-border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200 resize-none font-mono text-sm"
								placeholder="Paste your code here..."
								value={code}
								onChange={(e) => setCode(e.target.value)}
								rows={code ? 8 : 4}
							/>
							<div className="flex items-center gap-2 text-sm text-gray-400">
								<span className="w-2 h-2 bg-secondary-500 rounded-full"></span>
								<span>Code will be syntax highlighted automatically</span>
							</div>
						</div>

						{/* Language and Tags */}
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<div className="space-y-3">
								<label className="block text-sm font-semibold text-white">
									Programming Language
								</label>
								<select
									className="w-full px-4 py-3 bg-gapshap-bg-tertiary border border-gapshap-border rounded-lg text-white focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200"
									value={language}
									onChange={(e) => setLanguage(e.target.value)}
								>
									<option value="">Select language</option>
									<option value="javascript">JavaScript</option>
									<option value="python">Python</option>
									<option value="typescript">TypeScript</option>
									<option value="java">Java</option>
									<option value="csharp">C#</option>
									<option value="cpp">C++</option>
									<option value="go">Go</option>
									<option value="ruby">Ruby</option>
									<option value="php">PHP</option>
									<option value="rust">Rust</option>
									<option value="kotlin">Kotlin</option>
									<option value="swift">Swift</option>
									<option value="shell">Shell</option>
									<option value="other">Other</option>
								</select>
							</div>
							<div className="space-y-3">
								<label className="block text-sm font-semibold text-white">
									Tags
								</label>
								<input
									type="text"
									className="w-full px-4 py-3 bg-gapshap-bg-tertiary border border-gapshap-border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200"
									placeholder="react, css, api (comma separated)"
									value={tags}
									onChange={(e) => setTags(e.target.value)}
								/>
								<div className="flex items-center gap-2 text-sm text-gray-400">
									<span className="w-2 h-2 bg-accent-500 rounded-full"></span>
									<span>Add relevant tags to help others find your post</span>
								</div>
							</div>
						</div>

						{/* Image URL */}
						<div className="space-y-3">
							<label className="block text-sm font-semibold text-white">
								Image URL (Optional)
							</label>
							<input
								type="url"
								className="w-full px-5 py-4 bg-gapshap-bg-tertiary border border-gapshap-border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200"
								placeholder="https://example.com/image.jpg"
								value={img}
								onChange={(e) => setImg(e.target.value)}
							/>
							<div className="flex items-center gap-2 text-sm text-gray-400">
								<span className="w-2 h-2 bg-info-500 rounded-full"></span>
								<span>Add an image to make your post more engaging</span>
							</div>
						</div>
					</div>
				)}

				{/* Submit Button */}
				<div className="flex justify-end pt-6">
					<button
						type="submit"
						disabled={isPending}
						className="px-10 py-4 bg-gradient-primary text-white rounded-xl font-semibold hover:shadow-neon-hover transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
					>
						{isPending ? (
							<div className="flex items-center space-x-3">
								<div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
								<span>Creating...</span>
							</div>
						) : (
							<div className="flex items-center gap-2">
								<span>{isPoll ? "🗳️" : "📝"}</span>
								<span>Create {isPoll ? "Poll" : "Post"}</span>
							</div>
						)}
					</button>
				</div>
			</form>
		</div>
	);
};

export default CreatePost;