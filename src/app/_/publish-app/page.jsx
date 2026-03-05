"use client";
import React from "react";

function MainComponent() {
  const [currentStep, setCurrentStep] = React.useState(1);
  const [buildStatus, setBuildStatus] = React.useState("idle"); // idle, building, success, error
  const [publishStatus, setPublishStatus] = React.useState("not_started"); // not_started, in_progress, review, published
  const [buildProgress, setBuildProgress] = React.useState(0);
  const [showTroubleshooting, setShowTroubleshooting] = React.useState(false);
  const [checklist, setChecklist] = React.useState({
    appIcon: false,
    screenshots: false,
    description: false,
    privacyPolicy: false,
    permissions: false,
    testing: false,
    pricing: false,
    categories: false,
  });
  const [buildLogs, setBuildLogs] = React.useState([]);
  const [estimatedTime, setEstimatedTime] = React.useState("2-3 ساعات");

  const steps = [
    {
      id: 1,
      title: "إعداد المشروع",
      description: "تحضير ملفات التطبيق والإعدادات الأساسية",
      icon: "fas fa-cog",
      status: "completed",
    },
    {
      id: 2,
      title: "بناء التطبيق",
      description: "إنشاء ملف APK/AAB للنشر",
      icon: "fas fa-hammer",
      status:
        buildStatus === "success"
          ? "completed"
          : buildStatus === "building"
          ? "active"
          : "pending",
    },
    {
      id: 3,
      title: "اختبار التطبيق",
      description: "فحص التطبيق والتأكد من عمله بشكل صحيح",
      icon: "fas fa-bug",
      status: buildStatus === "success" ? "active" : "pending",
    },
    {
      id: 4,
      title: "رفع إلى Google Play",
      description: "نشر التطبيق في متجر Google Play",
      icon: "fab fa-google-play",
      status:
        publishStatus === "published"
          ? "completed"
          : publishStatus === "in_progress"
          ? "active"
          : "pending",
    },
    {
      id: 5,
      title: "مراجعة المتجر",
      description: "انتظار موافقة Google على التطبيق",
      icon: "fas fa-search",
      status:
        publishStatus === "review"
          ? "active"
          : publishStatus === "published"
          ? "completed"
          : "pending",
    },
    {
      id: 6,
      title: "النشر المباشر",
      description: "التطبيق متاح للتحميل في المتجر",
      icon: "fas fa-rocket",
      status: publishStatus === "published" ? "completed" : "pending",
    },
  ];

  const troubleshootingItems = [
    {
      problem: "فشل في بناء التطبيق",
      solution: "تحقق من إعدادات المشروع وتأكد من وجود جميع الملفات المطلوبة",
      icon: "fas fa-exclamation-triangle",
    },
    {
      problem: "رفض Google Play للتطبيق",
      solution:
        "راجع سياسات Google Play وتأكد من امتثال التطبيق لجميع المتطلبات",
      icon: "fas fa-ban",
    },
    {
      problem: "مشاكل في الأذونات",
      solution: "تحقق من أذونات التطبيق وتأكد من أنها ضرورية ومبررة",
      icon: "fas fa-shield-alt",
    },
    {
      problem: "مشاكل في الأيقونات أو الصور",
      solution: "تأكد من أن جميع الصور بالأحجام والصيغ المطلوبة",
      icon: "fas fa-image",
    },
  ];

  const handleStartBuild = async () => {
    setBuildStatus("building");
    setBuildProgress(0);
    setBuildLogs([]);

    try {
      const response = await fetch("/api/build-app-for-play-store", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          buildType: "aab", // Android App Bundle for Play Store
          appVersion: "1.0.0",
          buildNumber: "1",
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Simulate build progress
        const progressInterval = setInterval(() => {
          setBuildProgress((prev) => {
            if (prev >= 100) {
              clearInterval(progressInterval);
              setBuildStatus("success");
              setBuildLogs((prev) => [...prev, "تم بناء التطبيق بنجاح!"]);
              setBuildLogs((prev) => [...prev, `Build ID: ${data.buildId}`]);
              setBuildLogs((prev) => [
                ...prev,
                `Download URL: ${data.downloadUrl}`,
              ]);
              return 100;
            }
            return prev + 10;
          });
        }, 1000);

        setBuildLogs((prev) => [...prev, "بدء عملية بناء التطبيق..."]);
        setBuildLogs((prev) => [...prev, `Build ID: ${data.buildId}`]);

        // Add build logs from server
        if (data.logs && data.logs.length > 0) {
          data.logs.forEach((log) => {
            setBuildLogs((prev) => [...prev, `${log.step}: ${log.message}`]);
          });
        }
      } else {
        setBuildStatus("error");
        setBuildLogs((prev) => [...prev, `خطأ: ${data.error}`]);
      }
    } catch (error) {
      setBuildStatus("error");
      setBuildLogs((prev) => [...prev, `خطأ في الاتصال: ${error.message}`]);
    }
  };

  const handlePublishToPlayStore = async () => {
    setPublishStatus("in_progress");

    try {
      const response = await fetch("/api/publish-to-play-store", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          apkPath:
            "https://builds.aiprocessor.com/latest/ai-processor-v1.0.0-1.aab",
          appMetadata: {
            title: "AI Processor - Smart Video & PDF Tool",
            shortDescription:
              "Convert videos to PDF, translate content, and transform PDFs to audio with AI",
            fullDescription:
              "AI Processor is a comprehensive mobile app that leverages artificial intelligence to process videos and PDFs. Convert videos to text and PDF format, translate content between 9 languages, and transform PDF documents into high-quality audio with natural voice synthesis. Features include: • Video to PDF conversion • Multi-language translation (Arabic, English, French, German, Spanish, Italian, Chinese, Korean, Japanese) • PDF to audio conversion with natural voices • AI-powered content analysis • Secure file processing • Offline capabilities • User-friendly interface",
            category: "PRODUCTIVITY",
            contentRating: "EVERYONE",
            privacyPolicyUrl: "https://aiprocessor.com/privacy",
            websiteUrl: "https://aiprocessor.com",
            screenshots: [
              { url: "https://aiprocessor.com/screenshots/1.png" },
              { url: "https://aiprocessor.com/screenshots/2.png" },
              { url: "https://aiprocessor.com/screenshots/3.png" },
              { url: "https://aiprocessor.com/screenshots/4.png" },
            ],
            icon: "https://aiprocessor.com/icon-512.png",
          },
          credentials: {
            packageName: "com.aiprocessor.app",
            serviceAccountKey: {
              client_email:
                "play-store-publisher@aiprocessor.iam.gserviceaccount.com",
              private_key:
                "-----BEGIN PRIVATE KEY-----\nMOCK_PRIVATE_KEY\n-----END PRIVATE KEY-----",
            },
          },
        }),
      });

      const data = await response.json();

      if (data.success) {
        setPublishStatus("review");
        setBuildLogs((prev) => [
          ...prev,
          "تم رفع التطبيق إلى Google Play بنجاح",
          `Tracking ID: ${data.trackingId}`,
          `Estimated review time: ${data.estimatedReviewTimeHours} hours`,
          `Play Console URL: ${data.playConsoleUrl}`,
        ]);
      } else {
        setPublishStatus("not_started");
        setBuildLogs((prev) => [...prev, `خطأ في النشر: ${data.error}`]);
      }
    } catch (error) {
      setPublishStatus("not_started");
      setBuildLogs((prev) => [...prev, `خطأ في النشر: ${error.message}`]);
    }
  };

  const updateChecklist = (item) => {
    setChecklist((prev) => ({
      ...prev,
      [item]: !prev[item],
    }));
  };

  const getStepStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-500 text-white";
      case "active":
        return "bg-blue-500 text-white";
      case "pending":
        return "bg-gray-300 text-gray-600";
      default:
        return "bg-gray-300 text-gray-600";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return "fas fa-check";
      case "active":
        return "fas fa-spinner fa-spin";
      case "pending":
        return "fas fa-clock";
      default:
        return "fas fa-clock";
    }
  };

  const completedChecklistItems =
    Object.values(checklist).filter(Boolean).length;
  const totalChecklistItems = Object.keys(checklist).length;
  const checklistProgress =
    (completedChecklistItems / totalChecklistItems) * 100;

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <a href="/" className="flex items-center">
                <i className="fas fa-mobile-alt text-2xl text-blue-600 ml-2"></i>
                <span className="text-xl font-bold text-gray-800">
                  لوحة نشر التطبيق
                </span>
              </a>
            </div>
            <nav className="flex space-x-6 space-x-reverse">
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
              <a
                href="/blog"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                المدونة
              </a>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            نشر تطبيق معالج الذكاء الاصطناعي
          </h1>
          <p className="text-gray-600">
            اتبع الخطوات التالية لنشر التطبيق في متجر Google Play
          </p>
        </div>

        {/* Status Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-100">
                <i className="fas fa-mobile-alt text-blue-600 text-xl"></i>
              </div>
              <div className="mr-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  حالة البناء
                </h3>
                <p
                  className={`text-sm ${
                    buildStatus === "success"
                      ? "text-green-600"
                      : buildStatus === "building"
                      ? "text-blue-600"
                      : buildStatus === "error"
                      ? "text-red-600"
                      : "text-gray-600"
                  }`}
                >
                  {buildStatus === "success"
                    ? "مكتمل"
                    : buildStatus === "building"
                    ? "جاري البناء"
                    : buildStatus === "error"
                    ? "فشل"
                    : "لم يبدأ"}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100">
                <i className="fab fa-google-play text-green-600 text-xl"></i>
              </div>
              <div className="mr-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  حالة النشر
                </h3>
                <p
                  className={`text-sm ${
                    publishStatus === "published"
                      ? "text-green-600"
                      : publishStatus === "review"
                      ? "text-yellow-600"
                      : publishStatus === "in_progress"
                      ? "text-blue-600"
                      : "text-gray-600"
                  }`}
                >
                  {publishStatus === "published"
                    ? "منشور"
                    : publishStatus === "review"
                    ? "قيد المراجعة"
                    : publishStatus === "in_progress"
                    ? "جاري النشر"
                    : "لم يبدأ"}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-purple-100">
                <i className="fas fa-tasks text-purple-600 text-xl"></i>
              </div>
              <div className="mr-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  قائمة المراجعة
                </h3>
                <p className="text-sm text-gray-600">
                  {completedChecklistItems}/{totalChecklistItems} مكتمل
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-orange-100">
                <i className="fas fa-clock text-orange-600 text-xl"></i>
              </div>
              <div className="mr-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  الوقت المتوقع
                </h3>
                <p className="text-sm text-gray-600">{estimatedTime}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Progress Steps */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                خطوات النشر
              </h2>

              <div className="space-y-4">
                {steps.map((step, index) => (
                  <div key={step.id} className="flex items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${getStepStatusColor(
                        step.status
                      )}`}
                    >
                      <i
                        className={`${
                          step.status === "active"
                            ? getStatusIcon(step.status)
                            : step.status === "completed"
                            ? "fas fa-check"
                            : step.icon
                        } text-sm`}
                      ></i>
                    </div>
                    <div className="mr-4 flex-1">
                      <h3 className="font-semibold text-gray-900">
                        {step.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {step.description}
                      </p>
                    </div>
                    {index < steps.length - 1 && (
                      <div className="absolute right-5 mt-10 w-px h-8 bg-gray-300"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Build Section */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                بناء التطبيق
              </h2>

              {buildStatus === "idle" && (
                <div className="text-center py-8">
                  <i className="fas fa-hammer text-4xl text-gray-400 mb-4"></i>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    جاهز لبناء التطبيق
                  </h3>
                  <p className="text-gray-600 mb-6">
                    انقر على الزر أدناه لبدء عملية بناء التطبيق
                  </p>
                  <button
                    onClick={handleStartBuild}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <i className="fas fa-play ml-2"></i>
                    بدء البناء
                  </button>
                </div>
              )}

              {buildStatus === "building" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">
                      جاري البناء...
                    </span>
                    <span className="text-sm text-gray-500">
                      {buildProgress}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${buildProgress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {buildStatus === "success" && (
                <div className="text-center py-8">
                  <i className="fas fa-check-circle text-4xl text-green-500 mb-4"></i>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    تم بناء التطبيق بنجاح!
                  </h3>
                  <p className="text-gray-600 mb-6">
                    التطبيق جاهز للنشر في Google Play Store
                  </p>
                  <button
                    onClick={handlePublishToPlayStore}
                    disabled={publishStatus === "in_progress"}
                    className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                  >
                    <i className="fab fa-google-play ml-2"></i>
                    نشر في Google Play
                  </button>
                </div>
              )}

              {buildStatus === "error" && (
                <div className="text-center py-8">
                  <i className="fas fa-exclamation-triangle text-4xl text-red-500 mb-4"></i>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    فشل في بناء التطبيق
                  </h3>
                  <p className="text-gray-600 mb-6">
                    حدث خطأ أثناء بناء التطبيق. راجع السجلات أدناه
                  </p>
                  <button
                    onClick={handleStartBuild}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <i className="fas fa-redo ml-2"></i>
                    إعادة المحاولة
                  </button>
                </div>
              )}

              {/* Build Logs */}
              {buildLogs.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-semibold text-gray-900 mb-3">
                    سجل البناء
                  </h4>
                  <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm max-h-40 overflow-y-auto">
                    {buildLogs.map((log, index) => (
                      <div key={index} className="mb-1">
                        <span className="text-gray-500">
                          [{new Date().toLocaleTimeString()}]
                        </span>{" "}
                        {log}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Troubleshooting */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  استكشاف الأخطاء وإصلاحها
                </h2>
                <button
                  onClick={() => setShowTroubleshooting(!showTroubleshooting)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <i
                    className={`fas fa-chevron-${
                      showTroubleshooting ? "up" : "down"
                    }`}
                  ></i>
                </button>
              </div>

              {showTroubleshooting && (
                <div className="space-y-4">
                  {troubleshootingItems.map((item, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-4"
                    >
                      <div className="flex items-start">
                        <div className="p-2 bg-red-100 rounded-lg ml-3">
                          <i className={`${item.icon} text-red-600`}></i>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-2">
                            {item.problem}
                          </h4>
                          <p className="text-gray-600 text-sm">
                            {item.solution}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Publishing Checklist */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                قائمة مراجعة النشر
              </h3>

              <div className="mb-4">
                <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                  <span>التقدم</span>
                  <span>{Math.round(checklistProgress)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${checklistProgress}%` }}
                  ></div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={checklist.appIcon}
                    onChange={() => updateChecklist("appIcon")}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="mr-3 text-sm">أيقونة التطبيق (512x512)</span>
                </label>

                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={checklist.screenshots}
                    onChange={() => updateChecklist("screenshots")}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="mr-3 text-sm">لقطات الشاشة (8 صور)</span>
                </label>

                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={checklist.description}
                    onChange={() => updateChecklist("description")}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="mr-3 text-sm">وصف التطبيق</span>
                </label>

                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={checklist.privacyPolicy}
                    onChange={() => updateChecklist("privacyPolicy")}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="mr-3 text-sm">سياسة الخصوصية</span>
                </label>

                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={checklist.permissions}
                    onChange={() => updateChecklist("permissions")}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="mr-3 text-sm">مراجعة الأذونات</span>
                </label>

                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={checklist.testing}
                    onChange={() => updateChecklist("testing")}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="mr-3 text-sm">اختبار التطبيق</span>
                </label>

                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={checklist.pricing}
                    onChange={() => updateChecklist("pricing")}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="mr-3 text-sm">تحديد السعر</span>
                </label>

                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={checklist.categories}
                    onChange={() => updateChecklist("categories")}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="mr-3 text-sm">اختيار التصنيفات</span>
                </label>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                الجدول الزمني المتوقع
              </h3>

              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full ml-3"></div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">
                      بناء التطبيق
                    </div>
                    <div className="text-xs text-gray-500">15-30 دقيقة</div>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full ml-3"></div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">
                      رفع إلى Google Play
                    </div>
                    <div className="text-xs text-gray-500">5-10 دقائق</div>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-3 h-3 bg-orange-500 rounded-full ml-3"></div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">
                      مراجعة Google
                    </div>
                    <div className="text-xs text-gray-500">1-3 أيام</div>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full ml-3"></div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">
                      النشر المباشر
                    </div>
                    <div className="text-xs text-gray-500">فوري</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                إجراءات سريعة
              </h3>

              <div className="space-y-3">
                <a
                  href="/app-guide"
                  className="block w-full text-center bg-blue-100 text-blue-700 py-2 px-4 rounded-lg hover:bg-blue-200 transition-colors"
                >
                  <i className="fas fa-book ml-2"></i>
                  دليل النشر التفصيلي
                </a>

                <button className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors">
                  <i className="fas fa-download ml-2"></i>
                  تحميل APK
                </button>

                <button className="w-full bg-green-100 text-green-700 py-2 px-4 rounded-lg hover:bg-green-200 transition-colors">
                  <i className="fas fa-external-link-alt ml-2"></i>
                  Google Play Console
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainComponent;