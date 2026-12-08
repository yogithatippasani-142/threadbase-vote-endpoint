import express from "express";
import postsRouter from "./routes/posts.js";

const app = express();

app.use(express.json());

// Stub authentication
app.use((req, res, next) => {
  (req as any).user = { id: 1 };
  next();
});

app.use("/posts", postsRouter);

export default app;