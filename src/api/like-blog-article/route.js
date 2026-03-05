async function handler({ articleId, action = "toggle" }) {
  const session = getSession();

  if (!articleId) {
    return {
      success: false,
      error: "Article ID is required",
      status: 400,
    };
  }

  const userId = session?.user?.id || null;
  const ipAddress = "127.0.0.1"; // In production, this would come from request headers

  try {
    const articleCheck = await sql`
      SELECT id, title, likes_count FROM blog_articles 
      WHERE id = ${articleId} AND published = true
    `;

    if (articleCheck.length === 0) {
      return {
        success: false,
        error: "Article not found or not published",
        status: 404,
      };
    }

    const article = articleCheck[0];
    let currentLikesCount = article.likes_count || 0;

    let existingLike;
    if (userId) {
      existingLike = await sql`
        SELECT id FROM blog_likes 
        WHERE article_id = ${articleId} AND user_id = ${userId}
      `;
    } else {
      existingLike = await sql`
        SELECT id FROM blog_likes 
        WHERE article_id = ${articleId} AND ip_address = ${ipAddress} AND user_id IS NULL
      `;
    }

    const isCurrentlyLiked = existingLike.length > 0;
    let shouldLike;

    if (action === "like") {
      shouldLike = true;
    } else if (action === "unlike") {
      shouldLike = false;
    } else {
      shouldLike = !isCurrentlyLiked;
    }

    if (shouldLike && isCurrentlyLiked) {
      return {
        success: true,
        liked: true,
        likesCount: currentLikesCount,
        message: "Already liked this article",
        status: 200,
      };
    }

    if (!shouldLike && !isCurrentlyLiked) {
      return {
        success: true,
        liked: false,
        likesCount: currentLikesCount,
        message: "Article not liked yet",
        status: 200,
      };
    }

    if (shouldLike) {
      await sql`
        INSERT INTO blog_likes (article_id, user_id, ip_address, created_at)
        VALUES (${articleId}, ${userId}, ${ipAddress}, NOW())
      `;

      const updatedArticle = await sql`
        UPDATE blog_articles 
        SET likes_count = likes_count + 1 
        WHERE id = ${articleId}
        RETURNING likes_count
      `;

      currentLikesCount = updatedArticle[0].likes_count;

      return {
        success: true,
        liked: true,
        likesCount: currentLikesCount,
        message: "Article liked successfully",
        status: 200,
      };
    } else {
      if (userId) {
        await sql`
          DELETE FROM blog_likes 
          WHERE article_id = ${articleId} AND user_id = ${userId}
        `;
      } else {
        await sql`
          DELETE FROM blog_likes 
          WHERE article_id = ${articleId} AND ip_address = ${ipAddress} AND user_id IS NULL
        `;
      }

      const updatedArticle = await sql`
        UPDATE blog_articles 
        SET likes_count = GREATEST(likes_count - 1, 0)
        WHERE id = ${articleId}
        RETURNING likes_count
      `;

      currentLikesCount = updatedArticle[0].likes_count;

      return {
        success: true,
        liked: false,
        likesCount: currentLikesCount,
        message: "Article unliked successfully",
        status: 200,
      };
    }
  } catch (error) {
    console.error("Error handling article like:", error);
    return {
      success: false,
      error: "Failed to process like action. Please try again.",
      status: 500,
    };
  }
}
export async function POST(request) {
  return handler(await request.json());
}