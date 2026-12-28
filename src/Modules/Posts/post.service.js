import { Sequelize } from "sequelize";
import { CommentModel, PostModel, UserModel } from "../../DB/models/index.js";

export const createPost = async (req, res) => {
  try {
    const { title, content, userId } = req.body;
    const post = new PostModel({ title, content, userId });
    await post.save();

    return res.status(201).json({ message: "Post created successfully." });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const deletePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.body?.userId ?? req.headers?.userid;

    const post = await PostModel.findByPk(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found." });
    }

    if (post.userId !== Number(userId)) {
      return res
        .status(403)
        .json({ message: "You are not authorized to delete this post." });
    }

    await post.destroy();
    return res.status(200).json({ message: "Post deleted." });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getPostsDetails = async (req, res) => {
  try {
    const posts = await PostModel.findAll({
      attributes: ["id", "title"],
      include: [
        {
          model: UserModel,
          as: "user",
          attributes: ["id", "name"],
        },
        {
          model: CommentModel,
          as: "comments",
          attributes: ["id", "content"],
        },
      ],
    });

    return res.status(200).json(posts);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getPostsCommentCount = async (req, res) => {
  try {
    const posts = await PostModel.findAll({
      attributes: [
        "id",
        "title",
        [Sequelize.fn("COUNT", Sequelize.col("comments.id")), "commentCount"],
      ],
      include: [
        {
          model: CommentModel,
          as: "comments",
          attributes: [],
        },
      ],
      group: ["Post.id"],
    });

    return res.status(200).json(posts);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
