import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";

import Posts from "../../components/common/Posts";
import ProfileHeaderSkeleton from "../../components/skeletons/ProfileHeaderSkeleton";
import EditProfileModal from "./EditProfileModal";

import { POSTS } from "../../utils/db/dummy";

import { FaArrowLeft } from "react-icons/fa6";
import { IoCalendarOutline } from "react-icons/io5";
import { FaLink } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
import { FaUsers, FaHeart, FaUserPlus } from "react-icons/fa";
import { useQuery } from "@tanstack/react-query";
import { formatMemberSinceDate } from "../../utils/date";

import useFollow from "../../hooks/useFollow";
import useUpdateUserProfile from "../../hooks/useUpdateUserProfile";
import { useAuth } from "../../context/AuthContext";

const ProfilePage = () => {
	const [coverImg, setCoverImg] = useState(null);
	const [profileImg, setProfileImg] = useState(null);
	const [feedType, setFeedType] = useState("posts");

	const coverImgRef = useRef(null);
	const profileImgRef = useRef(null);

	const { username } = useParams();

	const { follow, isPending } = useFollow();
	const { authUser } = useAuth();

	const {
		data: user,
		isLoading,
		refetch,
		isRefetching,
	} = useQuery({
		queryKey: ["userProfile"],
		queryFn: async () => {
			try {
				const res = await fetch(`/api/users/profile/${username}`);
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

	const { isUpdatingProfile, updateProfile } = useUpdateUserProfile();

    const isMyProfile = authUser?._id === user?._id;
	const memberSinceDate = formatMemberSinceDate(user?.createdAt);
    const amIFollowing = authUser?.following?.includes(user?._id);

	const handleImgChange = (e, state) => {
		const file = e.target.files[0];
		if (file) {
			const reader = new FileReader();
			reader.onload = () => {
				state === "coverImg" && setCoverImg(reader.result);
				state === "profileImg" && setProfileImg(reader.result);
			};
			reader.readAsDataURL(file);
		}
	};

	useEffect(() => {
		refetch();
	}, [username, refetch]);

	return (
		<>
			<div className="flex-1 min-h-screen bg-gapshap-bg">
				{/* HEADER */}
				{(isLoading || isRefetching) && <ProfileHeaderSkeleton />}
				{!isLoading && !isRefetching && !user && (
					<div className="text-center text-lg mt-4 p-8">
						<div className="bg-gapshap-bg-card border border-gapshap-border rounded-2xl p-8">
							<p className="text-gray-400">User not found</p>
						</div>
					</div>
				)}
				
				<div className="flex flex-col">
					{!isLoading && !isRefetching && user && (
						<>
							{/* Navigation Header */}
							<div className="bg-gapshap-bg-card border-b border-gapshap-border px-8 py-6 backdrop-blur-sm">
								<div className="flex items-center gap-6">
									<Link to="/" className="group">
										<div className="p-3 rounded-xl bg-gapshap-bg-tertiary hover:bg-gapshap-bg-tertiary/80 transition-all duration-200 group-hover:scale-105">
											<FaArrowLeft className="w-5 h-5 text-white" />
										</div>
									</Link>
									<div className="flex flex-col">
										<h1 className="text-2xl font-bold text-white">{user?.fullName}</h1>
										<div className="flex items-center gap-4 text-gray-400">
											<span className="text-sm">{POSTS?.length} posts</span>
											<div className="w-1 h-1 bg-gray-500 rounded-full"></div>
											<span className="text-sm">@{user?.username}</span>
										</div>
									</div>
								</div>
							</div>

							{/* COVER IMAGE */}
							<div className="relative group/cover">
								<img
									src={coverImg || user?.coverImg || "/cover.png"}
									className="h-64 w-full object-cover"
									alt="cover image"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
								
								{isMyProfile && (
									<div
										className="absolute top-4 right-4 p-3 bg-black/50 backdrop-blur-sm rounded-xl cursor-pointer opacity-0 group-hover/cover:opacity-100 transition-all duration-200 hover:bg-black/70 hover:scale-105"
										onClick={() => coverImgRef.current.click()}
									>
										<MdEdit className="w-5 h-5 text-white" />
									</div>
								)}

								<input
									type="file"
									hidden
									accept="image/*"
									ref={coverImgRef}
									onChange={(e) => handleImgChange(e, "coverImg")}
								/>
								<input
									type="file"
									hidden
									accept="image/*"
									ref={profileImgRef}
									onChange={(e) => handleImgChange(e, "profileImg")}
								/>

								{/* USER AVATAR */}
								<div className="absolute -bottom-20 left-8">
									<div className="relative group/avatar">
										<div className="w-40 h-40 rounded-2xl overflow-hidden border-4 border-gapshap-bg-card shadow-2xl">
											<img 
												src={profileImg || user?.profileImg || "/avatar-placeholder.png"} 
												className="w-full h-full object-cover"
												alt="profile"
											/>
										</div>
										{isMyProfile && (
											<div className="absolute top-3 right-3 p-2 bg-primary-500 rounded-xl opacity-0 group-hover/avatar:opacity-100 cursor-pointer transition-all duration-200 hover:scale-110 hover:bg-primary-600">
												<MdEdit className="w-4 h-4 text-white" onClick={() => profileImgRef.current.click()} />
											</div>
										)}
									</div>
								</div>
							</div>

							{/* Action Buttons */}
							<div className="flex justify-end px-8 mt-6">
								<div className="flex items-center gap-4">
									{isMyProfile && <EditProfileModal authUser={authUser} />}
									{!isMyProfile && (
										<button
											className={`px-8 py-3 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 ${
												amIFollowing
													? "bg-gapshap-bg-tertiary text-white border border-gapshap-border hover:bg-red-500/20 hover:border-red-500/50"
													: "bg-gradient-to-r from-primary-500 to-secondary-500 text-white hover:from-primary-600 hover:to-secondary-600"
											}`}
											onClick={() => follow(user?._id)}
											disabled={isPending}
										>
											{isPending ? (
												<div className="flex items-center gap-2">
													<div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
													<span>Loading...</span>
												</div>
											) : (
												<div className="flex items-center gap-2">
													{amIFollowing ? <FaUserPlus className="w-4 h-4" /> : <FaUserPlus className="w-4 h-4" />}
													<span>{amIFollowing ? "Unfollow" : "Follow"}</span>
												</div>
											)}
										</button>
									)}
									
									{(coverImg || profileImg) && (
										<button
											className="px-8 py-3 bg-gradient-to-r from-accent-500 to-primary-500 hover:from-accent-600 hover:to-primary-600 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
											onClick={async () => {
												await updateProfile({ coverImg, profileImg });
												setProfileImg(null);
												setCoverImg(null);
											}}
											disabled={isUpdatingProfile}
										>
											{isUpdatingProfile ? (
												<div className="flex items-center gap-2">
													<div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
													<span>Updating...</span>
												</div>
											) : (
												"Update Profile"
											)}
										</button>
									)}
								</div>
							</div>

							{/* Profile Info */}
							<div className="px-8 mt-24">
								<div className="bg-gapshap-bg-card border border-gapshap-border rounded-2xl p-8 mb-8">
									<div className="space-y-6">
										{/* Name and Bio */}
										<div className="space-y-3">
											<h2 className="text-2xl font-bold text-white">{user?.fullName}</h2>
											<p className="text-gray-300 text-lg">{user?.bio || "No bio yet"}</p>
										</div>

										{/* Links and Date */}
										<div className="flex flex-wrap gap-4 items-center">
											{user?.link && (
												<div className="flex items-center gap-2 p-3 bg-gapshap-bg-tertiary rounded-xl hover:bg-gapshap-bg-tertiary/80 transition-colors">
													<FaLink className="w-4 h-4 text-primary-400" />
													<a
														href={user?.link}
														target="_blank"
														rel="noreferrer"
														className="text-primary-400 hover:text-primary-300 transition-colors"
													>
														{user?.link}
													</a>
												</div>
											)}
											<div className="flex items-center gap-2 p-3 bg-gapshap-bg-tertiary rounded-xl">
												<IoCalendarOutline className="w-4 h-4 text-gray-400" />
												<span className="text-gray-400">Joined {memberSinceDate}</span>
											</div>
										</div>

										{/* Stats */}
										<div className="grid grid-cols-2 gap-4">
											<div className="bg-gradient-to-r from-primary-500/10 to-primary-600/10 border border-primary-500/20 rounded-xl p-4 text-center hover:scale-105 transition-transform">
												<div className="flex items-center justify-center gap-2 mb-2">
													<FaUsers className="w-5 h-5 text-primary-400" />
													<span className="text-2xl font-bold text-white">{user?.following.length}</span>
												</div>
												<span className="text-gray-400 text-sm">Following</span>
											</div>
											<div className="bg-gradient-to-r from-secondary-500/10 to-secondary-600/10 border border-secondary-500/20 rounded-xl p-4 text-center hover:scale-105 transition-transform">
												<div className="flex items-center justify-center gap-2 mb-2">
													<FaHeart className="w-5 h-5 text-secondary-400" />
													<span className="text-2xl font-bold text-white">{user?.followers.length}</span>
												</div>
												<span className="text-gray-400 text-sm">Followers</span>
											</div>
										</div>
									</div>
								</div>

								{/* Feed Tabs */}
								<div className="bg-gapshap-bg-card border border-gapshap-border rounded-2xl mb-8 overflow-hidden">
									<div className="flex">
										<div
											className={`flex-1 p-4 text-center cursor-pointer transition-all duration-200 ${
												feedType === "posts"
													? "bg-gradient-to-r from-primary-500 to-secondary-500 text-white"
													: "text-gray-400 hover:text-white hover:bg-gapshap-bg-tertiary"
											}`}
											onClick={() => setFeedType("posts")}
										>
											<div className="flex items-center justify-center gap-2">
												<span className="font-semibold">Posts</span>
												{feedType === "posts" && (
													<div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
												)}
											</div>
										</div>
										<div
											className={`flex-1 p-4 text-center cursor-pointer transition-all duration-200 ${
												feedType === "likes"
													? "bg-gradient-to-r from-primary-500 to-secondary-500 text-white"
													: "text-gray-400 hover:text-white hover:bg-gapshap-bg-tertiary"
											}`}
											onClick={() => setFeedType("likes")}
										>
											<div className="flex items-center justify-center gap-2">
												<span className="font-semibold">Likes</span>
												{feedType === "likes" && (
													<div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
												)}
											</div>
										</div>
									</div>
								</div>
							</div>
						</>
					)}

					{/* Posts Feed */}
					<div className="px-8 pb-8">
						<Posts feedType={feedType} username={username} userId={user?._id} />
					</div>
				</div>
			</div>
		</>
	);
};

export default ProfilePage;