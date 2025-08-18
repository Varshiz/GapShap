const RightPanelSkeleton = () => {
	return (
		<div className='bg-gapshap-bg-card border border-gapshap-border rounded-2xl p-6 animate-pulse'>
			{/* Header */}
			<div className='mb-6'>
				<div className='skeleton h-6 w-24 rounded-xl bg-gapshap-bg-tertiary mb-4'></div>
			</div>
			
			{/* Trending Topics */}
			<div className='space-y-4 mb-8'>
				<div className='skeleton h-5 w-32 rounded-xl bg-gapshap-bg-tertiary'></div>
				<div className='space-y-3'>
					<div className='skeleton h-16 w-full rounded-xl bg-gapshap-bg-tertiary'></div>
					<div className='skeleton h-16 w-full rounded-xl bg-gapshap-bg-tertiary'></div>
					<div className='skeleton h-16 w-full rounded-xl bg-gapshap-bg-tertiary'></div>
				</div>
			</div>
			
			{/* Who to Follow */}
			<div className='space-y-4 mb-8'>
				<div className='skeleton h-5 w-28 rounded-xl bg-gapshap-bg-tertiary'></div>
				<div className='space-y-3'>
					<div className='flex items-center gap-3 p-3 bg-gapshap-bg-tertiary rounded-xl'>
						<div className='skeleton w-10 h-10 rounded-xl bg-gapshap-bg'></div>
						<div className='flex-1 space-y-2'>
							<div className='skeleton h-4 w-20 rounded bg-gapshap-bg'></div>
							<div className='skeleton h-3 w-16 rounded bg-gapshap-bg'></div>
						</div>
						<div className='skeleton w-16 h-8 rounded-lg bg-gapshap-bg'></div>
					</div>
					<div className='flex items-center gap-3 p-3 bg-gapshap-bg-tertiary rounded-xl'>
						<div className='skeleton w-10 h-10 rounded-xl bg-gapshap-bg'></div>
						<div className='flex-1 space-y-2'>
							<div className='skeleton h-4 w-24 rounded bg-gapshap-bg'></div>
							<div className='skeleton h-3 w-18 rounded bg-gapshap-bg'></div>
						</div>
						<div className='skeleton w-16 h-8 rounded-lg bg-gapshap-bg'></div>
					</div>
					<div className='flex items-center gap-3 p-3 bg-gapshap-bg-tertiary rounded-xl'>
						<div className='skeleton w-10 h-10 rounded-xl bg-gapshap-bg'></div>
						<div className='flex-1 space-y-2'>
							<div className='skeleton h-4 w-22 rounded bg-gapshap-bg'></div>
							<div className='skeleton h-3 w-14 rounded bg-gapshap-bg'></div>
						</div>
						<div className='skeleton w-16 h-8 rounded-lg bg-gapshap-bg'></div>
					</div>
				</div>
			</div>
			
			{/* Community Stats */}
			<div className='space-y-4 mb-8'>
				<div className='skeleton h-5 w-32 rounded-xl bg-gapshap-bg-tertiary'></div>
				<div className='grid grid-cols-2 gap-3'>
					<div className='skeleton h-20 w-full rounded-xl bg-gapshap-bg-tertiary'></div>
					<div className='skeleton h-20 w-full rounded-xl bg-gapshap-bg-tertiary'></div>
				</div>
			</div>
			
			{/* Newsletter */}
			<div className='space-y-4'>
				<div className='skeleton h-5 w-28 rounded-xl bg-gapshap-bg-tertiary'></div>
				<div className='skeleton h-24 w-full rounded-xl bg-gapshap-bg-tertiary'></div>
			</div>
		</div>
	);
};

export default RightPanelSkeleton;