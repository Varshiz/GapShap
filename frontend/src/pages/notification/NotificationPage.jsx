import { Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";

import LoadingSpinner from "../../components/common/LoadingSpinner";

import { IoSettingsOutline } from "react-icons/io5";
import { FaUser, FaHeart, FaComment, FaRetweet, FaBell } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa6";

const NotificationPage = () => {
	const queryClient = useQueryClient();
	const { data: notifications, isLoading } = useQuery({
		queryKey: ["notifications"],
		queryFn: async () => {
			try {
				const res = await fetch("/api/notifications", { credentials: "include" });
				const data = await res.json();
				if (!res.ok) throw new Error(data.error || "Something went wrong");
				return data;
			} catch (error) {
				throw new Error(error);
			}
		},
	});

	const { mutate: deleteNotifications } = useMutation({
		mutationFn: async () => {
			try {
				const res = await fetch("/api/notifications", {
					method: "DELETE",
					credentials: "include",
				});
				const data = await res.json();

				if (!res.ok) throw new Error(data.error || "Something went wrong");
				return data;
			} catch (error) {
				throw new Error(error);
			}
		},
		onSuccess: () => {
			toast.success("Notifications deleted successfully");
			queryClient.invalidateQueries({ queryKey: ["notifications"] });
		},
		onError: (error) => {
			toast.error(error.message);
		},
	});

	const getNotificationIcon = (type) => {
		switch (type) {
			case "follow":
				return <FaUser className="w-5 h-5 text-primary-400" />;
			case "like":
				return <FaHeart className="w-5 h-5 text-red-400" />;
			case "comment":
				return <FaComment className="w-5 h-5 text-blue-400" />;
			case "repost":
				return <FaRetweet className="w-5 h-5 text-green-400" />;
			default:
				return <FaBell className="w-5 h-5 text-gray-400" />;
		}
	};

	const getNotificationText = (type) => {
		switch (type) {
			case "follow":
				return "started following you";
			case "like":
				return "liked your post";
			case "comment":
				return "commented on your post";
			case "repost":
				return "reposted your post";
			default:
				return "interacted with your content";
		}
	};

	const getNotificationColor = (type) => {
		switch (type) {
			case "follow":
				return "from-primary-500/10 to-primary-600/10 border-primary-500/20";
			case "like":
				return "from-red-500/10 to-red-600/10 border-red-500/20";
			case "comment":
				return "from-blue-500/10 to-blue-600/10 border-blue-500/20";
			case "repost":
				return "from-green-500/10 to-green-600/10 border-green-500/20";
			default:
				return "from-gray-500/10 to-gray-600/10 border-gray-500/20";
		}
	};

	return (
		<>
			<div className="flex-1 min-h-screen bg-gapshap-bg">
				{/* Header */}
				<div className="bg-gapshap-bg-card border-b border-gapshap-border px-8 py-6 backdrop-blur-sm">
					<div className="flex items-center justify-between">
						<div className="flex items-center gap-6">
							<Link to="/" className="group">
								<div className="p-3 rounded-xl bg-gapshap-bg-tertiary hover:bg-gapshap-bg-tertiary/80 transition-all duration-200 group-hover:scale-105">
									<FaArrowLeft className="w-5 h-5 text-white" />
								</div>
							</Link>
							<div className="flex items-center gap-3">
								<FaBell className="w-7 h-7 text-primary-400" />
								<h1 className="text-2xl font-bold text-white">Notifications</h1>
							</div>
						</div>
						
						{/* Settings Dropdown */}
						<div className="dropdown dropdown-end">
							<div tabIndex={0} role="button" className="p-3 rounded-xl bg-gapshap-bg-tertiary hover:bg-gapshap-bg-tertiary/80 transition-all duration-200 hover:scale-105">
								<IoSettingsOutline className="w-5 h-5 text-white" />
							</div>
							<ul
								tabIndex={0}
								className="dropdown-content z-[1] menu p-2 shadow-lg bg-gapshap-bg-card border border-gapshap-border rounded-xl w-52 mt-2"
							>
								<li>
									<button 
										onClick={deleteNotifications}
										className="text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg p-2 transition-all duration-200"
									>
										Delete all notifications
									</button>
								</li>
							</ul>
						</div>
					</div>
				</div>

				{/* Content */}
				<div className="p-8">
					{isLoading && (
						<div className="flex justify-center h-64 items-center">
							<LoadingSpinner size="lg" />
						</div>
					)}

					{notifications?.length === 0 && (
						<div className="text-center py-16">
							<div className="bg-gapshap-bg-card border border-gapshap-border rounded-2xl p-12 max-w-md mx-auto">
								<div className="w-20 h-20 bg-gapshap-bg-tertiary rounded-full flex items-center justify-center mx-auto mb-6">
									<FaBell className="w-10 h-10 text-gray-400" />
								</div>
								<h3 className="text-xl font-semibold text-white mb-2">No notifications yet</h3>
								<p className="text-gray-400 mb-6">When you get notifications, they'll show up here</p>
								<Link to="/">
									<button className="px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-105">
										Explore Posts
									</button>
								</Link>
							</div>
						</div>
					)}

					{/* Notifications List */}
					{notifications && notifications.length > 0 && (
						<div className="space-y-4">
							{notifications.map((notification) => (
								<div 
									key={notification._id} 
									className={`bg-gradient-to-r ${getNotificationColor(notification.type)} border rounded-2xl p-6 hover:scale-[1.02] transition-all duration-200 cursor-pointer group`}
								>
									<div className="flex items-start gap-4">
										{/* Icon */}
										<div className="flex-shrink-0">
											<div className="w-12 h-12 bg-gapshap-bg-tertiary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
												{getNotificationIcon(notification.type)}
											</div>
										</div>

										{/* Content */}
										<div className="flex-1 min-w-0">
											<Link to={`/profile/${notification.from.username}`} className="block">
												<div className="flex items-center gap-3 mb-2">
													{/* Avatar */}
													<div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-gapshap-border">
														<img 
															src={notification.from.profileImg || "/avatar-placeholder.png"} 
															alt={notification.from.username}
															className="w-full h-full object-cover"
														/>
													</div>
													
													{/* User Info */}
													<div className="flex-1 min-w-0">
														<div className="flex items-center gap-2">
															<span className="font-semibold text-white truncate">
																{notification.from.fullName}
															</span>
															<span className="text-gray-400 text-sm">
																@{notification.from.username}
															</span>
														</div>
													</div>
												</div>
												
												{/* Notification Text */}
												<p className="text-gray-300">
													<span className="font-medium text-white">
														{notification.from.fullName}
													</span>{" "}
													{getNotificationText(notification.type)}
												</p>
											</Link>
										</div>

										{/* Time */}
										<div className="flex-shrink-0">
											<span className="text-xs text-gray-500 bg-gapshap-bg-tertiary px-2 py-1 rounded-lg">
												{/* You can add time formatting here if you have timestamp data */}
												Just now
											</span>
										</div>
									</div>
								</div>
							))}
						</div>
					)}
				</div>
			</div>
		</>
	);
};

export default NotificationPage;