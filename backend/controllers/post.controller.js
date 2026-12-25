import Notification from "../models/notification.model.js";
import Post from "../models/post.model.js";
import User from "../models/user.model.js";
import { v2 as cloudinary } from "cloudinary";

export const createPost = async (req, res) => {
	try {
		const { content, code, language, tags, type, poll } = req.body;
		let { img } = req.body;
		const userId = req.user._id.toString();

		const user = await User.findById(userId);
		if (!user) return res.status(404).json({ message: "User not found" });

		if (type === "poll") {
			if (!poll || !poll.question || !Array.isArray(poll.options) || poll.options.length < 2) {
				return res.status(400).json({ error: "Poll must have a question and at least 2 options" });
			}
			if (!poll.expiresAt) {
				return res.status(400).json({ error: "Poll must have an expiration date" });
			}
			const expiresAt = new Date(poll.expiresAt);
			const now = new Date();
			const maxDuration = 365 * 24 * 60 * 60 * 1000; // 365 days in ms
			if (expiresAt - now > maxDuration) {
				return res.status(400).json({ error: "Poll duration cannot exceed 365 days" });
			}
			if (expiresAt <= now) {
				return res.status(400).json({ error: "Poll expiration must be in the future" });
			}
            poll.options = poll.options.map(opt => ({ text: typeof opt === 'string' ? opt : opt.text, votes: [] }));
		}

		if (img) {
			const uploadedResponse = await cloudinary.uploader.upload(img);
			img = uploadedResponse.secure_url;
		}

		const newPost = new Post({
			user: userId,
			type: type || "regular",
			content,
			code,
			language,
			tags,
			img,
			poll: type === "poll" ? poll : undefined,
		});

		await newPost.save();
		res.status(201).json(newPost);
	} catch (error) {
		res.status(500).json({ error: "Internal server error" });
		console.log("Error in createPost controller: ", error);
	}
};

export const deletePost = async (req, res) => {
	try {
		const post = await Post.findById(req.params.id);
		if (!post) {
			return res.status(404).json({ error: "Post not found" });
		}

		if (post.user.toString() !== req.user._id.toString()) {
			return res.status(401).json({ error: "You are not authorized to delete this post" });
		}

		if (post.img) {
			const imgId = post.img.split("/").pop().split(".")[0];//link=https://res.cloudinary.com/cognavi-beta/image/upload/v1757356511/student/65b0f855cdb8834e3895ee2c/resume/65b0f855cdb8834e3895ee2c68bf21ddf928c229eeb16e21.pdf
			await cloudinary.uploader.destroy(imgId);
		}

		await Post.findByIdAndDelete(req.params.id);

		res.status(200).json({ message: "Post deleted successfully" });
	} catch (error) {
		console.log("Error in deletePost controller: ", error);
		res.status(500).json({ error: "Internal server error" });
	}
};

export const commentOnPost = async (req, res) => {
	try {
		const { content, text } = req.body;
		const postId = req.params.id;
		const userId = req.user._id;
		const commentText = (content ?? text ?? "").trim();

		if (!commentText) {
			return res.status(400).json({ error: "Comment text is required" });
		}
		const post = await Post.findById(postId);

		if (!post) {
			return res.status(404).json({ error: "Post not found" });
		}

		const comment = { user: userId, text: commentText };
		// Optionally, you can extend the comment schema to support code/language in the future

		post.comments.push(comment);
		await post.save();

		res.status(200).json(post);
	} catch (error) {
		console.log("Error in commentOnPost controller: ", error);
		res.status(500).json({ error: "Internal server error" });
	}
};

export const likeUnlikePost = async (req, res) => {
	try {
		const userId = req.user._id;
		const { id: postId } = req.params;

		const post = await Post.findById(postId);

		if (!post) {
			return res.status(404).json({ error: "Post not found" });
		}

		const userLikedPost = post.likes.includes(userId);

		if (userLikedPost) {
			// Unlike post
			await Post.updateOne({ _id: postId }, { $pull: { likes: userId } });
			await User.updateOne({ _id: userId }, { $pull: { likedPosts: postId } });

			const updatedLikes = post.likes.filter((id) => id.toString() !== userId.toString());
			res.status(200).json(updatedLikes);
		} else {
			// Like post
			post.likes.push(userId);
			await User.updateOne({ _id: userId }, { $push: { likedPosts: postId } });
			await post.save();

			if (post.user.toString() !== userId.toString()) {
				const notification = new Notification({
					from: userId,
					to: post.user,
					type: "like",
				});
				await notification.save();
			}

			const updatedLikes = post.likes;
			res.status(200).json(updatedLikes);
		}
	} catch (error) {
		console.log("Error in likeUnlikePost controller: ", error);
		res.status(500).json({ error: "Internal server error" });
	}
};

export const getAllPosts = async (req, res) => {
	try {
		const posts = await Post.find()
			.sort({ createdAt: -1 })
			.populate({
				path: "user",
				select: "-password",
			})
			.populate({
				path: "comments.user",
				select: "-password",
			});

		if (posts.length === 0) {
			return res.status(200).json([]);
		}

		res.status(200).json(posts);
	} catch (error) {
		console.log("Error in getAllPosts controller: ", error);
		res.status(500).json({ error: "Internal server error" });
	}
};

export const getLikedPosts = async (req, res) => {
	const userId = req.params.id;

	try {
		const user = await User.findById(userId);
		if (!user) return res.status(404).json({ error: "User not found" });

		const likedPosts = await Post.find({ _id: { $in: user.likedPosts } })
			.populate({
				path: "user",
				select: "-password",
			})
			.populate({
				path: "comments.user",
				select: "-password",
			});

		res.status(200).json(likedPosts);
	} catch (error) {
		console.log("Error in getLikedPosts controller: ", error);
		res.status(500).json({ error: "Internal server error" });
	}
};

export const getFollowingPosts = async (req, res) => {
	try {
		const userId = req.user._id;
		const user = await User.findById(userId);
		if (!user) return res.status(404).json({ error: "User not found" });

		const following = user.following;

		const feedPosts = await Post.find({ user: { $in: following } })
			.sort({ createdAt: -1 })
			.populate({
				path: "user",
				select: "-password",
			})
			.populate({
				path: "comments.user",
				select: "-password",
			});

		res.status(200).json(feedPosts);
	} catch (error) {
		console.log("Error in getFollowingPosts controller: ", error);
		res.status(500).json({ error: "Internal server error" });
	}
};

export const getUserPosts = async (req, res) => {
	try {
		const { username } = req.params;

		const user = await User.findOne({ username });
		if (!user) return res.status(404).json({ error: "User not found" });

		const posts = await Post.find({ user: user._id })
			.sort({ createdAt: -1 })
			.populate({
				path: "user",
				select: "-password",
			})
			.populate({
				path: "comments.user",
				select: "-password",
			});

		res.status(200).json(posts);
	} catch (error) {
		console.log("Error in getUserPosts controller: ", error);
		res.status(500).json({ error: "Internal server error" });
	}
};

export const voteOnPoll = async (req, res) => {
	try {
		const { id } = req.params;
		const { optionIdx } = req.body;
		const userId = req.user._id;
		const post = await Post.findById(id);
		if (!post || post.type !== "poll" || !post.poll) {
			return res.status(404).json({ error: "Poll not found" });
		}
		if (new Date(post.poll.expiresAt) < new Date()) {
			return res.status(400).json({ error: "Poll has expired" });
		}
		// Prevent double voting
		const alreadyVoted = post.poll.options.some(opt => opt.votes.some(v => v.toString() === userId.toString()));
		if (alreadyVoted) {
			return res.status(400).json({ error: "You have already voted in this poll" });
		}
		if (typeof optionIdx !== "number" || optionIdx < 0 || optionIdx >= post.poll.options.length) {
			return res.status(400).json({ error: "Invalid poll option" });
		}
		post.poll.options[optionIdx].votes.push(userId);
		await post.save();
		res.status(200).json({ options: post.poll.options });
	} catch (error) {
		console.log("Error in voteOnPoll controller: ", error);
		res.status(500).json({ error: "Internal server error" });
	}
};

export const getPostsByTag = async (req, res) => {
	try {
		const { tag } = req.params;
		const posts = await Post.find({ tags: tag })
			.sort({ createdAt: -1 })
			.populate({ path: "user", select: "-password" })
			.populate({ path: "comments.user", select: "-password" });
		res.status(200).json(posts);
	} catch (error) {
		console.log("Error in getPostsByTag controller: ", error);
		res.status(500).json({ error: "Internal server error" });
	}
};

export const getPostsByTags = async (req, res) => {
	try {
		const { tags } = req.body;
		if (!Array.isArray(tags) || tags.length === 0) {
			return res.status(400).json({ error: "Tags array required" });
		}
		const posts = await Post.find({ tags: { $in: tags } })
			.sort({ createdAt: -1 })
			.populate({ path: "user", select: "-password" })
			.populate({ path: "comments.user", select: "-password" });
		res.status(200).json(posts);
	} catch (error) {
		console.log("Error in getPostsByTags controller: ", error);
		res.status(500).json({ error: "Internal server error" });
	}
};