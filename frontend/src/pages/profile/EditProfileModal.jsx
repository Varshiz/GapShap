import { useEffect, useState } from "react";
import useUpdateUserProfile from "../../hooks/useUpdateUserProfile";
import { MdOutlineMail, MdDriveFileRenameOutline, MdPassword, MdLink, MdEdit } from "react-icons/md";
import { FaUser } from "react-icons/fa";

const EditProfileModal = ({ authUser }) => {
	const [formData, setFormData] = useState({
		fullName: "",
		username: "",
		email: "",
		bio: "",
		link: "",
		newPassword: "",
		currentPassword: "",
	});

	const { updateProfile, isUpdatingProfile } = useUpdateUserProfile();

	const handleInputChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	useEffect(() => {
		if (authUser) {
			setFormData({
				fullName: authUser.fullName,
				username: authUser.username,
				email: authUser.email,
				bio: authUser.bio,
				link: authUser.link,
				newPassword: "",
				currentPassword: "",
			});
		}
	}, [authUser]);

	return (
		<>
			<button
				className='btn bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white border-0 rounded-xl px-6 py-3 font-semibold transition-all duration-200 transform hover:scale-105 hover:shadow-lg flex items-center gap-2'
				onClick={() => document.getElementById("edit_profile_modal").showModal()}
			>
				<MdEdit className="w-5 h-5" />
				Edit Profile
			</button>
			
			<dialog id='edit_profile_modal' className='modal'>
				<div className='modal-box bg-gapshap-bg-card border border-gapshap-border rounded-2xl shadow-2xl max-w-2xl w-full mx-4'>
					<div className='flex items-center justify-between mb-6'>
						<h3 className='text-2xl font-bold text-white bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent'>
							Update Profile
						</h3>
						<button 
							className='btn btn-ghost btn-circle text-gray-400 hover:text-white hover:bg-gapshap-bg-tertiary'
							onClick={() => document.getElementById("edit_profile_modal").close()}
						>
							✕
						</button>
					</div>
					
					<form
						className='space-y-6'
						onSubmit={(e) => {
							e.preventDefault();
							updateProfile(formData);
						}}
					>
						{/* Personal Information Section */}
						<div className='space-y-4'>
							<h4 className='text-lg font-semibold text-white border-b border-gapshap-border pb-2'>
								Personal Information
							</h4>
							
							<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
								<div className='space-y-2'>
									<label className='text-sm font-medium text-gray-300'>Full Name</label>
									<div className='relative group'>
										<MdDriveFileRenameOutline className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-primary-400 transition-colors w-5 h-5' />
										<input
											type='text'
											placeholder='Enter your full name'
											className='w-full pl-12 pr-4 py-3 bg-gapshap-bg-tertiary border border-gapshap-border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 hover:border-gapshap-border-accent'
											value={formData.fullName}
											name='fullName'
											onChange={handleInputChange}
										/>
									</div>
								</div>
								
								<div className='space-y-2'>
									<label className='text-sm font-medium text-gray-300'>Username</label>
									<div className='relative group'>
										<FaUser className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-primary-400 transition-colors w-5 h-5' />
										<input
											type='text'
											placeholder='Choose a username'
											className='w-full pl-12 pr-4 py-3 bg-gapshap-bg-tertiary border border-gapshap-border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 hover:border-gapshap-border-accent'
											value={formData.username}
											name='username'
											onChange={handleInputChange}
										/>
									</div>
								</div>
							</div>
							
							<div className='space-y-2'>
								<label className='text-sm font-medium text-gray-300'>Email</label>
								<div className='relative group'>
									<MdOutlineMail className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-primary-400 transition-colors w-5 h-5' />
									<input
										type='email'
										placeholder='Enter your email address'
										className='w-full pl-12 pr-4 py-3 bg-gapshap-bg-tertiary border border-gapshap-border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 hover:border-gapshap-border-accent'
										value={formData.email}
										name='email'
										onChange={handleInputChange}
									/>
								</div>
							</div>
							
							<div className='space-y-2'>
								<label className='text-sm font-medium text-gray-300'>Bio</label>
								<textarea
									placeholder='Tell us about yourself...'
									rows={3}
									className='w-full px-4 py-3 bg-gapshap-bg-tertiary border border-gapshap-border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 hover:border-gapshap-border-accent resize-none'
									value={formData.bio}
									name='bio'
									onChange={handleInputChange}
								/>
							</div>
							
							<div className='space-y-2'>
								<label className='text-sm font-medium text-gray-300'>Website/Link</label>
								<div className='relative group'>
									<MdLink className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-primary-400 transition-colors w-5 h-5' />
									<input
										type='url'
										placeholder='https://your-website.com'
										className='w-full pl-12 pr-4 py-3 bg-gapshap-bg-tertiary border border-gapshap-border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 hover:border-gapshap-border-accent'
										value={formData.link}
										name='link'
										onChange={handleInputChange}
									/>
								</div>
							</div>
						</div>
						
						{/* Password Section */}
						<div className='space-y-4'>
							<h4 className='text-lg font-semibold text-white border-b border-gapshap-border pb-2'>
								Change Password
							</h4>
							
							<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
								<div className='space-y-2'>
									<label className='text-sm font-medium text-gray-300'>Current Password</label>
									<div className='relative group'>
										<MdPassword className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-primary-400 transition-colors w-5 h-5' />
										<input
											type='password'
											placeholder='Enter current password'
											className='w-full pl-12 pr-4 py-3 bg-gapshap-bg-tertiary border border-gapshap-border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 hover:border-gapshap-border-accent'
											value={formData.currentPassword}
											name='currentPassword'
											onChange={handleInputChange}
										/>
									</div>
								</div>
								
								<div className='space-y-2'>
									<label className='text-sm font-medium text-gray-300'>New Password</label>
									<div className='relative group'>
										<MdPassword className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-primary-400 transition-colors w-5 h-5' />
										<input
											type='password'
											placeholder='Enter new password'
											className='w-full pl-12 pr-4 py-3 bg-gapshap-bg-tertiary border border-gapshap-border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 hover:border-gapshap-border-accent'
											value={formData.newPassword}
											name='newPassword'
											onChange={handleInputChange}
										/>
									</div>
								</div>
							</div>
							
							<p className='text-xs text-gray-400'>
								Leave password fields empty if you don't want to change your password
							</p>
						</div>
						
						{/* Action Buttons */}
						<div className='flex gap-4 pt-4'>
							<button 
								type='button'
								className='flex-1 btn bg-transparent border-2 border-gray-600 text-gray-300 hover:bg-gray-600 hover:text-white rounded-xl py-3 font-semibold transition-all duration-200 transform hover:scale-105'
								onClick={() => document.getElementById("edit_profile_modal").close()}
							>
								Cancel
							</button>
							<button 
								type='submit'
								className='flex-1 btn bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white border-0 rounded-xl py-3 font-semibold transition-all duration-200 transform hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none'
								disabled={isUpdatingProfile}
							>
								{isUpdatingProfile ? (
									<div className='flex items-center gap-2'>
										<div className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin'></div>
										Updating...
									</div>
								) : (
									'Update Profile'
								)}
							</button>
						</div>
					</form>
				</div>
				
				<form method='dialog' className='modal-backdrop'>
					<button className='outline-none'>close</button>
				</form>
			</dialog>
		</>
	);
};

export default EditProfileModal;