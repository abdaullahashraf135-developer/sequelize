import express from "express";
import { connectDB, syncDB } from "./DB/connection.db.js";
import "./DB/models/index.js";
import userRouter from "./Modules/Users/user.controller.js";
import postRouter from "./Modules/Posts/post.controller.js";
import commentRouter from "./Modules/Comments/comment.controller.js";

const bootstrap = async () => {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json());

  await connectDB();
  await syncDB();

  app.use("/users", userRouter);
  app.use("/user", userRouter);
  app.use("/posts", postRouter);
  app.use("/comments", commentRouter);

  app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
  });

  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
};

export default bootstrap;
