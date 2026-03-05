"use client";
import React from "react";

function MainComponent() {
  const [planDetails, setPlanDetails] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    // Get payment details from URL parameters or localStorage
    const urlParams = new URLSearchParams(window.location.search);
    const paymentId = urlParams.get("paymentId");
    const planType =
      urlParams.get("planType") || localStorage.getItem("selectedPlan");

    // Simulate fetching payment confirmation
    setTimeout(() => {
      const plans = {
        monthly: {
          name: "الخطة الشهرية",
          price: 10,
          period: "شهر",
          features: [
            "معالجة ملفات غير محدودة",
            "دعم جميع صيغ الفيديو",
            "تحويل PDF إلى صوت",
            "دعم متعدد اللغات (9 لغات)",
            "ترجمة الفيديو",
            "دعم فني مميز",
          ],
        },
        annual: {
          name: "الخطة السنوية",
          price: 100,
          period: "سنة",
          features: [
            "كل ما في الخطة الشهرية",
            "وفر 20$ مقارنة بالشهرية",
            "دعم فني مميز",
            "وصول مبكر للميزات الجديدة",
            "تحليلات متقدمة",
            "مدير حساب مخصص",
          ],
        },
      };

      setPlanDetails({
        ...plans[planType || "monthly"],
        paymentId:
          paymentId ||
          "PAY-" + Math.random().toString(36).substr(2, 9).toUpperCase(),
        date: new Date().toLocaleDateString("ar-SA"),
        nextBilling: new Date(
          Date.now() + (planType === "annual" ? 365 : 30) * 24 * 60 * 60 * 1000
        ).toLocaleDateString("ar-SA"),
      });
      setIsLoading(false);
    }, 1500);
  }, []);

  if (isLoading) {
    return (
      <div
        className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center"
        dir="rtl"
      >
        <div className="text-center">
          <i className="fas fa-spinner fa-spin text-4xl text-blue-600 mb-4"></i>
          <p className="text-gray-600">جاري تأكيد الدفع...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50"
      dir="rtl"
    >
      {/* Header */}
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
                href="/ai-processor"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                ابدأ الاستخدام
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Success Animation */}
        <div className="text-center mb-12">
          <div className="relative inline-block">
            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <i className="fas fa-check text-4xl text-white"></i>
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-500 rounded-full animate-bounce"></div>
            <div
              className="absolute -bottom-2 -left-2 w-6 h-6 bg-purple-500 rounded-full animate-bounce"
              style={{ animationDelay: "0.5s" }}
            ></div>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🎉 تم الدفع بنجاح!
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            مرحباً بك في النسخة المميزة من معالج الذكاء الاصطناعي. حسابك الآن
            مفعل ويمكنك الاستفادة من جميع الميزات المتقدمة.
          </p>
        </div>

        {/* Payment Details Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">تفاصيل الدفع</h2>
            <div className="flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full">
              <i className="fas fa-check-circle ml-1"></i>
              <span className="text-sm font-semibold">مؤكد</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                معلومات الاشتراك
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">الخطة:</span>
                  <span className="font-semibold text-gray-900">
                    {planDetails?.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">المبلغ:</span>
                  <span className="font-semibold text-gray-900">
                    ${planDetails?.price}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">تاريخ الدفع:</span>
                  <span className="font-semibold text-gray-900">
                    {planDetails?.date}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">التجديد التالي:</span>
                  <span className="font-semibold text-gray-900">
                    {planDetails?.nextBilling}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">رقم المعاملة:</span>
                  <span className="font-mono text-sm text-gray-900">
                    {planDetails?.paymentId}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                الميزات المفعلة
              </h3>
              <ul className="space-y-2">
                {planDetails?.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <i className="fas fa-check text-green-500 ml-2"></i>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl text-white p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-center">
            الخطوات التالية
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-play text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold mb-2">ابدأ الاستخدام</h3>
              <p className="text-blue-100 text-sm">
                توجه إلى المعالج الذكي وابدأ في رفع ملفاتك
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-book text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold mb-2">تعلم الميزات</h3>
              <p className="text-blue-100 text-sm">
                اطلع على دليل المستخدم لاستكشاف جميع الإمكانيات
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-headset text-2xl"></i>
              </div>
              <h3 className="text-lg font-semibold mb-2">احصل على الدعم</h3>
              <p className="text-blue-100 text-sm">
                فريق الدعم متاح 24/7 لمساعدتك
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <a
            href="/ai-processor"
            className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors text-center flex items-center justify-center"
          >
            <i className="fas fa-rocket ml-2"></i>
            ابدأ استخدام المعالج الذكي
          </a>
          <a
            href="/account/dashboard"
            className="border border-blue-600 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors text-center flex items-center justify-center"
          >
            <i className="fas fa-tachometer-alt ml-2"></i>
            لوحة التحكم
          </a>
        </div>

        {/* Support Section */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            هل تحتاج مساعدة؟
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <i className="fas fa-question-circle text-3xl text-blue-600 mb-4"></i>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                الأسئلة الشائعة
              </h3>
              <p className="text-gray-600 mb-4">
                ابحث عن إجابات للأسئلة الأكثر شيوعاً
              </p>
              <a
                href="/#faq"
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                عرض الأسئلة الشائعة
              </a>
            </div>
            <div className="text-center">
              <i className="fas fa-envelope text-3xl text-green-600 mb-4"></i>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                تواصل معنا
              </h3>
              <p className="text-gray-600 mb-4">راسلنا عبر البريد الإلكتروني</p>
              <a
                href="mailto:support@aiprocessor.com"
                className="text-green-600 hover:text-green-800 font-medium"
              >
                support@aiprocessor.com
              </a>
            </div>
            <div className="text-center">
              <i className="fas fa-comments text-3xl text-purple-600 mb-4"></i>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                الدردشة المباشرة
              </h3>
              <p className="text-gray-600 mb-4">تحدث مع فريق الدعم مباشرة</p>
              <button className="text-purple-600 hover:text-purple-800 font-medium">
                ابدأ المحادثة
              </button>
            </div>
          </div>
        </div>

        {/* Receipt Download */}
        <div className="text-center mt-8">
          <button className="inline-flex items-center text-gray-600 hover:text-gray-800 transition-colors">
            <i className="fas fa-download ml-2"></i>
            تحميل إيصال الدفع (PDF)
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-4">
            <i className="fas fa-robot text-2xl ml-2"></i>
            <span className="text-xl font-bold">معالج الذكاء الاصطناعي</span>
          </div>
          <p className="text-gray-400 mb-4">
            شكراً لك على ثقتك بنا. نحن متحمسون لمساعدتك في تحقيق أهدافك.
          </p>
          <div className="flex justify-center space-x-6 space-x-reverse">
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              سياسة الخصوصية
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              شروط الاستخدام
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              تواصل معنا
            </a>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes bounce {
          0%, 20%, 53%, 80%, 100% {
            transform: translate3d(0,0,0);
          }
          40%, 43% {
            transform: translate3d(0,-30px,0);
          }
          70% {
            transform: translate3d(0,-15px,0);
          }
          90% {
            transform: translate3d(0,-4px,0);
          }
        }
        
        .animate-bounce {
          animation: bounce 2s infinite;
        }
      `}</style>
    </div>
  );
}

export default MainComponent;