"use client";
import React from "react";

function MainComponent() {
  const [selectedCategory, setSelectedCategory] = React.useState("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [showComments, setShowComments] = React.useState({});
  const [articles, setArticles] = React.useState([]);
  const [categories, setCategories] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");
  const [totalArticles, setTotalArticles] = React.useState(0);
  const [pagination, setPagination] = React.useState({});
  const [featuredArticles, setFeaturedArticles] = React.useState([]);

  const loadArticles = React.useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/get-blog-articles", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          category: selectedCategory === "all" ? null : selectedCategory,
          search: searchQuery || null,
          limit: 20,
          offset: 0,
        }),
      });

      const data = await response.json();

      if (data.error) {
        setError(data.error);
      } else {
        setArticles(data.articles || []);
        setTotalArticles(data.total || 0);
        setPagination(data.pagination || {});

        const allCategories = [
          {
            id: "all",
            name: "جميع المقالات",
            icon: "fas fa-th-large",
            count: data.total,
          },
          ...data.categories.map((cat) => ({
            id: cat.name,
            name: getCategoryDisplayName(cat.name),
            icon: getCategoryIcon(cat.name),
            count: cat.count,
          })),
        ];
        setCategories(allCategories);

        setFeaturedArticles(
          data.articles.filter((article) => article.featured).slice(0, 3)
        );
      }
    } catch (err) {
      console.error("Error loading articles:", err);
      setError("فشل في تحميل المقالات");
    } finally {
      setLoading(false);
    }
  }, [selectedCategory, searchQuery]);

  const getCategoryDisplayName = (category) => {
    const categoryNames = {
      educational: "مقالات تعليمية",
      technical: "مقالات تقنية",
      success: "قصص نجاح",
      news: "أخبار ومستجدات",
    };
    return categoryNames[category] || category;
  };

  const getCategoryIcon = (category) => {
    const categoryIcons = {
      educational: "fas fa-graduation-cap",
      technical: "fas fa-cogs",
      success: "fas fa-trophy",
      news: "fas fa-newspaper",
    };
    return categoryIcons[category] || "fas fa-file-alt";
  };

  const getCategoryColor = (category) => {
    const categoryColors = {
      educational: "bg-green-100 text-green-800",
      technical: "bg-blue-100 text-blue-800",
      success: "bg-purple-100 text-purple-800",
      news: "bg-orange-100 text-orange-800",
    };
    return categoryColors[category] || "bg-gray-100 text-gray-800";
  };

  const handleLikeArticle = async (articleId) => {
    try {
      const response = await fetch("/api/like-blog-article", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          articleId: articleId,
          action: "toggle",
        }),
      });

      const data = await response.json();

      if (data.success) {
        setArticles((prev) =>
          prev.map((article) =>
            article.id === articleId
              ? { ...article, likes_count: data.likesCount }
              : article
          )
        );

        setFeaturedArticles((prev) =>
          prev.map((article) =>
            article.id === articleId
              ? { ...article, likes_count: data.likesCount }
              : article
          )
        );
      }
    } catch (err) {
      console.error("Error liking article:", err);
    }
  };

  const handleAddComment = async (
    articleId,
    content,
    authorName,
    authorEmail = ""
  ) => {
    try {
      const response = await fetch("/api/add-blog-comment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          articleId,
          content,
          authorName,
          authorEmail,
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert("تم إضافة تعليقك بنجاح وهو في انتظار الموافقة");
        setShowComments((prev) => ({ ...prev, [articleId]: false }));
      } else {
        alert(data.error || "فشل في إضافة التعليق");
      }
    } catch (err) {
      console.error("Error adding comment:", err);
      alert("فشل في إضافة التعليق");
    }
  };

  React.useEffect(() => {
    loadArticles();
  }, [loadArticles]);

  React.useEffect(() => {
    const timeoutId = setTimeout(() => {
      loadArticles();
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const toggleComments = (articleId) => {
    setShowComments((prev) => ({
      ...prev,
      [articleId]: !prev[articleId],
    }));
  };

  const shareArticle = (article, platform) => {
    const url = `${window.location.origin}/blog/${article.slug}`;
    const text = article.title;

    let shareUrl = "";
    switch (platform) {
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
          text
        )}&url=${encodeURIComponent(url)}`;
        break;
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          url
        )}`;
        break;
      case "linkedin":
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
          url
        )}`;
        break;
      case "whatsapp":
        shareUrl = `https://wa.me/?text=${encodeURIComponent(
          text + " " + url
        )}`;
        break;
    }

    if (shareUrl) {
      window.open(shareUrl, "_blank", "width=600,height=400");
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("ar-SA", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));

    if (diffInHours < 1) return "منذ أقل من ساعة";
    if (diffInHours < 24) return `منذ ${diffInHours} ساعة`;
    if (diffInHours < 48) return "منذ يوم واحد";
    return `منذ ${Math.floor(diffInHours / 24)} أيام`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <a href="/" className="flex items-center">
                <i className="fas fa-robot text-2xl text-blue-600 mr-2"></i>
                <span className="text-xl font-bold text-gray-800">
                  معالج الذكاء الاصطناعي
                </span>
              </a>
            </div>
            <nav className="hidden md:flex space-x-8 space-x-reverse">
              <a
                href="/"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                الرئيسية
              </a>
              <a
                href="/ai-processor"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                المعالج الذكي
              </a>
              <a href="/blog" className="text-blue-600 font-semibold">
                المدونة
              </a>
              <a
                href="/publish-app"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                نشر التطبيق
              </a>
              <a
                href="/account/signin"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                تسجيل الدخول
              </a>
            </nav>
          </div>
        </div>
      </header>

      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            مدونة معالج الذكاء الاصطناعي
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            اكتشف أحدث المقالات والنصائح حول تقنيات معالجة الفيديو والـ PDF
            والذكاء الاصطناعي
          </p>

          <div className="max-w-2xl mx-auto relative">
            <input
              type="text"
              placeholder="ابحث في المقالات..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 rounded-lg text-gray-800 text-lg focus:outline-none focus:ring-2 focus:ring-white"
            />
            <i className="fas fa-search absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
          </div>

          <div className="mt-8 flex justify-center space-x-8 space-x-reverse text-sm">
            <div>
              <span className="font-bold">{totalArticles}</span>
              <span className="mr-1">مقال</span>
            </div>
            <div>
              <span className="font-bold">{categories.length - 1}</span>
              <span className="mr-1">تصنيف</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center px-6 py-3 rounded-lg font-semibold transition-colors ${
                  selectedCategory === category.id
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-700 hover:bg-blue-50 border border-gray-200"
                }`}
              >
                <i className={`${category.icon} mr-2`}></i>
                {category.name}
                <span className="mr-2 text-sm opacity-75">
                  ({category.count})
                </span>
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div className="text-center py-12">
            <i className="fas fa-spinner fa-spin text-4xl text-blue-600 mb-4"></i>
            <p className="text-gray-600">جاري تحميل المقالات...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
            <div className="flex items-center">
              <i className="fas fa-exclamation-triangle text-red-500 mr-2"></i>
              <span className="text-red-700">{error}</span>
            </div>
          </div>
        )}

        {!loading &&
          selectedCategory === "all" &&
          featuredArticles.length > 0 && (
            <section className="mb-16">
              <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                المقالات المميزة
              </h2>
              <div className="grid lg:grid-cols-3 gap-8">
                {featuredArticles.map((article) => (
                  <article
                    key={article.id}
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                  >
                    <div className="relative">
                      <img
                        src={
                          article.image_url ||
                          "/images/blog/default-article.jpg"
                        }
                        alt={article.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-4 right-4">
                        <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                          <i className="fas fa-star mr-1"></i>
                          مميز
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center mb-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(
                            article.category
                          )}`}
                        >
                          {getCategoryDisplayName(article.category)}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-gray-800 mb-3 hover:text-blue-600 cursor-pointer">
                        {article.title}
                      </h3>

                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {article.excerpt}
                      </p>

                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <div className="flex items-center">
                          <i className="fas fa-user mr-1"></i>
                          {article.author_name}
                        </div>
                        <div className="flex items-center space-x-4 space-x-reverse">
                          <span className="flex items-center">
                            <i className="fas fa-clock mr-1"></i>
                            {article.read_time_minutes} دقائق
                          </span>
                          <span className="flex items-center">
                            <i className="fas fa-eye mr-1"></i>
                            {(article.views_count || 0).toLocaleString()}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                          اقرأ المزيد
                        </button>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <button
                            onClick={() => handleLikeArticle(article.id)}
                            className="text-red-500 hover:text-red-600"
                          >
                            <i className="fas fa-heart mr-1"></i>
                            {article.likes_count || 0}
                          </button>
                          <button
                            onClick={() => toggleComments(article.id)}
                            className="text-gray-500 hover:text-gray-600"
                          >
                            <i className="fas fa-comment mr-1"></i>
                            تعليق
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

        {!loading && (
          <section>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-800">
                {selectedCategory === "all"
                  ? "جميع المقالات"
                  : getCategoryDisplayName(selectedCategory)}
              </h2>
              <div className="text-gray-600">{totalArticles} مقال</div>
            </div>

            {articles.length === 0 ? (
              <div className="text-center py-12">
                <i className="fas fa-search text-4xl text-gray-400 mb-4"></i>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  لا توجد مقالات
                </h3>
                <p className="text-gray-500">
                  جرب البحث بكلمات مختلفة أو اختر تصنيف آخر
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {articles.map((article) => (
                  <article
                    key={article.id}
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                  >
                    <div className="relative">
                      <img
                        src={
                          article.image_url ||
                          "/images/blog/default-article.jpg"
                        }
                        alt={article.title}
                        className="w-full h-48 object-cover"
                      />
                      {article.featured && (
                        <div className="absolute top-4 right-4">
                          <span className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                            <i className="fas fa-star mr-1"></i>
                            مميز
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(
                            article.category
                          )}`}
                        >
                          {getCategoryDisplayName(article.category)}
                        </span>
                        <span className="text-xs text-gray-500">
                          {formatDate(article.published_at)}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-gray-800 mb-3 hover:text-blue-600 cursor-pointer line-clamp-2">
                        {article.title}
                      </h3>

                      <p className="text-gray-600 mb-4 line-clamp-3 text-sm">
                        {article.excerpt}
                      </p>

                      <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                        <div className="flex items-center">
                          <i className="fas fa-user mr-1"></i>
                          {article.author_name}
                        </div>
                        <div className="flex items-center space-x-3 space-x-reverse">
                          <span className="flex items-center">
                            <i className="fas fa-clock mr-1"></i>
                            {article.read_time_minutes} دقائق
                          </span>
                          <span className="flex items-center">
                            <i className="fas fa-eye mr-1"></i>
                            {(article.views_count || 0).toLocaleString()}
                          </span>
                        </div>
                      </div>

                      {article.tags && article.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {article.tags.slice(0, 3).map((tag, index) => (
                            <span
                              key={index}
                              className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between">
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                          اقرأ المزيد
                        </button>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <button
                            onClick={() => handleLikeArticle(article.id)}
                            className="text-red-500 hover:text-red-600 text-sm"
                          >
                            <i className="fas fa-heart mr-1"></i>
                            {article.likes_count || 0}
                          </button>
                          <div className="relative group">
                            <button className="text-gray-500 hover:text-gray-600 text-sm">
                              <i className="fas fa-share mr-1"></i>
                              مشاركة
                            </button>
                            <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block z-10">
                              <div className="bg-white rounded-lg shadow-lg p-2 flex space-x-2 space-x-reverse">
                                <button
                                  onClick={() =>
                                    shareArticle(article, "twitter")
                                  }
                                  className="text-blue-400 hover:text-blue-600 p-2"
                                >
                                  <i className="fab fa-twitter"></i>
                                </button>
                                <button
                                  onClick={() =>
                                    shareArticle(article, "facebook")
                                  }
                                  className="text-blue-600 hover:text-blue-800 p-2"
                                >
                                  <i className="fab fa-facebook"></i>
                                </button>
                                <button
                                  onClick={() =>
                                    shareArticle(article, "linkedin")
                                  }
                                  className="text-blue-700 hover:text-blue-900 p-2"
                                >
                                  <i className="fab fa-linkedin"></i>
                                </button>
                                <button
                                  onClick={() =>
                                    shareArticle(article, "whatsapp")
                                  }
                                  className="text-green-500 hover:text-green-700 p-2"
                                >
                                  <i className="fab fa-whatsapp"></i>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {showComments[article.id] && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <div className="space-y-3">
                            <div className="bg-gray-50 rounded-lg p-3">
                              <div className="flex items-center mb-2">
                                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold mr-2">
                                  أ
                                </div>
                                <div>
                                  <span className="font-semibold text-sm">
                                    أحمد محمد
                                  </span>
                                  <span className="text-xs text-gray-500 mr-2">
                                    {formatTimeAgo(article.created_at)}
                                  </span>
                                </div>
                              </div>
                              <p className="text-sm text-gray-700">
                                مقال رائع ومفيد جداً! شكراً لكم على هذه
                                المعلومات القيمة.
                              </p>
                            </div>

                            <div className="mt-3">
                              <form
                                onSubmit={(e) => {
                                  e.preventDefault();
                                  const formData = new FormData(e.target);
                                  const content = formData.get("content");
                                  const authorName = formData.get("authorName");
                                  const authorEmail =
                                    formData.get("authorEmail");

                                  if (content && authorName) {
                                    handleAddComment(
                                      article.id,
                                      content,
                                      authorName,
                                      authorEmail
                                    );
                                    e.target.reset();
                                  }
                                }}
                              >
                                <input
                                  name="authorName"
                                  placeholder="اسمك"
                                  className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
                                  required
                                />
                                <input
                                  name="authorEmail"
                                  type="email"
                                  placeholder="بريدك الإلكتروني (اختياري)"
                                  className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"
                                />
                                <textarea
                                  name="content"
                                  placeholder="اكتب تعليقك هنا..."
                                  className="w-full p-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                  rows="3"
                                  required
                                  minLength="10"
                                  maxLength="2000"
                                ></textarea>
                                <button
                                  type="submit"
                                  className="mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition-colors"
                                >
                                  إضافة تعليق
                                </button>
                              </form>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        <section className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg p-8 mt-16 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">اشترك في النشرة الإخبارية</h3>
          <p className="mb-6">
            احصل على أحدث المقالات والنصائح مباشرة في بريدك الإلكتروني
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="بريدك الإلكتروني"
              className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              اشتراك
            </button>
          </div>
        </section>

        <section className="bg-white rounded-lg shadow-lg p-8 mt-12 text-center">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">
            جاهز لتجربة قارئ PDF الذكي؟
          </h3>
          <p className="text-xl text-gray-600 mb-8">
            حول أي ملف PDF إلى كتاب صوتي بجودة احترافية في دقائق معدودة
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/lecteur-voix-pdf"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              <i className="fas fa-play mr-2"></i>
              جرب مجاناً الآن
            </a>
            <a
              href="/"
              className="border border-blue-600 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              <i className="fas fa-info-circle mr-2"></i>
              تعرف على المزيد
            </a>
          </div>
        </section>
      </div>

      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <i className="fas fa-robot text-2xl mr-2"></i>
                <h3 className="text-xl font-bold">معالج الذكاء الاصطناعي</h3>
              </div>
              <p className="text-gray-400 mb-4">
                أول منصة ذكية متكاملة لمعالجة الفيديو والـ PDF بتقنيات الذكاء
                الاصطناعي المتقدمة
              </p>
              <div className="flex space-x-4 space-x-reverse">
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <i className="fab fa-facebook text-xl"></i>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <i className="fab fa-twitter text-xl"></i>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <i className="fab fa-linkedin text-xl"></i>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <i className="fab fa-youtube text-xl"></i>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">روابط سريعة</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="/"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    الرئيسية
                  </a>
                </li>
                <li>
                  <a
                    href="/ai-processor"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    المعالج الذكي
                  </a>
                </li>
                <li>
                  <a
                    href="/blog"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    المدونة
                  </a>
                </li>
                <li>
                  <a
                    href="/publish-app"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    نشر التطبيق
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">الدعم</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="/publish-guide"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    دليل النشر
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    تواصل معنا
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    الأسئلة الشائعة
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    تقرير مشكلة
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">تصنيفات المدونة</h4>
              <ul className="space-y-2">
                {categories.slice(1).map((category) => (
                  <li key={category.id}>
                    <button
                      onClick={() => setSelectedCategory(category.id)}
                      className="text-gray-400 hover:text-white transition-colors text-left"
                    >
                      {category.name} ({category.count})
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2025 معالج الذكاء الاصطناعي. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default MainComponent;