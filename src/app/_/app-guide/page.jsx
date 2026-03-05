"use client";
import React from "react";

function MainComponent() {
  const [completedSteps, setCompletedSteps] = React.useState([]);
  const [expandedSection, setExpandedSection] = React.useState(null);
  const [checkedItems, setCheckedItems] = React.useState([]);

  const toggleStep = (stepId) => {
    setCompletedSteps((prev) =>
      prev.includes(stepId)
        ? prev.filter((id) => id !== stepId)
        : [...prev, stepId]
    );
  };

  const toggleChecklist = (itemId) => {
    setCheckedItems((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  const steps = [
    {
      id: 1,
      title: "تحضير أصول التطبيق",
      duration: "2-3 أيام",
      description: "إعداد الأيقونات والصور والوصف",
    },
    {
      id: 2,
      title: "إعداد Google Play Console",
      duration: "30 دقيقة",
      description: "إنشاء حساب المطور وإعداد الملف الشخصي",
    },
    {
      id: 3,
      title: "إنشاء قائمة التطبيق",
      duration: "1-2 ساعة",
      description: "إضافة معلومات التطبيق والوصف",
    },
    {
      id: 4,
      title: "رفع ملف APK/AAB",
      duration: "30 دقيقة",
      description: "رفع ملف التطبيق وإعداد الإصدارات",
    },
    {
      id: 5,
      title: "تقييم المحتوى والسياسات",
      duration: "45 دقيقة",
      description: "إكمال استبيان تقييم المحتوى",
    },
    {
      id: 6,
      title: "التسعير والتوزيع",
      duration: "15 دقيقة",
      description: "تحديد الدول والسعر",
    },
    {
      id: 7,
      title: "المراجعة والنشر",
      duration: "1-3 أيام",
      description: "إرسال للمراجعة وانتظار الموافقة",
    },
  ];

  const prerequisites = [
    {
      id: "dev-account",
      title: "حساب Google Play Developer",
      description: "رسوم التسجيل 25 دولار (مرة واحدة)",
      required: true,
    },
    {
      id: "app-icon",
      title: "أيقونة التطبيق",
      description: "512x512 بكسل بصيغة PNG عالية الجودة",
      required: true,
    },
    {
      id: "screenshots",
      title: "لقطات شاشة",
      description: "2-8 صور للهاتف، 1-8 للتابليت",
      required: true,
    },
    {
      id: "feature-graphic",
      title: "رسم مميز",
      description: "1024x500 بكسل للعرض في المتجر",
      required: true,
    },
    {
      id: "app-description",
      title: "وصف التطبيق",
      description: "وصف قصير (80 حرف) وطويل (4000 حرف)",
      required: true,
    },
    {
      id: "privacy-policy",
      title: "سياسة الخصوصية",
      description: "رابط لسياسة الخصوصية الخاصة بك",
      required: true,
    },
    {
      id: "apk-file",
      title: "ملف APK/AAB",
      description: "ملف التطبيق الموقع والمُحسَّن",
      required: true,
    },
  ];

  const checklist = [
    {
      category: "المتطلبات التقنية",
      items: [
        { id: "target-api", text: "Target API Level 31 أو أعلى" },
        { id: "signed-apk", text: "التطبيق موقع بشكل صحيح" },
        { id: "permissions", text: "الأذونات محددة بوضوح" },
        { id: "app-size", text: "حجم التطبيق أقل من 150MB" },
      ],
    },
    {
      category: "المحتوى والسياسات",
      items: [
        { id: "content-rating", text: "تقييم المحتوى مُكتمل" },
        { id: "no-violations", text: "لا ينتهك سياسات Google" },
        { id: "privacy-compliant", text: "متوافق مع قوانين الخصوصية" },
        { id: "accurate-description", text: "الوصف دقيق ومفصل" },
      ],
    },
    {
      category: "الأصول المرئية",
      items: [
        { id: "high-quality-icon", text: "أيقونة عالية الجودة" },
        { id: "multiple-screenshots", text: "لقطات شاشة متنوعة" },
        { id: "feature-graphic-ready", text: "الرسم المميز جاهز" },
        { id: "consistent-branding", text: "هوية بصرية متسقة" },
      ],
    },
  ];

  const commonIssues = [
    {
      issue: "رفض بسبب انتهاك السياسات",
      solution: "راجع سياسات Google Play بعناية وتأكد من عدم وجود محتوى مخالف",
      prevention: "اقرأ السياسات قبل التطوير",
    },
    {
      issue: "مشاكل في الأذونات",
      solution: "احذف الأذونات غير المستخدمة وأضف توضيحات للأذونات الحساسة",
      prevention: "استخدم أقل الأذونات الممكنة",
    },
    {
      issue: "مشاكل في Target API",
      solution: "حدث التطبيق ليستهدف أحدث API Level مطلوب",
      prevention: "ابق مُطلعاً على متطلبات Google",
    },
    {
      issue: "جودة الأصول المرئية",
      solution: "استخدم صور عالية الجودة وتأكد من الأبعاد الصحيحة",
      prevention: "اتبع إرشادات التصميم من Google",
    },
  ];

  const bestPractices = [
    {
      title: "تحسين وصف التطبيق",
      tips: [
        "استخدم كلمات مفتاحية ذات صلة",
        "اكتب وصفاً واضحاً ومقنعاً",
        "أضف قائمة بالميزات الرئيسية",
        "استخدم تنسيق منظم وسهل القراءة",
      ],
    },
    {
      title: "تحسين الأصول المرئية",
      tips: [
        "استخدم لقطات شاشة تُظهر الميزات الرئيسية",
        "أضف نصوص توضيحية للصور",
        "استخدم ألوان جذابة ومتسقة",
        "تأكد من وضوح الصور على جميع الأحجام",
      ],
    },
    {
      title: "استراتيجية النشر",
      tips: [
        "ابدأ بإصدار تجريبي محدود",
        "اجمع تعليقات المستخدمين",
        "حدث التطبيق بانتظام",
        "راقب التقييمات والمراجعات",
      ],
    },
  ];

  const progressPercentage = (completedSteps.length / steps.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <a
                href="/dashboard"
                className="flex items-center text-blue-600 hover:text-blue-800"
              >
                <i className="fas fa-arrow-right text-xl ml-2"></i>
                <span className="font-medium">العودة إلى لوحة التحكم</span>
              </a>
            </div>
            <div className="flex items-center">
              <i className="fas fa-mobile-alt text-2xl text-blue-600 ml-2"></i>
              <span className="text-xl font-bold text-gray-800">
                دليل نشر التطبيق
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Introduction */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl p-8 mb-8">
          <div className="text-center">
            <i className="fas fa-rocket text-4xl mb-4"></i>
            <h1 className="text-3xl font-bold mb-4">
              دليل نشر تطبيق معالج الذكاء الاصطناعي
            </h1>
            <p className="text-xl text-blue-100 mb-6">
              دليل شامل خطوة بخطوة لنشر تطبيقك على Google Play Store
            </p>
            <div className="bg-white/10 rounded-lg p-4 max-w-2xl mx-auto">
              <div className="flex justify-between items-center mb-2">
                <span className="text-blue-100">التقدم الإجمالي</span>
                <span className="text-white font-semibold">
                  {Math.round(progressPercentage)}%
                </span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-3">
                <div
                  className="bg-white rounded-full h-3 transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <i className="fas fa-clock text-3xl text-blue-600 mb-2"></i>
            <h3 className="font-semibold text-gray-800">المدة الإجمالية</h3>
            <p className="text-2xl font-bold text-blue-600">5-7 أيام</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <i className="fas fa-dollar-sign text-3xl text-green-600 mb-2"></i>
            <h3 className="font-semibold text-gray-800">التكلفة</h3>
            <p className="text-2xl font-bold text-green-600">$25</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <i className="fas fa-star text-3xl text-yellow-500 mb-2"></i>
            <h3 className="font-semibold text-gray-800">معدل الموافقة</h3>
            <p className="text-2xl font-bold text-yellow-500">95%</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 text-center">
            <i className="fas fa-users text-3xl text-purple-600 mb-2"></i>
            <h3 className="font-semibold text-gray-800">الوصول</h3>
            <p className="text-2xl font-bold text-purple-600">2.5B+</p>
          </div>
        </div>

        {/* Prerequisites */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <i className="fas fa-list-check text-blue-600 ml-2"></i>
            المتطلبات الأساسية
          </h2>
          <p className="text-gray-600 mb-6">
            تأكد من توفر هذه العناصر قبل البدء في عملية النشر:
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {prerequisites.map((item) => (
              <div
                key={item.id}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="flex items-start">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center ml-3 mt-1 ${
                      item.required
                        ? "bg-red-100 text-red-600"
                        : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    <i
                      className={`fas ${
                        item.required ? "fa-exclamation" : "fa-info"
                      } text-sm`}
                    ></i>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                    {item.required && (
                      <span className="inline-block bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full mt-2">
                        مطلوب
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Step-by-Step Guide */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <i className="fas fa-route text-green-600 ml-2"></i>
            الدليل خطوة بخطوة
          </h2>
          <div className="space-y-6">
            {steps.map((step, index) => (
              <div key={step.id} className="relative">
                {index < steps.length - 1 && (
                  <div className="absolute right-6 top-16 w-0.5 h-16 bg-gray-200"></div>
                )}
                <div
                  className={`border-2 rounded-lg p-6 transition-all ${
                    completedSteps.includes(step.id)
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 hover:border-blue-300"
                  }`}
                >
                  <div className="flex items-start">
                    <button
                      onClick={() => toggleStep(step.id)}
                      className={`w-12 h-12 rounded-full flex items-center justify-center ml-4 transition-all ${
                        completedSteps.includes(step.id)
                          ? "bg-green-500 text-white"
                          : "bg-blue-100 text-blue-600 hover:bg-blue-200"
                      }`}
                    >
                      {completedSteps.includes(step.id) ? (
                        <i className="fas fa-check"></i>
                      ) : (
                        <span className="font-bold">{step.id}</span>
                      )}
                    </button>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">
                          {step.title}
                        </h3>
                        <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                          {step.duration}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-4">{step.description}</p>

                      <button
                        onClick={() =>
                          setExpandedSection(
                            expandedSection === step.id ? null : step.id
                          )
                        }
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        {expandedSection === step.id
                          ? "إخفاء التفاصيل"
                          : "عرض التفاصيل"}
                        <i
                          className={`fas fa-chevron-${
                            expandedSection === step.id ? "up" : "down"
                          } mr-2`}
                        ></i>
                      </button>

                      {expandedSection === step.id && (
                        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                          {step.id === 1 && (
                            <div className="space-y-4">
                              <h4 className="font-semibold">أيقونة التطبيق:</h4>
                              <ul className="list-disc list-inside text-gray-600 space-y-1 mr-4">
                                <li>الأبعاد: 512x512 بكسل</li>
                                <li>الصيغة: PNG بدون شفافية</li>
                                <li>الحجم: أقل من 1MB</li>
                                <li>تجنب النصوص والأشكال المعقدة</li>
                              </ul>
                              <h4 className="font-semibold mt-4">
                                لقطات الشاشة:
                              </h4>
                              <ul className="list-disc list-inside text-gray-600 space-y-1 mr-4">
                                <li>
                                  للهاتف: 320dp-3840dp العرض، 320dp-3840dp
                                  الارتفاع
                                </li>
                                <li>
                                  للتابليت: 600dp-3840dp العرض، 600dp-3840dp
                                  الارتفاع
                                </li>
                                <li>الصيغ المدعومة: JPEG أو PNG 24-bit</li>
                                <li>اعرض الميزات الرئيسية للتطبيق</li>
                              </ul>
                            </div>
                          )}
                          {step.id === 2 && (
                            <div className="space-y-4">
                              <h4 className="font-semibold">
                                خطوات إنشاء الحساب:
                              </h4>
                              <ol className="list-decimal list-inside text-gray-600 space-y-2 mr-4">
                                <li>انتقل إلى console.cloud.google.com</li>
                                <li>انقر على "إنشاء حساب مطور"</li>
                                <li>ادفع رسوم التسجيل (25 دولار)</li>
                                <li>اكمل التحقق من الهوية</li>
                                <li>اقبل اتفاقية المطور</li>
                              </ol>
                            </div>
                          )}
                          {step.id === 3 && (
                            <div className="space-y-4">
                              <h4 className="font-semibold">
                                معلومات التطبيق المطلوبة:
                              </h4>
                              <ul className="list-disc list-inside text-gray-600 space-y-1 mr-4">
                                <li>اسم التطبيق (30 حرف كحد أقصى)</li>
                                <li>الوصف القصير (80 حرف)</li>
                                <li>الوصف الطويل (4000 حرف)</li>
                                <li>فئة التطبيق</li>
                                <li>العلامات (كلمات مفتاحية)</li>
                                <li>معلومات الاتصال</li>
                                <li>رابط سياسة الخصوصية</li>
                              </ul>
                            </div>
                          )}
                          {step.id === 4 && (
                            <div className="space-y-4">
                              <h4 className="font-semibold">
                                متطلبات ملف APK/AAB:
                              </h4>
                              <ul className="list-disc list-inside text-gray-600 space-y-1 mr-4">
                                <li>استهداف API Level 31 أو أحدث</li>
                                <li>توقيع الملف بمفتاح صالح</li>
                                <li>حجم أقل من 150MB للAPK</li>
                                <li>تحسين الملف بـ ProGuard</li>
                                <li>تضمين الأذونات الضرورية فقط</li>
                              </ul>
                            </div>
                          )}
                          {step.id === 5 && (
                            <div className="space-y-4">
                              <h4 className="font-semibold">
                                أقسام تقييم المحتوى:
                              </h4>
                              <ul className="list-disc list-inside text-gray-600 space-y-1 mr-4">
                                <li>العنف والمحتوى المؤذي</li>
                                <li>المحتوى الجنسي</li>
                                <li>المواد الخطيرة</li>
                                <li>التفاعل مع المستخدمين</li>
                                <li>مشاركة المعلومات</li>
                              </ul>
                            </div>
                          )}
                          {step.id === 6 && (
                            <div className="space-y-4">
                              <h4 className="font-semibold">خيارات التوزيع:</h4>
                              <ul className="list-disc list-inside text-gray-600 space-y-1 mr-4">
                                <li>الدول المستهدفة</li>
                                <li>نموذج التسعير (مجاني/مدفوع)</li>
                                <li>المشتريات داخل التطبيق</li>
                                <li>الاشتراكات</li>
                                <li>التوزيع المرحلي</li>
                              </ul>
                            </div>
                          )}
                          {step.id === 7 && (
                            <div className="space-y-4">
                              <h4 className="font-semibold">عملية المراجعة:</h4>
                              <ul className="list-disc list-inside text-gray-600 space-y-1 mr-4">
                                <li>المراجعة الآلية: بضع دقائق</li>
                                <li>المراجعة اليدوية: 1-3 أيام</li>
                                <li>المراجعة الشاملة: حتى 7 أيام</li>
                                <li>ستتلقى إشعار بالنتيجة عبر البريد</li>
                              </ul>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Requirements Checklist */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <i className="fas fa-clipboard-check text-purple-600 ml-2"></i>
            قائمة التحقق التفصيلية
          </h2>
          <div className="space-y-6">
            {checklist.map((category) => (
              <div key={category.category}>
                <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b border-gray-200 pb-2">
                  {category.category}
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {category.items.map((item) => (
                    <div key={item.id} className="flex items-center">
                      <button
                        onClick={() => toggleChecklist(item.id)}
                        className={`w-5 h-5 rounded border-2 flex items-center justify-center ml-3 transition-colors ${
                          checkedItems.includes(item.id)
                            ? "bg-green-500 border-green-500 text-white"
                            : "border-gray-300 hover:border-green-500"
                        }`}
                      >
                        {checkedItems.includes(item.id) && (
                          <i className="fas fa-check text-xs"></i>
                        )}
                      </button>
                      <span
                        className={`${
                          checkedItems.includes(item.id)
                            ? "text-green-700 line-through"
                            : "text-gray-700"
                        }`}
                      >
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-blue-800 font-medium">
                التقدم في القائمة:{" "}
                {Math.round(
                  (checkedItems.length /
                    checklist.reduce(
                      (total, cat) => total + cat.items.length,
                      0
                    )) *
                    100
                )}
                %
              </span>
              <span className="text-blue-600">
                {checkedItems.length} من{" "}
                {checklist.reduce((total, cat) => total + cat.items.length, 0)}
              </span>
            </div>
          </div>
        </div>

        {/* Common Issues */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <i className="fas fa-exclamation-triangle text-orange-500 ml-2"></i>
            المشاكل الشائعة وحلولها
          </h2>
          <div className="space-y-6">
            {commonIssues.map((item, index) => (
              <div
                key={index}
                className="border border-orange-200 rounded-lg p-6 bg-orange-50"
              >
                <h3 className="font-semibold text-orange-800 mb-2 flex items-center">
                  <i className="fas fa-bug text-orange-600 ml-2"></i>
                  {item.issue}
                </h3>
                <div className="mb-4">
                  <h4 className="font-medium text-gray-800 mb-1">الحل:</h4>
                  <p className="text-gray-700">{item.solution}</p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-800 mb-1">الوقاية:</h4>
                  <p className="text-gray-600 text-sm">{item.prevention}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Best Practices */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <i className="fas fa-lightbulb text-yellow-500 ml-2"></i>
            أفضل الممارسات
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {bestPractices.map((practice, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-6"
              >
                <h3 className="font-semibold text-gray-800 mb-4">
                  {practice.title}
                </h3>
                <ul className="space-y-2">
                  {practice.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start">
                      <i className="fas fa-check-circle text-green-500 ml-2 mt-0.5 text-sm"></i>
                      <span className="text-gray-600 text-sm">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <i className="fas fa-calendar-alt text-indigo-600 ml-2"></i>
            الجدول الزمني المتوقع
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div>
                <h4 className="font-semibold text-blue-800">المراجعة الآلية</h4>
                <p className="text-blue-600 text-sm">فحص المتطلبات الأساسية</p>
              </div>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                بضع دقائق
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
              <div>
                <h4 className="font-semibold text-yellow-800">
                  المراجعة اليدوية
                </h4>
                <p className="text-yellow-600 text-sm">فحص المحتوى والسياسات</p>
              </div>
              <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                1-3 أيام
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
              <div>
                <h4 className="font-semibold text-purple-800">
                  المراجعة الشاملة
                </h4>
                <p className="text-purple-600 text-sm">
                  للتطبيقات الحساسة أو المعقدة
                </p>
              </div>
              <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                حتى 7 أيام
              </span>
            </div>
          </div>
        </div>

        {/* Resources */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <i className="fas fa-link text-teal-600 ml-2"></i>
            المراجع والموارد المفيدة
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">
                الوثائق الرسمية
              </h3>
              <div className="space-y-2">
                <a
                  href="#"
                  className="block text-blue-600 hover:text-blue-800 text-sm"
                >
                  <i className="fas fa-external-link-alt ml-1"></i>
                  سياسات Google Play
                </a>
                <a
                  href="#"
                  className="block text-blue-600 hover:text-blue-800 text-sm"
                >
                  <i className="fas fa-external-link-alt ml-1"></i>
                  إرشادات التصميم
                </a>
                <a
                  href="#"
                  className="block text-blue-600 hover:text-blue-800 text-sm"
                >
                  <i className="fas fa-external-link-alt ml-1"></i>
                  دليل المطور
                </a>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">أدوات مفيدة</h3>
              <div className="space-y-2">
                <a
                  href="#"
                  className="block text-blue-600 hover:text-blue-800 text-sm"
                >
                  <i className="fas fa-external-link-alt ml-1"></i>
                  محرر الأيقونات
                </a>
                <a
                  href="#"
                  className="block text-blue-600 hover:text-blue-800 text-sm"
                >
                  <i className="fas fa-external-link-alt ml-1"></i>
                  أداة لقطات الشاشة
                </a>
                <a
                  href="#"
                  className="block text-blue-600 hover:text-blue-800 text-sm"
                >
                  <i className="fas fa-external-link-alt ml-1"></i>
                  مولد سياسة الخصوصية
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainComponent;