"use client";
import React from "react";

function MainComponent() {
  const [buildStatus, setBuildStatus] = React.useState("pending"); // pending, building, completed, failed
  const [buildProgress, setBuildProgress] = React.useState(0);
  const [publishStatus, setPublishStatus] = React.useState("not_started"); // not_started, uploading, submitted, reviewing, approved, published
  const [currentStep, setCurrentStep] = React.useState(1);
  const [buildLogs, setBuildLogs] = React.useState([]);
  const [submissionId, setSubmissionId] = React.useState("");
  const [isBuilding, setIsBuilding] = React.useState(false);
  const [isPublishing, setIsPublishing] = React.useState(false);
  const [error, setError] = React.useState("");
  const [showLogs, setShowLogs] = React.useState(false);

  const steps = [
    { id: 1, name: "الإعداد", icon: "fas fa-cog", time: "مكتمل" },
    { id: 2, name: "البناء", icon: "fas fa-hammer", time: "5-10 دقائق" },
    { id: 3, name: "الرفع", icon: "fas fa-upload", time: "2-5 دقائق" },
    { id: 4, name: "المراجعة", icon: "fas fa-search", time: "1-3 أيام" },
    { id: 5, name: "الموافقة", icon: "fas fa-check-circle", time: "1-2 أيام" },
    { id: 6, name: "النشر", icon: "fas fa-rocket", time: "فوري" },
  ];

  const checklist = [
    { id: 1, name: "أيقونة التطبيق (512x512)", completed: true },
    { id: 2, name: "لقطات الشاشة (8 صور)", completed: true },
    { id: 3, name: "وصف التطبيق", completed: true },
    { id: 4, name: "سياسة الخصوصية", completed: true },
    { id: 5, name: "مراجعة الصلاحيات", completed: true },
    { id: 6, name: "اختبار التطبيق", completed: true },
    { id: 7, name: "إعداد التسعير", completed: true },
    { id: 8, name: "اختيار الفئة", completed: true },
  ];

  const appInfo = {
    name: "معالج الذكاء الاصطناعي",
    packageName: "com.aiprocessor.app",
    version: "1.0.0",
    buildNumber: "1",
    targetSdk: "34",
    minSdk: "21",
  };

  React.useEffect(() => {
    if (buildStatus === "building") {
      const interval = setInterval(() => {
        setBuildProgress((prev) => {
          if (prev >= 100) {
            setBuildStatus("completed");
            setCurrentStep(3);
            clearInterval(interval);
            return 100;
          }
          return prev + Math.random() * 10;
        });
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [buildStatus]);

  const startBuild = async () => {
    setIsBuilding(true);
    setError("");
    setBuildLogs([]);
    setBuildProgress(0);

    try {
      const response = await fetch("/api/build-app-for-play-store", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          appName: appInfo.name,
          packageName: appInfo.packageName,
          version: appInfo.version,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setBuildStatus("building");
        setCurrentStep(2);

        // Simulate build logs
        const logs = [
          "بدء عملية البناء...",
          "تحضير ملفات المشروع...",
          "تجميع الموارد...",
          "بناء ملف APK...",
          "توقيع التطبيق...",
          "تحسين الحجم...",
          "اكتمال البناء بنجاح!",
        ];

        logs.forEach((log, index) => {
          setTimeout(() => {
            setBuildLogs((prev) => [
              ...prev,
              { time: new Date().toLocaleTimeString(), message: log },
            ]);
          }, index * 2000);
        });
      } else {
        setBuildStatus("failed");
        setError(data.error || "فشل في بناء التطبيق");
      }
    } catch (err) {
      console.error("Build error:", err);
      setBuildStatus("failed");
      setError("حدث خطأ أثناء بناء التطبيق");
    } finally {
      setIsBuilding(false);
    }
  };

  const publishToPlayStore = async () => {
    setIsPublishing(true);
    setError("");

    try {
      const response = await fetch("/api/publish-to-play-store", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          appName: appInfo.name,
          packageName: appInfo.packageName,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setPublishStatus("submitted");
        setSubmissionId(data.submissionId);
        setCurrentStep(4);
      } else {
        setError(data.error || "فشل في نشر التطبيق");
      }
    } catch (err) {
      console.error("Publish error:", err);
      setError("حدث خطأ أثناء نشر التطبيق");
    } finally {
      setIsPublishing(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
      case "published":
        return "text-green-600 bg-green-100";
      case "building":
      case "uploading":
      case "reviewing":
        return "text-blue-600 bg-blue-100";
      case "failed":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getStepStatus = (stepId) => {
    if (stepId < currentStep) return "completed";
    if (stepId === currentStep) return "current";
    return "pending";
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <a href="/" className="flex items-center">
                <i className="fas fa-robot text-2xl text-blue-600 ml-3"></i>
                <span className="text-xl font-bold text-gray-800">
                  لوحة نشر التطبيق
                </span>
              </a>
            </div>
            <div className="flex items-center space-x-4 space-x-reverse">
              <button
                onClick={() => window.location.reload()}
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                <i className="fas fa-sync-alt ml-1"></i>
                تحديث الحالة
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* App Status Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {appInfo.name}
              </h1>
              <p className="text-gray-600">
                الإصدار {appInfo.version} • البناء {appInfo.buildNumber}
              </p>
            </div>
            <div className="flex items-center space-x-4 space-x-reverse">
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                  buildStatus
                )}`}
              >
                {buildStatus === "pending" && "في الانتظار"}
                {buildStatus === "building" && "جاري البناء"}
                {buildStatus === "completed" && "مكتمل"}
                {buildStatus === "failed" && "فشل"}
              </span>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                  publishStatus
                )}`}
              >
                {publishStatus === "not_started" && "لم يبدأ"}
                {publishStatus === "uploading" && "جاري الرفع"}
                {publishStatus === "submitted" && "تم الإرسال"}
                {publishStatus === "reviewing" && "قيد المراجعة"}
                {publishStatus === "approved" && "تمت الموافقة"}
                {publishStatus === "published" && "منشور"}
              </span>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                      getStepStatus(step.id) === "completed"
                        ? "bg-green-500 border-green-500 text-white"
                        : getStepStatus(step.id) === "current"
                        ? "bg-blue-500 border-blue-500 text-white"
                        : "bg-gray-100 border-gray-300 text-gray-400"
                    }`}
                  >
                    <i className={`${step.icon} text-sm`}></i>
                  </div>
                  <span className="text-xs text-gray-600 mt-1 text-center">
                    {step.name}
                  </span>
                  <span className="text-xs text-gray-500 mt-1">
                    {step.time}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-16 h-1 mx-2 ${
                      getStepStatus(step.id) === "completed"
                        ? "bg-green-500"
                        : "bg-gray-200"
                    }`}
                  ></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Build Section */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                <i className="fas fa-hammer ml-2"></i>
                بناء التطبيق
              </h2>

              {buildStatus === "pending" && (
                <div className="text-center py-8">
                  <i className="fas fa-mobile-alt text-4xl text-gray-400 mb-4"></i>
                  <p className="text-gray-600 mb-6">
                    جاهز لبناء تطبيق Android الخاص بك
                  </p>
                  <button
                    onClick={startBuild}
                    disabled={isBuilding}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
                  >
                    {isBuilding ? (
                      <div className="flex items-center">
                        <i className="fas fa-spinner fa-spin ml-2"></i>
                        جاري البدء...
                      </div>
                    ) : (
                      <div className="flex items-center">
                        <i className="fas fa-play ml-2"></i>
                        بدء البناء
                      </div>
                    )}
                  </button>
                </div>
              )}

              {(buildStatus === "building" || buildStatus === "completed") && (
                <div>
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">
                        تقدم البناء
                      </span>
                      <span className="text-sm text-gray-500">
                        {Math.round(buildProgress)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${buildProgress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                      سجل البناء
                    </h3>
                    <button
                      onClick={() => setShowLogs(!showLogs)}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      {showLogs ? "إخفاء" : "عرض"} السجل
                    </button>
                  </div>

                  {showLogs && (
                    <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm max-h-64 overflow-y-auto">
                      {buildLogs.map((log, index) => (
                        <div key={index} className="mb-1">
                          <span className="text-gray-500">[{log.time}]</span>{" "}
                          {log.message}
                        </div>
                      ))}
                      {buildStatus === "building" && (
                        <div className="flex items-center">
                          <i className="fas fa-spinner fa-spin ml-2"></i>
                          جاري المعالجة...
                        </div>
                      )}
                    </div>
                  )}

                  {buildStatus === "completed" && (
                    <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <i className="fas fa-check-circle text-green-500 ml-2"></i>
                          <span className="text-green-800 font-medium">
                            تم بناء التطبيق بنجاح!
                          </span>
                        </div>
                        <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                          <i className="fas fa-download ml-1"></i>
                          تحميل APK
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {buildStatus === "failed" && (
                <div className="text-center py-8">
                  <i className="fas fa-exclamation-triangle text-4xl text-red-400 mb-4"></i>
                  <p className="text-red-600 mb-4">فشل في بناء التطبيق</p>
                  <button
                    onClick={startBuild}
                    className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <i className="fas fa-redo ml-2"></i>
                    إعادة المحاولة
                  </button>
                </div>
              )}
            </div>

            {/* Publishing Section */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                <i className="fas fa-upload ml-2"></i>
                النشر في متجر Google Play
              </h2>

              {buildStatus !== "completed" ? (
                <div className="text-center py-8">
                  <i className="fas fa-lock text-4xl text-gray-400 mb-4"></i>
                  <p className="text-gray-600">
                    يجب إكمال بناء التطبيق أولاً قبل النشر
                  </p>
                </div>
              ) : publishStatus === "not_started" ? (
                <div className="text-center py-8">
                  <i className="fas fa-rocket text-4xl text-blue-400 mb-4"></i>
                  <p className="text-gray-600 mb-6">
                    جاهز لنشر التطبيق في متجر Google Play
                  </p>
                  <button
                    onClick={publishToPlayStore}
                    disabled={isPublishing}
                    className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
                  >
                    {isPublishing ? (
                      <div className="flex items-center">
                        <i className="fas fa-spinner fa-spin ml-2"></i>
                        جاري النشر...
                      </div>
                    ) : (
                      <div className="flex items-center">
                        <i className="fab fa-google-play ml-2"></i>
                        نشر في Google Play
                      </div>
                    )}
                  </button>
                </div>
              ) : (
                <div>
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-blue-800">
                          تم إرسال التطبيق للمراجعة
                        </h3>
                        <p className="text-blue-600 text-sm">
                          معرف الإرسال: {submissionId}
                        </p>
                      </div>
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                        <i className="fas fa-external-link-alt ml-1"></i>
                        عرض في Play Console
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-700">حالة الرفع</span>
                      <span className="text-green-600 font-medium">
                        <i className="fas fa-check ml-1"></i>
                        مكتمل
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-700">المراجعة الأولية</span>
                      <span className="text-blue-600 font-medium">
                        <i className="fas fa-clock ml-1"></i>
                        قيد المراجعة
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-700">الموافقة النهائية</span>
                      <span className="text-gray-500 font-medium">
                        <i className="fas fa-hourglass-half ml-1"></i>
                        في الانتظار
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Error Display */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center">
                  <i className="fas fa-exclamation-triangle text-red-500 ml-2"></i>
                  <div>
                    <h3 className="text-red-800 font-medium">حدث خطأ</h3>
                    <p className="text-red-600 text-sm mt-1">{error}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* App Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                معلومات التطبيق
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">اسم التطبيق</span>
                  <span className="font-medium">{appInfo.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">اسم الحزمة</span>
                  <span className="font-medium text-sm">
                    {appInfo.packageName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">الإصدار</span>
                  <span className="font-medium">{appInfo.version}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Target SDK</span>
                  <span className="font-medium">{appInfo.targetSdk}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Min SDK</span>
                  <span className="font-medium">{appInfo.minSdk}</span>
                </div>
              </div>
            </div>

            {/* Checklist */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                قائمة التحقق
              </h3>
              <div className="space-y-3">
                {checklist.map((item) => (
                  <div key={item.id} className="flex items-center">
                    <i
                      className={`fas fa-check-circle ml-2 ${
                        item.completed ? "text-green-500" : "text-gray-300"
                      }`}
                    ></i>
                    <span
                      className={
                        item.completed ? "text-gray-900" : "text-gray-500"
                      }
                    >
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center">
                  <i className="fas fa-shield-alt text-green-500 ml-2"></i>
                  <span className="text-green-800 text-sm font-medium">
                    جميع المتطلبات مكتملة
                  </span>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                الجدول الزمني
              </h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full ml-3"></div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      تم إكمال الإعداد
                    </p>
                    <p className="text-xs text-gray-500">اليوم، 10:30 ص</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full ml-3"></div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      بدء عملية البناء
                    </p>
                    <p className="text-xs text-gray-500">
                      متوقع: اليوم، 11:00 ص
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-gray-300 rounded-full ml-3"></div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      النشر في المتجر
                    </p>
                    <p className="text-xs text-gray-500">
                      متوقع: اليوم، 11:30 ص
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-gray-300 rounded-full ml-3"></div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      اكتمال المراجعة
                    </p>
                    <p className="text-xs text-gray-500">
                      متوقع: خلال 1-3 أيام
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainComponent;