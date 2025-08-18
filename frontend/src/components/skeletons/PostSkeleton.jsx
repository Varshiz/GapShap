const PostSkeleton = () => {
	return (
		<div className='bg-gapshap-bg-card border border-gapshap-border rounded-2xl p-6 animate-pulse'>
			{/* Header */}
			<div className='flex items-center gap-4 mb-4'>
				<div className='skeleton w-12 h-12 rounded-2xl bg-gapshap-bg-tertiary'></div>
				<div className='flex-1 space-y-2'>
					<div className='skeleton h-4 w-32 rounded-xl bg-gapshap-bg-tertiary'></div>
					<div className='skeleton h-3 w-24 rounded-xl bg-gapshap-bg-tertiary'></div>
				</div>
				<div className='skeleton w-6 h-6 rounded-lg bg-gapshap-bg-tertiary'></div>
			</div>
			
			{/* Tags */}
			<div className='flex gap-2 mb-4'>
				<div className='skeleton h-6 w-16 rounded-xl bg-gapshap-bg-tertiary'></div>
				<div className='skeleton h-6 w-20 rounded-xl bg-gapshap-bg-tertiary'></div>
			</div>
			
			{/* Content */}
			<div className='space-y-3 mb-4'>
				<div className='skeleton h-4 w-full rounded-xl bg-gapshap-bg-tertiary'></div>
				<div className='skeleton h-4 w-3/4 rounded-xl bg-gapshap-bg-tertiary'></div>
				<div className='skeleton h-4 w-1/2 rounded-xl bg-gapshap-bg-tertiary'></div>
			</div>
			
			{/* Image placeholder */}
			<div className='skeleton h-48 w-full rounded-xl bg-gapshap-bg-tertiary mb-4'></div>
			
			{/* Action bar */}
			<div className='flex items-center justify-between pt-4 border-t border-gapshap-border'>
				<div className='flex items-center gap-6'>
					<div className='flex items-center gap-2'>
						<div className='skeleton w-5 h-5 rounded bg-gapshap-bg-tertiary'></div>
						<div className='skeleton h-4 w-8 rounded bg-gapshap-bg-tertiary'></div>
					</div>
					<div className='flex items-center gap-2'>
						<div className='skeleton w-5 h-5 rounded bg-gapshap-bg-tertiary'></div>
						<div className='skeleton h-4 w-8 rounded bg-gapshap-bg-tertiary'></div>
					</div>
					<div className='flex items-center gap-2'>
						<div className='skeleton w-5 h-5 rounded bg-gapshap-bg-tertiary'></div>
						<div className='skeleton h-4 w-8 rounded bg-gapshap-bg-tertiary'></div>
					</div>
				</div>
				<div className='skeleton w-6 h-6 rounded bg-gapshap-bg-tertiary'></div>
			</div>
		</div>
	);
};

export default PostSkeleton;