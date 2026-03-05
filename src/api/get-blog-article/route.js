async function handler({ slug, id, incrementView = true }) {
  try {
    if (!slug && !id) {
      return {
        error: "Either slug or id is required",
        status: 400,
      };
    }

    let article = null;
    let articleQuery = "";
    let articleParams = [];

    if (slug) {
      articleQuery = `
        SELECT 
          id,
          title,
          slug,
          excerpt,
          content,
          category,
          author_name,
          author_id,
          featured,
          published,
          views_count,
          likes_count,
          read_time_minutes,
          image_url,
          tags,
          meta_description,
          meta_keywords,
          created_at,
          updated_at,
          published_at
        FROM blog_articles 
        WHERE slug = $1 AND published = true
      `;
      articleParams = [slug];
    } else {
      articleQuery = `
        SELECT 
          id,
          title,
          slug,
          excerpt,
          content,
          category,
          author_name,
          author_id,
          featured,
          published,
          views_count,
          likes_count,
          read_time_minutes,
          image_url,
          tags,
          meta_description,
          meta_keywords,
          created_at,
          updated_at,
          published_at
        FROM blog_articles 
        WHERE id = $1 AND published = true
      `;
      articleParams = [id];
    }

    const articleResult = await sql(articleQuery, articleParams);

    if (articleResult.length === 0) {
      return {
        error: "Article not found",
        status: 404,
      };
    }

    article = articleResult[0];

    if (incrementView) {
      await sql(
        "UPDATE blog_articles SET views_count = views_count + 1 WHERE id = $1",
        [article.id]
      );
      article.views_count = (article.views_count || 0) + 1;
    }

    const commentsQuery = `
      WITH RECURSIVE comment_tree AS (
        SELECT 
          id,
          article_id,
          user_id,
          author_name,
          author_email,
          content,
          approved,
          parent_id,
          created_at,
          updated_at,
          0 as level
        FROM blog_comments 
        WHERE article_id = $1 AND parent_id IS NULL AND approved = true
        
        UNION ALL
        
        SELECT 
          c.id,
          c.article_id,
          c.user_id,
          c.author_name,
          c.author_email,
          c.content,
          c.approved,
          c.parent_id,
          c.created_at,
          c.updated_at,
          ct.level + 1
        FROM blog_comments c
        INNER JOIN comment_tree ct ON c.parent_id = ct.id
        WHERE c.approved = true
      )
      SELECT * FROM comment_tree 
      ORDER BY level, created_at ASC
    `;

    const relatedQuery = `
      SELECT 
        id,
        title,
        slug,
        excerpt,
        category,
        author_name,
        featured,
        views_count,
        likes_count,
        read_time_minutes,
        image_url,
        tags,
        created_at,
        published_at
      FROM blog_articles 
      WHERE published = true 
        AND id != $1 
        AND (
          category = $2 
          OR tags && $3
        )
      ORDER BY 
        CASE WHEN category = $2 THEN 1 ELSE 2 END,
        published_at DESC
      LIMIT 5
    `;

    const nextQuery = `
      SELECT id, title, slug, image_url
      FROM blog_articles 
      WHERE published = true 
        AND published_at > $1
      ORDER BY published_at ASC
      LIMIT 1
    `;

    const previousQuery = `
      SELECT id, title, slug, image_url
      FROM blog_articles 
      WHERE published = true 
        AND published_at < $1
      ORDER BY published_at DESC
      LIMIT 1
    `;

    const [commentsResult, relatedResult, nextResult, previousResult] =
      await sql.transaction([
        sql(commentsQuery, [article.id]),
        sql(relatedQuery, [article.id, article.category, article.tags || []]),
        sql(nextQuery, [article.published_at]),
        sql(previousQuery, [article.published_at]),
      ]);

    const buildCommentTree = (comments, parentId = null) => {
      return comments
        .filter((comment) => comment.parent_id === parentId)
        .map((comment) => ({
          ...comment,
          created_at: comment.created_at?.toISOString(),
          updated_at: comment.updated_at?.toISOString(),
          replies: buildCommentTree(comments, comment.id),
        }));
    };

    const comments = buildCommentTree(commentsResult);

    const relatedArticles = relatedResult.map((related) => ({
      ...related,
      tags: related.tags || [],
      created_at: related.created_at?.toISOString(),
      published_at: related.published_at?.toISOString(),
    }));

    const nextArticle = nextResult.length > 0 ? nextResult[0] : null;
    const previousArticle =
      previousResult.length > 0 ? previousResult[0] : null;

    return {
      article: {
        ...article,
        tags: article.tags || [],
        created_at: article.created_at?.toISOString(),
        updated_at: article.updated_at?.toISOString(),
        published_at: article.published_at?.toISOString(),
      },
      comments,
      relatedArticles,
      nextArticle,
      previousArticle,
      commentsCount: commentsResult.length,
      status: 200,
    };
  } catch (error) {
    console.error("Error fetching blog article:", error);
    return {
      error: "Failed to fetch blog article",
      status: 500,
    };
  }
}
export async function POST(request) {
  return handler(await request.json());
}