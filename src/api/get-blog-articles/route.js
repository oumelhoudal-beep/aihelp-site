async function handler({ category, search, featured, limit = 10, offset = 0 }) {
  try {
    let whereConditions = ["published = true"];
    let queryParams = [];
    let paramIndex = 1;

    if (category) {
      whereConditions.push(`category = $${paramIndex}`);
      queryParams.push(category);
      paramIndex++;
    }

    if (search) {
      whereConditions.push(`(
        LOWER(title) LIKE LOWER($${paramIndex}) 
        OR LOWER(content) LIKE LOWER($${paramIndex + 1})
        OR LOWER(excerpt) LIKE LOWER($${paramIndex + 2})
        OR $${paramIndex + 3} = ANY(tags)
      )`);
      const searchTerm = `%${search}%`;
      queryParams.push(searchTerm, searchTerm, searchTerm, search);
      paramIndex += 4;
    }

    if (featured !== undefined) {
      whereConditions.push(`featured = $${paramIndex}`);
      queryParams.push(featured);
      paramIndex++;
    }

    const whereClause =
      whereConditions.length > 0
        ? `WHERE ${whereConditions.join(" AND ")}`
        : "";

    const articlesQuery = `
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
      ${whereClause}
      ORDER BY featured DESC, published_at DESC
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `;

    const countQuery = `
      SELECT COUNT(*) as total
      FROM blog_articles 
      ${whereClause}
    `;

    const categoriesQuery = `
      SELECT DISTINCT category, COUNT(*) as count
      FROM blog_articles 
      WHERE published = true
      GROUP BY category
      ORDER BY category
    `;

    queryParams.push(limit, offset);

    const [articlesResult, countResult, categoriesResult] =
      await sql.transaction([
        sql(articlesQuery, queryParams),
        sql(countQuery, queryParams.slice(0, -2)),
        sql(categoriesQuery, []),
      ]);

    const articles = articlesResult.map((article) => ({
      ...article,
      tags: article.tags || [],
      created_at: article.created_at?.toISOString(),
      updated_at: article.updated_at?.toISOString(),
      published_at: article.published_at?.toISOString(),
    }));

    const total = parseInt(countResult[0].total);

    const categories = categoriesResult.map((cat) => ({
      name: cat.category,
      count: parseInt(cat.count),
    }));

    return {
      articles,
      total,
      categories,
      pagination: {
        limit,
        offset,
        hasMore: offset + limit < total,
        totalPages: Math.ceil(total / limit),
        currentPage: Math.floor(offset / limit) + 1,
      },
    };
  } catch (error) {
    console.error("Error fetching blog articles:", error);
    return {
      error: "Failed to fetch blog articles",
      articles: [],
      total: 0,
      categories: [],
    };
  }
}
export async function POST(request) {
  return handler(await request.json());
}