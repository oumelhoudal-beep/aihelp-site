async function handler({
  articleId,
  content,
  authorName,
  authorEmail,
  parentId,
}) {
  const session = getSession();

  if (!articleId || !content || !authorName) {
    return {
      success: false,
      error: "Article ID, content, and author name are required",
      status: 400,
    };
  }

  if (content.length < 10) {
    return {
      success: false,
      error: "Comment must be at least 10 characters long",
      status: 400,
    };
  }

  if (content.length > 2000) {
    return {
      success: false,
      error: "Comment cannot exceed 2000 characters",
      status: 400,
    };
  }

  if (authorName.length > 200) {
    return {
      success: false,
      error: "Author name cannot exceed 200 characters",
      status: 400,
    };
  }

  if (authorEmail && authorEmail.length > 255) {
    return {
      success: false,
      error: "Email cannot exceed 255 characters",
      status: 400,
    };
  }

  try {
    const articleCheck = await sql`
      SELECT id, title FROM blog_articles 
      WHERE id = ${articleId} AND published = true
    `;

    if (articleCheck.length === 0) {
      return {
        success: false,
        error: "Article not found or not published",
        status: 404,
      };
    }

    if (parentId) {
      const parentCheck = await sql`
        SELECT id FROM blog_comments 
        WHERE id = ${parentId} AND article_id = ${articleId}
      `;

      if (parentCheck.length === 0) {
        return {
          success: false,
          error: "Parent comment not found",
          status: 404,
        };
      }
    }

    const cleanContent = content
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
      .replace(/<[^>]*>/g, "")
      .trim();

    if (cleanContent.length < 10) {
      return {
        success: false,
        error: "Comment content is too short after cleaning",
        status: 400,
      };
    }

    const duplicateCheck = await sql`
      SELECT id FROM blog_comments 
      WHERE article_id = ${articleId} 
        AND content = ${cleanContent}
        AND author_name = ${authorName}
        AND created_at > NOW() - INTERVAL '5 minutes'
    `;

    if (duplicateCheck.length > 0) {
      return {
        success: false,
        error: "Duplicate comment detected. Please wait before posting again.",
        status: 429,
      };
    }

    const userId = session?.user?.id || null;

    const newComment = await sql`
      INSERT INTO blog_comments (
        article_id,
        user_id,
        author_name,
        author_email,
        content,
        parent_id,
        approved,
        created_at,
        updated_at
      ) VALUES (
        ${articleId},
        ${userId},
        ${authorName},
        ${authorEmail || null},
        ${cleanContent},
        ${parentId || null},
        false,
        NOW(),
        NOW()
      )
      RETURNING id, article_id, user_id, author_name, author_email, content, parent_id, approved, created_at, updated_at
    `;

    const comment = newComment[0];

    try {
      await fetch("/integrations/chat-gpt/conversationgpt4", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content:
                "You are a notification system. Generate a brief admin notification about a new blog comment.",
            },
            {
              role: "user",
              content: `New comment on article "${
                articleCheck[0].title
              }" by ${authorName}. Content: "${cleanContent.substring(0, 100)}${
                cleanContent.length > 100 ? "..." : ""
              }"`,
            },
          ],
        }),
      });
    } catch (notificationError) {
      console.error("Failed to send admin notification:", notificationError);
    }

    return {
      success: true,
      comment: {
        id: comment.id,
        articleId: comment.article_id,
        userId: comment.user_id,
        authorName: comment.author_name,
        authorEmail: comment.author_email,
        content: comment.content,
        parentId: comment.parent_id,
        approved: comment.approved,
        createdAt: comment.created_at?.toISOString(),
        updatedAt: comment.updated_at?.toISOString(),
      },
      message: "Comment submitted successfully and is pending approval",
      status: 201,
    };
  } catch (error) {
    console.error("Error adding blog comment:", error);
    return {
      success: false,
      error: "Failed to add comment. Please try again.",
      status: 500,
    };
  }
}
export async function POST(request) {
  return handler(await request.json());
}