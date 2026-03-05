"use client";
import React from "react";

function MainComponent() {
  const [activeStep, setActiveStep] = React.useState(0);
  const [completedSteps, setCompletedSteps] = React.useState([]);

  const toggleStepCompletion = (stepIndex) => {
    setCompletedSteps((prev) => {
      if (prev.includes(stepIndex)) {
        return prev.filter((index) => index !== stepIndex);
      } else {
        return [...prev, stepIndex];
      }
    });
  };

  const steps = [
    {
      title: "إعداد حساب مطور جوجل",
      duration: "30 دقيقة",
      icon: "fas fa-user-plus",
      color: "bg-blue-500",
      requirements: [
        "بريد إلكتروني جوجل",
        "بطاقة ائتمان صالحة",
        "رسوم التسجيل 25 دولار",
      ],
    },
    {
      title: "إعداد ملف التطبيق (APK/AAB)",
      duration: "45 دقيقة",
      icon: "fas fa-file-archive",
      color: "bg-green-500",
      requirements: [
        "Android Studio",
        "Java Development Kit",
        "مفتاح التوقيع الرقمي",
      ],
    },
    {
      title: "إعداد بيانات التطبيق",
      duration: "20 دقيقة",
      icon: "fas fa-info-circle",
      color: "bg-purple-500",
      requirements: ["صور للتطبيق", "وصف التطبيق", "سياسة الخصوصية"],
    },
    {
      title: "رفع التطبيق للمراجعة",
      duration: "15 دقيقة",
      icon: "fas fa-upload",
      color: "bg-orange-500",
      requirements: ["ملف APK/AAB", "معلومات التطبيق", "الموافقة على الشروط"],
    },
    {
      title: "مراجعة ونشر التطبيق",
      duration: "24-72 ساعة",
      icon: "fas fa-check-circle",
      color: "bg-emerald-500",
      requirements: ["انتظار مراجعة جوجل", "حل أي مشاكل", "نشر التطبيق"],
    },
  ];

  const downloadFiles = [
    {
      name: "Android App Bundle (AAB)",
      description: "ملف التطبيق الجاهز للنشر",
      icon: "fas fa-download",
      size: "15.2 MB",
      type: "AAB",
    },
    {
      name: "App Icons Pack",
      description: "حزمة أيقونات التطبيق بأحجام مختلفة",
      icon: "fas fa-images",
      size: "2.1 MB",
      type: "ZIP",
    },
    {
      name: "Screenshots Template",
      description: "قالب لقطات الشاشة للمتجر",
      icon: "fas fa-mobile-alt",
      size: "8.7 MB",
      type: "PSD",
    },
    {
      name: "Privacy Policy Template",
      description: "نموذج سياسة الخصوصية",
      icon: "fas fa-shield-alt",
      size: "245 KB",
      type: "PDF",
    },
  ];

  const troubleshootingTips = [
    {
      problem: "رفض التطبيق بسبب الأذونات",
      solution: "تأكد من طلب الأذونات الضرورية فقط وتوضيح سبب الحاجة إليها",
      icon: "fas fa-exclamation-triangle",
    },
    {
      problem: "مشكلة في التوقيع الرقمي",
      solution: "تأكد من استخدام مفتاح التوقيع الصحيح وأنه غير منتهي الصلاحية",
      icon: "fas fa-key",
    },
    {
      problem: "حجم التطبيق كبير جداً",
      solution: "استخدم Android App Bundle واضغط الصور والموارد",
      icon: "fas fa-compress",
    },
    {
      problem: "انتهاك سياسات المحتوى",
      solution: "راجع سياسات جوجل بلاي وتأكد من التوافق مع المعايير",
      icon: "fas fa-ban",
    },
  ];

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
              <a
                href="/blog"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                المدونة
              </a>
              <a
                href="/publish-app"
                className="text-gray-600 hover:text-blue-600 transition-colors"
              >
                لوحة النشر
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
            دليل نشر تطبيق معالج الذكاء الاصطناعي
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            دليل شامل خطوة بخطوة لنشر تطبيقك على متجر جوجل بلاي مع جميع
            المتطلبات والملفات اللازمة
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setActiveStep(0)}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <i className="fas fa-play mr-2"></i>
              ابدأ الدليل
            </button>
            <button className="border border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              <i className="fas fa-download mr-2"></i>
              تحميل الملفات
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-300">5</div>
              <div className="text-blue-100">خطوات رئيسية</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-300">2-3</div>
              <div className="text-blue-100">ساعات وقت</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-300">24-72</div>
              <div className="text-blue-100">ساعة مراجعة</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-300">99%</div>
              <div className="text-blue-100">معدل قبول</div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">تقدم العملية</h2>
            <div className="text-sm text-gray-600">
              {completedSteps.length} من {steps.length} خطوات مكتملة
            </div>
          </div>

          <div className="relative">
            <div className="flex items-center">
              {steps.map((step, index) => (
                <div key={index} className="flex-1 flex items-center">
                  <div className="relative">
                    <button
                      onClick={() => setActiveStep(index)}
                      className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-colors ${
                        completedSteps.includes(index)
                          ? "bg-green-500 border-green-500 text-white"
                          : activeStep === index
                          ? "border-blue-500 text-blue-500 bg-white"
                          : "border-gray-300 text-gray-400 bg-white"
                      }`}
                    >
                      {completedSteps.includes(index) ? (
                        <i className="fas fa-check"></i>
                      ) : (
                        <span className="text-sm font-bold">{index + 1}</span>
                      )}
                    </button>
                    {index < steps.length - 1 && (
                      <div
                        className={`absolute top-6 left-12 h-0.5 w-full ${
                          completedSteps.includes(index)
                            ? "bg-green-500"
                            : "bg-gray-300"
                        }`}
                      ></div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between mt-2">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="text-center"
                  style={{ width: `${100 / steps.length}%` }}
                >
                  <div className="text-xs text-gray-600">{step.title}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className={`${steps[activeStep]?.color} text-white p-6`}>
                <div className="flex items-center mb-4">
                  <i className={`${steps[activeStep]?.icon} text-3xl mr-4`}></i>
                  <div>
                    <h3 className="text-2xl font-bold">
                      الخطوة {activeStep + 1}: {steps[activeStep]?.title}
                    </h3>
                    <p className="opacity-90">
                      المدة المتوقعة: {steps[activeStep]?.duration}
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <button
                    onClick={() => toggleStepCompletion(activeStep)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                      completedSteps.includes(activeStep)
                        ? "bg-green-600 text-white"
                        : "bg-white bg-opacity-20 text-white hover:bg-opacity-30"
                    }`}
                  >
                    {completedSteps.includes(activeStep) ? (
                      <>
                        <i className="fas fa-check mr-2"></i>
                        مكتملة
                      </>
                    ) : (
                      <>
                        <i className="fas fa-square mr-2"></i>
                        وضع علامة كمكتملة
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="p-6">
                {activeStep === 0 && (
                  <div className="space-y-6">
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <div className="flex items-start">
                        <i className="fas fa-exclamation-triangle text-yellow-600 mt-1 mr-3"></i>
                        <div>
                          <h4 className="font-semibold text-yellow-800 mb-2">
                            مهم قبل البدء
                          </h4>
                          <p className="text-yellow-700 text-sm">
                            تحتاج إلى دفع رسوم التسجيل 25 دولار أمريكي (دفعة
                            واحدة) لإنشاء حساب مطور جوجل.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-4">
                        خطوات إنشاء حساب مطور جوجل:
                      </h4>

                      <div className="space-y-4">
                        <div className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">
                            1
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-800">
                              الانتقال إلى Google Play Console
                            </h5>
                            <p className="text-gray-600 text-sm mb-2">
                              اذهب إلى
                              <a
                                href="https://play.google.com/console"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:underline mx-1"
                              >
                                play.google.com/console
                              </a>
                              وسجل الدخول بحساب جوجل الخاص بك.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">
                            2
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-800">
                              إكمال معلومات الحساب
                            </h5>
                            <p className="text-gray-600 text-sm mb-2">
                              أدخل معلوماتك الشخصية أو معلومات الشركة بدقة.
                            </p>
                            <ul className="text-sm text-gray-600 space-y-1">
                              <li>• الاسم الكامل أو اسم الشركة</li>
                              <li>• العنوان الكامل</li>
                              <li>• رقم الهاتف</li>
                              <li>• نوع الحساب (شخصي أو تجاري)</li>
                            </ul>
                          </div>
                        </div>

                        <div className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">
                            3
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-800">
                              دفع رسوم التسجيل
                            </h5>
                            <p className="text-gray-600 text-sm mb-2">
                              ادفع رسوم التسجيل 25 دولار باستخدام بطاقة ائتمان
                              صالحة.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">
                            4
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-800">
                              الموافقة على الشروط
                            </h5>
                            <p className="text-gray-600 text-sm mb-2">
                              اقرأ ووافق على اتفاقية توزيع مطور Google Play.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-center">
                        <i className="fas fa-lightbulb text-green-600 mr-3"></i>
                        <div>
                          <h4 className="font-semibold text-green-800">
                            نصيحة مهمة
                          </h4>
                          <p className="text-green-700 text-sm">
                            احتفظ بمعلومات تسجيل الدخول في مكان آمن. ستحتاجها في
                            جميع المراحل التالية.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeStep === 1 && (
                  <div className="space-y-6">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="flex items-start">
                        <i className="fas fa-info-circle text-blue-600 mt-1 mr-3"></i>
                        <div>
                          <h4 className="font-semibold text-blue-800 mb-2">
                            حول ملف Android App Bundle (AAB)
                          </h4>
                          <p className="text-blue-700 text-sm">
                            AAB هو تنسيق النشر المفضل لجوجل بلاي. يوفر حجم تطبيق
                            أصغر وتحديثات أسرع للمستخدمين.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-4">
                        إعداد ملف التطبيق:
                      </h4>

                      <div className="space-y-4">
                        <div className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">
                            1
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-800">
                              تحميل ملف AAB الجاهز
                            </h5>
                            <p className="text-gray-600 text-sm mb-3">
                              استخدم ملف Android App Bundle المُعد مسبقاً
                              والموقع رقمياً.
                            </p>
                            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                              <i className="fas fa-download mr-2"></i>
                              تحميل ملف AAB (15.2 MB)
                            </button>
                          </div>
                        </div>

                        <div className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">
                            2
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-800">
                              التحقق من التوقيع الرقمي
                            </h5>
                            <p className="text-gray-600 text-sm mb-2">
                              تأكد من أن الملف موقع بشهادة صالحة لمدة 25 سنة على
                              الأقل.
                            </p>
                            <div className="bg-gray-100 rounded-lg p-3 font-mono text-sm text-gray-700">
                              SHA-256: a1b2c3d4e5f6g7h8...
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">
                            3
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-800">
                              فحص متطلبات النظام
                            </h5>
                            <p className="text-gray-600 text-sm mb-2">
                              تأكد من أن التطبيق يدعم:
                            </p>
                            <ul className="text-sm text-gray-600 space-y-1">
                              <li>• Android 5.0 (API level 21) فأحدث</li>
                              <li>• معمارية ARM64 و x86_64</li>
                              <li>• حد أقصى 150 MB للتطبيق الأساسي</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <div className="flex items-start">
                        <i className="fas fa-exclamation-circle text-red-600 mt-1 mr-3"></i>
                        <div>
                          <h4 className="font-semibold text-red-800 mb-2">
                            تحذير مهم
                          </h4>
                          <p className="text-red-700 text-sm">
                            لا تفقد مفتاح التوقيع الرقمي! إذا فقدته، لن تتمكن من
                            تحديث التطبيق في المستقبل.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeStep === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-4">
                        إعداد معلومات التطبيق:
                      </h4>

                      <div className="space-y-6">
                        <div className="border border-gray-200 rounded-lg p-4">
                          <h5 className="font-semibold text-gray-800 mb-3">
                            معلومات أساسية
                          </h5>
                          <div className="space-y-3">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                اسم التطبيق
                              </label>
                              <input
                                type="text"
                                value="معالج الذكاء الاصطناعي - AI Processor"
                                readOnly
                                className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                الوصف القصير
                              </label>
                              <textarea
                                value="أول تطبيق ذكي لمعالجة الفيديو والـ PDF بتقنية الذكاء الاصطناعي"
                                readOnly
                                rows="2"
                                className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-4">
                          <h5 className="font-semibold text-gray-800 mb-3">
                            الوصف التفصيلي
                          </h5>
                          <textarea
                            value={`🤖 معالج الذكاء الاصطناعي - الحل الشامل لمعالجة المحتوى

✨ الميزات الرئيسية:
• تحويل الفيديو إلى PDF بدقة عالية
• ترجمة الفيديو بين 9 لغات مختلفة  
• تحويل PDF إلى صوت بجودة طبيعية
• واجهة ChatGPT سهلة الاستخدام
• دعم كامل للغة العربية

🎯 لماذا تختار تطبيقنا؟
• تقنيات الذكاء الاصطناعي المتقدمة
• معالجة فورية وسريعة
• دقة عالية في النتائج
• واجهة بديهية وسهلة

💎 الاشتراكات:
• نسخة مجانية محدودة
• اشتراك مميز بميزات متقدمة
• معالجة غير محدودة للمشتركين

📱 متطلبات النظام:
• Android 5.0 فأحدث
• 2 جيجا رام كحد أدنى
• اتصال بالإنترنت

🔒 الخصوصية والأمان:
• تشفير جميع البيانات
• عدم حفظ الملفات الشخصية
• امتثال كامل لمعايير الخصوصية`}
                            readOnly
                            rows="10"
                            className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50 text-sm"
                          />
                        </div>

                        <div className="border border-gray-200 rounded-lg p-4">
                          <h5 className="font-semibold text-gray-800 mb-3">
                            الكلمات المفتاحية
                          </h5>
                          <div className="flex flex-wrap gap-2">
                            {[
                              "الذكاء الاصطناعي",
                              "معالج",
                              "PDF",
                              "فيديو",
                              "ترجمة",
                              "صوت",
                              "عربي",
                            ].map((keyword, index) => (
                              <span
                                key={index}
                                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                              >
                                {keyword}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="border border-gray-200 rounded-lg p-4">
                          <h5 className="font-semibold text-gray-800 mb-3">
                            التصنيف والمحتوى
                          </h5>
                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                الفئة
                              </label>
                              <select className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50">
                                <option>الإنتاجية (Productivity)</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                تقييم المحتوى
                              </label>
                              <select className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50">
                                <option>للجميع (Everyone)</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex items-center">
                        <i className="fas fa-check-circle text-green-600 mr-3"></i>
                        <div>
                          <h4 className="font-semibold text-green-800">
                            جاهز للخطوة التالية
                          </h4>
                          <p className="text-green-700 text-sm">
                            جميع المعلومات المطلوبة جاهزة. يمكنك الانتقال لرفع
                            التطبيق.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeStep === 3 && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-4">
                        رفع التطبيق إلى Google Play Console:
                      </h4>

                      <div className="space-y-4">
                        <div className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">
                            1
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-800">
                              إنشاء تطبيق جديد
                            </h5>
                            <p className="text-gray-600 text-sm mb-2">
                              في Google Play Console، اضغط على "إنشاء تطبيق"
                              واختر التفاصيل التالية:
                            </p>
                            <ul className="text-sm text-gray-600 space-y-1">
                              <li>• اسم التطبيق: معالج الذكاء الاصطناعي</li>
                              <li>• اللغة الافتراضية: العربية</li>
                              <li>• نوع التطبيق: تطبيق</li>
                              <li>• مجاني أم مدفوع: مجاني</li>
                            </ul>
                          </div>
                        </div>

                        <div className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">
                            2
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-800">
                              رفع ملف AAB
                            </h5>
                            <p className="text-gray-600 text-sm mb-2">
                              اذهب إلى "الإصدارات" &gt; "الإنتاج" واضغط على
                              "إنشاء إصدار جديد".
                            </p>
                            <div className="bg-gray-100 rounded-lg p-3">
                              <p className="text-sm text-gray-700 mb-2">
                                اسحب وأفلت ملف AAB أو اضغط لتحديده:
                              </p>
                              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                                <i className="fas fa-cloud-upload-alt text-2xl text-gray-400 mb-2"></i>
                                <p className="text-sm text-gray-500">
                                  ai-processor-release.aab
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">
                            3
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-800">
                              ملء معلومات الإصدار
                            </h5>
                            <div className="space-y-3">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                  اسم الإصدار
                                </label>
                                <input
                                  type="text"
                                  value="الإصدار الأول - معالج الذكاء الاصطناعي"
                                  readOnly
                                  className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                  ملاحظات الإصدار
                                </label>
                                <textarea
                                  value={`🎉 الإطلاق الأول لمعالج الذكاء الاصطناعي!

✨ الميزات المتاحة:
• تحويل الفيديو إلى PDF
• ترجمة الفيديو لـ 9 لغات
• تحويل PDF إلى صوت طبيعي
• واجهة ChatGPT سهلة الاستخدام

🔧 تحسينات الإصدار:
• واجهة مستخدم محسّنة
• أداء أسرع في المعالجة
• دعم كامل للغة العربية`}
                                  readOnly
                                  rows="6"
                                  className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50 text-sm"
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">
                            4
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-800">
                              مراجعة وحفظ
                            </h5>
                            <p className="text-gray-600 text-sm mb-2">
                              راجع جميع المعلومات واضغط على "حفظ" ثم "مراجعة
                              الإصدار".
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <div className="flex items-start">
                        <i className="fas fa-clock text-yellow-600 mt-1 mr-3"></i>
                        <div>
                          <h4 className="font-semibold text-yellow-800 mb-2">
                            وقت المعالجة
                          </h4>
                          <p className="text-yellow-700 text-sm">
                            قد يستغرق رفع ومعالجة ملف AAB من 5-15 دقيقة حسب حجم
                            الملف وسرعة الإنترنت.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeStep === 4 && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-4">
                        مراجعة ونشر التطبيق:
                      </h4>

                      <div className="space-y-4">
                        <div className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">
                            1
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-800">
                              إكمال جميع الأقسام المطلوبة
                            </h5>
                            <p className="text-gray-600 text-sm mb-2">
                              تأكد من إكمال الأقسام التالية:
                            </p>
                            <div className="space-y-2">
                              {[
                                { name: "محتوى التطبيق", status: "مكتمل" },
                                { name: "تصنيف المحتوى", status: "مكتمل" },
                                { name: "الجمهور المستهدف", status: "مكتمل" },
                                {
                                  name: "أخبار وسياسة البيانات",
                                  status: "مكتمل",
                                },
                                { name: "الاختبار الداخلي", status: "اختياري" },
                              ].map((section, index) => (
                                <div
                                  key={index}
                                  className="flex items-center text-sm"
                                >
                                  <i className="fas fa-check-circle text-green-500 mr-2"></i>
                                  <span className="text-gray-700">
                                    {section.name}
                                  </span>
                                  <span className="text-green-600 mr-auto">
                                    {section.status}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">
                            2
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-800">
                              إرسال للمراجعة
                            </h5>
                            <p className="text-gray-600 text-sm mb-3">
                              اذهب إلى صفحة "نظرة عامة على الإصدار" واضغط على
                              "بدء طرح إلى الإنتاج".
                            </p>
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                              <h6 className="font-semibold text-blue-800 mb-2">
                                معلومات الطرح:
                              </h6>
                              <ul className="text-sm text-blue-700 space-y-1">
                                <li>• نسبة الطرح: 100% (جميع المستخدمين)</li>
                                <li>• التوقيت: فوري بعد الموافقة</li>
                                <li>• التحديثات: تلقائية</li>
                              </ul>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">
                            3
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-800">
                              انتظار مراجعة جوجل
                            </h5>
                            <p className="text-gray-600 text-sm mb-3">
                              ستتلقى بريد إلكتروني بنتيجة المراجعة خلال 24-72
                              ساعة.
                            </p>

                            <div className="grid md:grid-cols-2 gap-3">
                              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                                <div className="flex items-center mb-2">
                                  <i className="fas fa-check-circle text-green-600 mr-2"></i>
                                  <span className="font-semibold text-green-800">
                                    إذا تم قبول التطبيق
                                  </span>
                                </div>
                                <ul className="text-sm text-green-700 space-y-1">
                                  <li>• النشر تلقائياً في المتجر</li>
                                  <li>• إشعار بالبريد الإلكتروني</li>
                                  <li>• ظهور في نتائج البحث</li>
                                </ul>
                              </div>

                              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                                <div className="flex items-center mb-2">
                                  <i className="fas fa-times-circle text-red-600 mr-2"></i>
                                  <span className="font-semibold text-red-800">
                                    إذا تم رفض التطبيق
                                  </span>
                                </div>
                                <ul className="text-sm text-red-700 space-y-1">
                                  <li>• تفاصيل سبب الرفض</li>
                                  <li>• إرشادات للإصلاح</li>
                                  <li>• إعادة التقديم مجاناً</li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">
                            4
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-800">
                              متابعة الأداء
                            </h5>
                            <p className="text-gray-600 text-sm mb-2">
                              بعد النشر، راقب أداء التطبيق من خلال:
                            </p>
                            <ul className="text-sm text-gray-600 space-y-1">
                              <li>• إحصائيات التحميل والتثبيت</li>
                              <li>• التقييمات والمراجعات</li>
                              <li>• تقارير الأخطاء والتعطل</li>
                              <li>• إحصائيات الاستخدام</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                      <div className="flex items-center">
                        <i className="fas fa-trophy text-emerald-600 mr-3"></i>
                        <div>
                          <h4 className="font-semibold text-emerald-800">
                            مبروك! اكتملت العملية
                          </h4>
                          <p className="text-emerald-700 text-sm">
                            تم إرسال تطبيقك للمراجعة بنجاح. ستتلقى النتيجة
                            قريباً في بريدك الإلكتروني.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="border-t border-gray-200 px-6 py-4">
                <div className="flex justify-between">
                  <button
                    onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                    disabled={activeStep === 0}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <i className="fas fa-chevron-right mr-2"></i>
                    السابق
                  </button>

                  <button
                    onClick={() =>
                      setActiveStep(Math.min(steps.length - 1, activeStep + 1))
                    }
                    disabled={activeStep === steps.length - 1}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    التالي
                    <i className="fas fa-chevron-left mr-2"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                <i className="fas fa-list-check text-blue-600 mr-2"></i>
                متطلبات هذه الخطوة
              </h3>
              <ul className="space-y-2">
                {steps[activeStep]?.requirements.map((req, index) => (
                  <li key={index} className="flex items-center text-sm">
                    <i className="fas fa-check text-green-500 mr-2"></i>
                    <span className="text-gray-700">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                <i className="fas fa-download text-blue-600 mr-2"></i>
                ملفات للتحميل
              </h3>
              <div className="space-y-3">
                {downloadFiles.map((file, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <i className={`${file.icon} text-blue-600 mr-3`}></i>
                        <div>
                          <h4 className="text-sm font-semibold text-gray-800">
                            {file.name}
                          </h4>
                          <p className="text-xs text-gray-600">
                            {file.description}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-gray-500">{file.size}</div>
                        <button className="text-blue-600 hover:text-blue-800 text-xs">
                          <i className="fas fa-download"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                <i className="fas fa-lightbulb text-yellow-500 mr-2"></i>
                نصائح سريعة
              </h3>
              <div className="space-y-3 text-sm">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-blue-800">
                    <strong>نصيحة:</strong> احتفظ بنسخة احتياطية من مفتاح
                    التوقيع في مكان آمن.
                  </p>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <p className="text-green-800">
                    <strong>مهم:</strong> اقرأ سياسات Google Play بعناية لتجنب
                    الرفض.
                  </p>
                </div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <p className="text-yellow-800">
                    <strong>تذكير:</strong> يمكن أن تستغرق المراجعة حتى 7 أيام
                    في بعض الحالات.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            حل المشاكل الشائعة
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {troubleshootingTips.map((tip, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <i className={`${tip.icon} text-2xl text-red-500 mt-1`}></i>
                  </div>
                  <div className="mr-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      {tip.problem}
                    </h3>
                    <p className="text-gray-600">{tip.solution}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">هل تحتاج مساعدة إضافية؟</h3>
          <p className="mb-6 text-blue-100">
            فريق الدعم جاهز لمساعدتك في أي خطوة من عملية النشر
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              <i className="fas fa-envelope mr-2"></i>
              راسلنا على البريد
            </button>
            <button className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              <i className="fas fa-phone mr-2"></i>
              اتصل بنا الآن
            </button>
            <a
              href="/ai-processor"
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              <i className="fas fa-play mr-2"></i>
              جرب التطبيق
            </a>
          </div>
        </div>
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
                    لوحة النشر
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">المطورين</h4>
              <ul className="space-y-2">
                <li>
                  <a href="/publish-guide" className="text-white">
                    دليل النشر
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    API
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    SDK
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    دعم تقني
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">الدعم</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    مركز المساعدة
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
                    تقرير مشكلة
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    حالة الخدمة
                  </a>
                </li>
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