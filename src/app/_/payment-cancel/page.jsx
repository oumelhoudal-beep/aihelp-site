"use client";
import React from "react";

function MainComponent() {
  const [selectedReason, setSelectedReason] = React.useState("");
  const [showFeedback, setShowFeedback] = React.useState(false);
  const [feedbackText, setFeedbackText] = React.useState("");

  const cancellationReasons = [
    {
      id: "changed_mind",
      title: "غيرت رأيي",
      description: "قررت عدم المتابعة مع الشراء في الوقت الحالي",
    },
    {
      id: "payment_issues",
      title: "مشاكل في الدفع",
      description: "واجهت صعوبات تقنية أثناء عملية الدفع",
    },
    {
      id: "wrong_plan",
      title: "اخترت الخطة الخاطئة",
      description: "أريد اختيار خطة مختلفة",
    },
    {
      id: "need_more_info",
      title: "أحتاج معلومات أكثر",
      description: "أريد معرفة المزيد عن الخدمة قبل الاشتراك",
    },
    {
      id: "technical_error",
      title: "خطأ تقني",
      description: "حدث خطأ غير متوقع أثناء المعالجة",
    },
  ];

  const handleRetryPayment = () => {
    window.location.href = "/payment";
  };

  const handleContactSupport = () => {
    window.location.href =
      "mailto:support@ai-processor.com?subject=مساعدة في الدفع&body=مرحباً، أحتاج مساعدة في عملية الدفع.";
  };

  const handleSubmitFeedback = () => {
    setShowFeedback(false);
    setFeedbackText("");
    alert("شكراً لك على ملاحظاتك! سنعمل على تحسين تجربة الدفع.");
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50"
      dir="rtl"
    >
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <a href="/" className="flex items-center">
                <i className="fas fa-robot text-2xl text-blue-600 ml-2"></i>
                <span className="text-xl font-bold text-gray-800">
                  معالج الذكاء الاصطناعي
                </span>
              </a>
            </div>
            <div className="flex items-center space-x-4 space-x-reverse">
              <a
                href="/account/signin"
                className="text-blue-600 hover:text-blue-800"
              >
                تسجيل الدخول
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-times-circle text-4xl text-red-500"></i>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            تم إلغاء عملية الدفع
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            لم تكتمل عملية الدفع. لا تقلق، لم يتم خصم أي مبلغ من حسابك.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            ما الذي حدث؟
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-bold text-blue-900 mb-4 flex items-center">
                <i className="fas fa-info-circle text-blue-600 ml-2"></i>
                أسباب محتملة للإلغاء
              </h3>
              <ul className="space-y-3 text-blue-800">
                <li className="flex items-start">
                  <i className="fas fa-circle text-xs text-blue-600 mt-2 ml-2"></i>
                  <span>ضغطت على زر "إلغاء" في صفحة PayPal</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-circle text-xs text-blue-600 mt-2 ml-2"></i>
                  <span>انتهت مهلة الجلسة (أكثر من 15 دقيقة)</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-circle text-xs text-blue-600 mt-2 ml-2"></i>
                  <span>مشكلة في الاتصال بالإنترنت</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-circle text-xs text-blue-600 mt-2 ml-2"></i>
                  <span>خطأ تقني مؤقت</span>
                </li>
              </ul>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <h3 className="text-lg font-bold text-green-900 mb-4 flex items-center">
                <i className="fas fa-shield-alt text-green-600 ml-2"></i>
                حسابك آمن
              </h3>
              <ul className="space-y-3 text-green-800">
                <li className="flex items-start">
                  <i className="fas fa-check text-green-600 mt-1 ml-2"></i>
                  <span>لم يتم خصم أي مبلغ من حسابك</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-600 mt-1 ml-2"></i>
                  <span>معلوماتك الشخصية محمية</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-600 mt-1 ml-2"></i>
                  <span>يمكنك المحاولة مرة أخرى بأمان</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-600 mt-1 ml-2"></i>
                  <span>لا توجد رسوم إضافية</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              هل يمكنك إخبارنا عن سبب الإلغاء؟ (اختياري)
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {cancellationReasons.map((reason) => (
                <label
                  key={reason.id}
                  className={`flex items-start p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedReason === reason.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="cancellation_reason"
                    value={reason.id}
                    checked={selectedReason === reason.id}
                    onChange={(e) => setSelectedReason(e.target.value)}
                    className="mt-1 ml-3"
                  />
                  <div>
                    <div className="font-medium text-gray-900">
                      {reason.title}
                    </div>
                    <div className="text-sm text-gray-600">
                      {reason.description}
                    </div>
                  </div>
                </label>
              ))}
            </div>

            {selectedReason && (
              <div className="mt-4">
                <button
                  onClick={() => setShowFeedback(true)}
                  className="text-blue-600 hover:text-blue-800 text-sm"
                >
                  إضافة تعليق إضافي
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleRetryPayment}
              className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
            >
              <i className="fab fa-paypal text-xl ml-2"></i>
              إعادة المحاولة
            </button>

            <button
              onClick={handleContactSupport}
              className="bg-gray-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-700 transition-colors flex items-center justify-center"
            >
              <i className="fas fa-headset text-lg ml-2"></i>
              تواصل مع الدعم
            </button>

            <a
              href="/"
              className="border border-gray-300 text-gray-700 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center"
            >
              <i className="fas fa-home text-lg ml-2"></i>
              العودة للرئيسية
            </a>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            هل تحتاج مساعدة؟
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-question-circle text-2xl text-blue-600"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                الأسئلة الشائعة
              </h3>
              <p className="text-gray-600 mb-4">
                تصفح الأسئلة الأكثر شيوعاً حول الدفع والاشتراك
              </p>
              <a
                href="/#faq"
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                عرض الأسئلة الشائعة
              </a>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-comments text-2xl text-green-600"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                الدردشة المباشرة
              </h3>
              <p className="text-gray-600 mb-4">
                تحدث مع فريق الدعم مباشرة للحصول على مساعدة فورية
              </p>
              <button className="text-green-600 hover:text-green-800 font-medium">
                بدء المحادثة
              </button>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-envelope text-2xl text-purple-600"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                البريد الإلكتروني
              </h3>
              <p className="text-gray-600 mb-4">
                أرسل لنا رسالة وسنرد عليك خلال 24 ساعة
              </p>
              <a
                href="mailto:support@ai-processor.com"
                className="text-purple-600 hover:text-purple-800 font-medium"
              >
                support@ai-processor.com
              </a>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">لا تفوت الفرصة!</h2>
          <p className="text-lg mb-6 opacity-90">
            احصل على وصول لامحدود لمعالج الذكاء الاصطناعي مع ضمان استرداد
            الأموال لمدة 30 يوماً
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleRetryPayment}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              جرب مرة أخرى الآن
            </button>
            <a
              href="/ai-processor"
              className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              جرب النسخة المجانية
            </a>
          </div>
        </div>
      </div>

      {showFeedback && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              شاركنا رأيك
            </h3>
            <textarea
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder="أخبرنا كيف يمكننا تحسين تجربة الدفع..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows="4"
            />
            <div className="flex space-x-3 space-x-reverse mt-4">
              <button
                onClick={() => setShowFeedback(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                إلغاء
              </button>
              <button
                onClick={handleSubmitFeedback}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                إرسال
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MainComponent;