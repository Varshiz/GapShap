const ProfileHeaderSkeleton = () => {
	return (
		<div className='bg-gapshap-bg-card border border-gapshap-border rounded-2xl p-6 animate-pulse'>
			{/* Navigation Header */}
			<div className='flex items-center justify-between mb-6'>
				<div className='flex items-center gap-4'>
					<div className='skeleton w-10 h-10 rounded-xl bg-gapshap-bg-tertiary'></div>
					<div className='space-y-2'>
						<div className='skeleton h-5 w-32 rounded-xl bg-gapshap-bg-tertiary'></div>
						<div className='skeleton h-4 w-20 rounded-xl bg-gapshap-bg-tertiary'></div>
					</div>
				</div>
			</div>
			
			{/* Cover Image */}
			<div className='relative mb-6'>
				<div className='skeleton h-64 w-full rounded-2xl bg-gapshap-bg-tertiary'></div>
				<div className='absolute top-4 right-4'>
					<div className='skeleton w-12 h-12 rounded-xl bg-gapshap-bg-tertiary'></div>
				</div>
			</div>
			
			{/* Avatar */}
			<div className='relative mb-6'>
				<div className='skeleton w-40 h-40 rounded-2xl bg-gapshap-bg-tertiary border-4 border-gapshap-bg-card'></div>
				<div className='absolute top-3 right-3'>
					<div className='skeleton w-10 h-10 rounded-xl bg-gapshap-bg-tertiary'></div>
				</div>
			</div>
			
			{/* Action Buttons */}
			<div className='flex justify-end mb-8'>
				<div className='flex items-center gap-4'>
					<div className='skeleton w-32 h-12 rounded-xl bg-gapshap-bg-tertiary'></div>
					<div className='skeleton w-32 h-12 rounded-xl bg-gapshap-bg-tertiary'></div>
				</div>
			</div>
			
			{/* Profile Info */}
			<div className='space-y-4 mb-8'>
				<div className='space-y-2'>
					<div className='skeleton h-6 w-40 rounded-xl bg-gapshap-bg-tertiary'></div>
					<div className='skeleton h-4 w-2/3 rounded-xl bg-gapshap-bg-tertiary'></div>
				</div>
				
				<div className='flex flex-wrap gap-3'>
					<div className='skeleton h-10 w-32 rounded-xl bg-gapshap-bg-tertiary'></div>
					<div className='skeleton h-10 w-28 rounded-xl bg-gapshap-bg-tertiary'></div>
				</div>
			</div>
			
			{/* Stats */}
			<div className='grid grid-cols-2 gap-4 mb-8'>
				<div className='skeleton h-20 w-full rounded-xl bg-gapshap-bg-tertiary'></div>
				<div className='skeleton h-20 w-full rounded-xl bg-gapshap-bg-tertiary'></div>
			</div>
			
			{/* Feed Tabs */}
			<div className='flex gap-1 p-1 bg-gapshap-bg-tertiary rounded-xl'>
				<div className='skeleton h-12 w-24 rounded-lg bg-gapshap-bg-card'></div>
				<div className='skeleton h-12 w-24 rounded-lg bg-gapshap-bg-tertiary'></div>
				<div className='skeleton h-12 w-24 rounded-lg bg-gapshap-bg-tertiary'></div>
			</div>
		</div>
	);
};

export default ProfileHeaderSkeleton;