import express from "express";
import { auth } from "../middlewares/auth.js";
import { addComment } from "../controllers/commentController.js";

const router = express.Router();

router.post("/:id/comments", auth, addComment);

export default router;
