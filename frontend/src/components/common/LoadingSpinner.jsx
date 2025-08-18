const LoadingSpinner = ({ size = "md", color = "primary" }) => {
	const sizeClasses = {
		sm: "w-4 h-4",
		md: "w-6 h-6",
		lg: "w-8 h-8",
		xl: "w-12 h-12"
	};
	
	const colorClasses = {
		primary: "border-primary-500",
		secondary: "border-secondary-500",
		accent: "border-accent-500",
		white: "border-white",
		gray: "border-gray-400"
	};

	return (
		<div className={`${sizeClasses[size]} border-2 border-t-transparent rounded-full animate-spin ${colorClasses[color]}`}></div>
	);
};

export default LoadingSpinner;