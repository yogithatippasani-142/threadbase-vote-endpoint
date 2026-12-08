
import { Router } from "express";
import prisma from "../lib/prisma.js";

const router = Router();

router.post("/:id/vote", async (req, res, next) => {
  const postId = parseInt(req.params.id, 10);
  const userId = (req as any).user.id;

  // Validate post ID
  if (isNaN(postId)) {
    return res.status(400).json({
      error: "Invalid post ID",
    });
  }

  try {
    // Check whether the post exists
    const post = await prisma.post.findUnique({
      where: { id: postId },
    });

    if (!post) {
      return res.status(404).json({
        error: "Post not found",
      });
    }

    // Create vote and increment score atomically
    const result = await prisma.$transaction([
      prisma.vote.create({
        data: {
          userId,
          postId,
        },
      }),

      prisma.post.update({
        where: { id: postId },
        data: {
          score: {
            increment: 1,
          },
        },
      }),
    ]);

    return res.status(201).json({
      message: "Vote recorded successfully",
      score: result[1].score,
    });
  } catch (error: any) {
    // User already voted
    if (error.code === "P2002") {
      return res.status(409).json({
        error: "User has already voted",
      });
    }

    // Post not found
    if (error.code === "P2025" || error.code === "P2003") {
      return res.status(404).json({
        error: "Post not found",
      });
    }

    return next(error);
  }
});

export default router;
