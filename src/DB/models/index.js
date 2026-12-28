import { UserModel } from "./user.model.js";
import { PostModel } from "./post.model.js";
import { CommentModel } from "./comment.model.js";

// User <-> Post
UserModel.hasMany(PostModel, {
  foreignKey: "userId",
  as: "posts",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
PostModel.belongsTo(UserModel, {
  foreignKey: "userId",
  as: "user",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

// Post <-> Comment
PostModel.hasMany(CommentModel, {
  foreignKey: "postId",
  as: "comments",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
CommentModel.belongsTo(PostModel, {
  foreignKey: "postId",
  as: "post",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

// User <-> Comment
UserModel.hasMany(CommentModel, {
  foreignKey: "userId",
  as: "comments",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});
CommentModel.belongsTo(UserModel, {
  foreignKey: "userId",
  as: "user",
  onDelete: "CASCADE",
  onUpdate: "CASCADE",
});

export { UserModel, PostModel, CommentModel };
