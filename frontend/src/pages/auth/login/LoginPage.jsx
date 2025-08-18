import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import XSvg from "../../../components/svgs/X";

import { MdOutlineMail } from "react-icons/md";
import { MdPassword } from "react-icons/md";
import { FaArrowRight } from "react-icons/fa";

import { useMutation } from "@tanstack/react-query";
import { useAuth } from "../../../context/AuthContext";

const LoginPage = () => {
    const [formData, setFormData] = useState({
		username: "",
		password: "",
	});
    const navigate = useNavigate();
    const { login } = useAuth();

	const {
		mutate: loginMutation,
		isPending,
		isError,
		error,
    } = useMutation({
        mutationFn: async ({ username, password }) => {
            const result = await login(username, password);
            if (!result.success) {
                throw new Error(result.error || "Login failed");
            }
            return result;
        },
        onSuccess: () => {
            navigate("/", { replace: true });
        },
    });

	const handleSubmit = (e) => {
		e.preventDefault();
		loginMutation(formData);
	};

	const handleInputChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	return (
		<div className="min-h-screen bg-gapshap-bg flex">
			{/* Left Side - Logo and Branding */}
			<div className="flex-1 hidden lg:flex items-center justify-center bg-gradient-to-br from-primary-600/20 to-secondary-600/20 backdrop-blur-sm">
				<div className="text-center space-y-8 animate-fade-in">
					{/* <div className="relative">
						<XSvg className="w-32 h-32 fill-white drop-shadow-2xl" />
						<div className="absolute -top-2 -right-2 w-4 h-4 bg-green-400 rounded-full animate-pulse border-2 border-white"></div>
					</div> */}
					<div className="space-y-4">
						<h2 className="text-5xl font-bold bg-gradient-to-r from-primary-300 to-secondary-300 bg-clip-text text-transparent">
							Welcome Back
						</h2>
						<p className="text-xl text-gray-300 max-w-md">
							Connect with developers, share your ideas, and build amazing things together
						</p>
					</div>
					<div className="flex items-center justify-center space-x-4 text-gray-400">
						<div className="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></div>
						<div className="w-2 h-2 bg-secondary-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
						<div className="w-2 h-2 bg-accent-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
					</div>
				</div>
			</div>

			{/* Right Side - Login Form */}
			<div className="flex-1 flex flex-col justify-center items-center p-8">
				<div className="w-full max-w-md space-y-8 animate-slide-in-right">
					{/* Mobile Logo */}
					<div className="lg:hidden text-center mb-8">
						<XSvg className="w-20 h-20 fill-white mx-auto mb-4" />
						<h1 className="text-3xl font-bold text-white">GapShap</h1>
					</div>

					{/* Form Container */}
					<div className="bg-gapshap-bg-card border border-gapshap-border rounded-2xl p-8 shadow-card-hover hover:shadow-card-hover transition-all duration-300">
						<div className="text-center mb-8">
							<h1 className="text-3xl font-bold text-white mb-2">Let's go.</h1>
							<p className="text-gray-400">Sign in to your account</p>
						</div>

						<form className="space-y-6" onSubmit={handleSubmit}>
							{/* Username Field */}
							<div className="space-y-2">
								<label className="block text-sm font-medium text-gray-300">
									Username
								</label>
								<div className="relative group">
									<div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
										<MdOutlineMail className="h-5 w-5 text-gray-400 group-focus-within:text-primary-400 transition-colors" />
									</div>
									<input
										type="text"
										className="w-full pl-12 pr-4 py-4 bg-gapshap-bg-tertiary border border-gapshap-border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 hover:border-gapshap-border-accent"
										placeholder="Enter your username"
										name="username"
										onChange={handleInputChange}
										value={formData.username}
										required
									/>
								</div>
							</div>

							{/* Password Field */}
							<div className="space-y-2">
								<label className="block text-sm font-medium text-gray-300">
									Password
								</label>
								<div className="relative group">
									<div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
										<MdPassword className="h-5 w-5 text-gray-400 group-focus-within:text-primary-400 transition-colors" />
									</div>
									<input
										type="password"
										className="w-full pl-12 pr-4 py-4 bg-gapshap-bg-tertiary border border-gapshap-border rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 hover:border-gapshap-border-accent"
										placeholder="Enter your password"
										name="password"
										onChange={handleInputChange}
										value={formData.password}
										required
									/>
								</div>
							</div>

							{/* Error Message */}
							{isError && (
								<div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-red-400 text-sm animate-fade-in">
									{error.message}
								</div>
							)}

							{/* Submit Button */}
							<button 
								type="submit"
								disabled={isPending}
								className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
							>
								{isPending ? (
									<>
										<div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
										<span>Signing in...</span>
									</>
								) : (
									<>
										<span>Sign In</span>
										<FaArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
									</>
								)}
							</button>
						</form>

						{/* Divider */}
						<div className="relative my-8">
							<div className="absolute inset-0 flex items-center">
								<div className="w-full border-t border-gapshap-border"></div>
							</div>
							<div className="relative flex justify-center text-sm">
								<span className="px-2 bg-gapshap-bg-card text-gray-400">New to GapShap?</span>
							</div>
						</div>

						{/* Sign Up Link */}
						<div className="text-center">
							<Link to="/signup">
								<button className="w-full bg-transparent border-2 border-primary-500 text-primary-400 hover:bg-primary-500 hover:text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg">
									Create Account
								</button>
							</Link>
						</div>
					</div>

					{/* Footer */}
					<div className="text-center text-gray-500 text-sm">
						<p>By signing in, you agree to our Terms of Service and Privacy Policy</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default LoginPage;