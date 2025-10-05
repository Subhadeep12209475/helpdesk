import Comment from "../models/Comment.js";

export const addComment = async (req, res) => {
  try {
    const comment = await Comment.create({
      ticket: req.params.id,
      author: req.user._id,
      message: req.body.message
    });
    res.status(201).json(comment);
  } catch (err) {
    res.status(400).json({ error: { code: "FIELD_REQUIRED", message: err.message } });
  }
};
