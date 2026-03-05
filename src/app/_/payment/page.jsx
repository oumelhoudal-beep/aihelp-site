"use client";
import React from "react";

function MainComponent() {
  const [selectedPlan, setSelectedPlan] = React.useState("monthly");
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [error, setError] = React.useState("");
  const [user, setUser] = React.useState(null);

  React.useEffect(() => {
    // Simulate fetching user data
    const fetchUser = async () => {
      try {
        // Simulate a delay
        await new Promise((resolve) => setTimeout(resolve, 1000));
        // Set user data if authentication is enabled
        // setUser({ name: "John Doe" }); // Uncomment this line if user data is available
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUser();
  }, []);

  const plans = {
    monthly: {
      name: "الخطة الشهرية",
      price: 10,
      period: "شهر",
      description: "مثالية للاستخدام المنتظم",
      features: [
        "معالجة ملفات غير محدودة",
        "دعم جميع صيغ الفيديو",
        "تحويل PDF إلى صوت",
        "دعم متعدد اللغات (9 لغات)",
        "ترجمة الفيديو",
        "دعم فني مميز",
        "بلا حدود لحجم الملفات",
        "ميزات الذكاء الاصطناعي المتقدمة",
      ],
    },
    annual: {
      name: "الخطة السنوية",
      price: 100,
      period: "سنة",
      description: "أفضل قيمة - وفر 20$ سنوياً!",
      features: [
        "كل ما في الخطة الشهرية",
        "وفر 20$ مقارنة بالشهرية",
        "دعم فني مميز",
        "وصول مبكر للميزات الجديدة",
        "تحليلات متقدمة",
        "تكاملات مخصصة",
        "مدير حساب مخصص",
        "تخزين ملفات موسع",
      ],
    },
  };

  const handlePayment = async () => {
    if (!user) {
      window.location.href = "/account/signin";
      return;
    }

    setIsProcessing(true);
    setError("");

    try {
      const response = await fetch("/api/create-paypal-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          planType: selectedPlan,
        }),
      });

      const data = await response.json();

      if (data.success && data.approvalUrl) {
        // Redirect to PayPal for payment approval
        window.location.href = data.approvalUrl;
      } else {
        setError(data.error || "فشل في معالجة الدفع");
      }
    } catch (error) {
      console.error("Payment error:", error);
      setError("حدث خطأ ما. يرجى المحاولة مرة أخرى.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50"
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
              {user ? (
                <span className="text-gray-600">مرحباً، {user.name}</span>
              ) : (
                <a
                  href="/account/signin"
                  className="text-blue-600 hover:text-blue-800"
                >
                  تسجيل الدخول
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">اختر خطتك</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            افتح إمكانيات لا محدودة لمعالجة الفيديو و PDF بالذكاء الاصطناعي مع
            خططنا المميزة
          </p>
        </div>

        {/* PayPal Setup Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-bold text-blue-900 mb-4 flex items-center">
            <i className="fab fa-paypal text-2xl ml-2"></i>🧾 الخطوة 1: تفعيل
            حسابك PayPal لاستقبال الأموال
          </h3>
          <div className="space-y-3 text-blue-800">
            <p></p>
            <p className="mr-4">
              🔗{" "}
              <a
                href="https://www.paypal.com/businessmanage"
                target="_blank"
                className="text-blue-600 underline"
              ></a>
            </p>
            <p>
              2. تأكد أن حسابك <strong>من نوع Business Account</strong> (وليس
              شخصي).
            </p>
            <p className="mr-4">
              إذا كان شخصياً، يمكنك ترقيته بسهولة من الإعدادات.
            </p>
            <p>
              3. اربط حسابك البنكي أو بطاقة MasterCard/Visa (PayPal سيطلبها
              لتفعيل السحب).
            </p>
            <p>4. فعّل البريد الإلكتروني ورقم الهاتف المرتبطين بالحساب.</p>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-bold text-green-900 mb-4">
            🔐 الخطوة 2: الحصول على مفاتيح PayPal (الحقيقية)
          </h3>
          <div className="space-y-3 text-green-800">
            <p>
              1. ادخل إلى:{" "}
              <a
                href="https://developer.paypal.com/dashboard/applications/live"
                target="_blank"
                className="text-green-600 underline"
              >
                https://developer.paypal.com/dashboard/applications/live
              </a>
            </p>
            <p>
              2. اضغط على <strong>"Create App"</strong>.
            </p>
            <p>
              3. اختر اسماً للتطبيق، مثل:{" "}
              <code className="bg-green-100 px-2 py-1 rounded">
                AI Processor Payments
              </code>
            </p>
            <p>
              4. بعد الإنشاء، احفظ المفاتيح في ملف البيئة{" "}
              <code className="bg-green-100 px-2 py-1 rounded">.env</code>:
            </p>
            <pre className="bg-green-100 p-3 rounded mt-2 text-sm">
              {`PAYPAL_CLIENT_ID=مفتاحك_الحقيقي_من_PayPal
PAYPAL_CLIENT_SECRET=المفتاح_السري_من_PayPal
APP_URL=https://yourwebsite.com`}
            </pre>
          </div>
        </div>

        <div className="flex justify-center mb-8">
          <div className="bg-gray-100 rounded-lg p-1 flex">
            <button
              onClick={() => setSelectedPlan("monthly")}
              className={`px-6 py-2 rounded-md font-medium transition-all ${
                selectedPlan === "monthly"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              شهرية
            </button>
            <button
              onClick={() => setSelectedPlan("annual")}
              className={`px-6 py-2 rounded-md font-medium transition-all relative ${
                selectedPlan === "annual"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              سنوية
              <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                وفر 20$
              </span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {Object.entries(plans).map(([key, plan]) => (
            <div
              key={key}
              className={`relative bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 ${
                selectedPlan === key
                  ? "border-blue-500 scale-105 shadow-xl"
                  : "border-gray-200 hover:border-blue-300"
              }`}
            >
              {key === "annual" && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-green-400 to-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    الأكثر شعبية
                  </span>
                </div>
              )}

              <div className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="flex items-center justify-center">
                    <span className="text-5xl font-bold text-gray-900">
                      ${plan.price}
                    </span>
                    <span className="text-gray-600 mr-2">/{plan.period}</span>
                  </div>
                  {key === "annual" && (
                    <p className="text-green-600 text-sm mt-2 font-medium">
                      أي فقط 8.33$ شهرياً!
                    </p>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <i className="fas fa-check text-green-500 ml-3"></i>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => {
                    setSelectedPlan(key);
                    handlePayment();
                  }}
                  disabled={isProcessing}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center ${
                    selectedPlan === key
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  } ${isProcessing ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {isProcessing ? (
                    <div className="flex items-center justify-center">
                      <i className="fas fa-spinner fa-spin ml-2"></i>
                      جاري المعالجة...
                    </div>
                  ) : (
                    <>
                      <i className="fab fa-paypal text-xl ml-2"></i>
                      ادفع بـ PayPal - ${plan.price}/{plan.period}
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <i className="fas fa-exclamation-triangle text-red-500 ml-2"></i>
              <span className="text-red-700">{error}</span>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
            ما تحصل عليه مع النسخة المميزة
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-video text-2xl text-blue-600"></i>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                معالجة الفيديو
              </h4>
              <p className="text-gray-600">
                تحويل الفيديوهات إلى PDF، ترجمة بين اللغات، واستخراج المحتوى
                بالذكاء الاصطناعي
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-file-pdf text-2xl text-green-600"></i>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                PDF إلى صوت
              </h4>
              <p className="text-gray-600">
                تحويل أي ملف PDF إلى صوت طبيعي بلغات متعددة
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-language text-2xl text-purple-600"></i>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                متعدد اللغات
              </h4>
              <p className="text-gray-600">
                دعم 9 لغات بما في ذلك العربية والإنجليزية والفرنسية وأكثر
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <div className="inline-flex items-center bg-white rounded-lg shadow-md px-6 py-3">
            <i className="fab fa-paypal text-blue-500 text-xl ml-2"></i>
            <span className="text-gray-700 font-medium">
              دفع آمن مدعوم بـ PayPal
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainComponent;