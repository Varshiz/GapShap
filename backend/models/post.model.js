import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
	{
		user: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
		},
		type: {
			type: String,
			enum: ["regular", "poll"],
			default: "regular",
		},
		content: {
			type: String, // Markdown content
		},
		code: {
			type: String, // Optional code snippet
		},
		language: {
			type: String, // Programming language for syntax highlighting
		},
		tags: [
			{
				type: String, // Tags like 'javascript', 'react', etc.
			}
		],
		img: {
			type: String,
		},
		poll: {
			question: { type: String },
			options: [
				{
					text: String,
					votes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
				},
			],
			expiresAt: { type: Date },
		},
		likes: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "User",
			},
		],
		comments: [
			{
				text: {
					type: String,
					required: true,
				},
				user: {
					type: mongoose.Schema.Types.ObjectId,
					ref: "User",
					required: true,
				},
			},
		],
	},
	{ timestamps: true }
);

const Post = mongoose.model("Post", postSchema);

export default Post;