import express from "express";
import { protectRoute } from "../middleware/protectRoute.js";
import { followUnfollowUser, getSuggestedUsers, getUserProfile, updateUser, followTag, unfollowTag, getFollowedTags } from "../controllers/user.controller.js";

const router = express.Router();

router.get("/profile/:username", protectRoute, getUserProfile);
router.get("/suggested", protectRoute, getSuggestedUsers);
router.post("/follow/:id", protectRoute, followUnfollowUser);
router.post("/update", protectRoute, updateUser);
router.post("/follow-tag", protectRoute, followTag);
router.post("/unfollow-tag", protectRoute, unfollowTag);
router.get("/followed-tags", protectRoute, getFollowedTags);

export default router;