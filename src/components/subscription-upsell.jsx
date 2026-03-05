"use client";
import React from "react";



export default function Index() {
  return (function MainComponent({ redirectURL }) {
  const [loading, setLoading] = useState(false);
  const { data: user, loading: userLoading } = useUser();

  const handleCheckout = async () => {
    if (!userLoading && user) {
      // توجيه إلى صفحة الدفع الجديدة بدلاً من Stripe Checkout
      window.location.href = "/payment";
    } else {
      // توجيه لتسجيل الدخول مع العودة لصفحة الدفع
      window.location.href = "/account/signin?callbackUrl=/payment";
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-lg p-8 text-white text-center">
      <div className="mb-6">
        <i className="fas fa-crown text-4xl text-yellow-400 mb-4"></i>
        <h2 className="text-3xl font-bold mb-2">الاشتراك المميز</h2>
        <p className="text-blue-100">احصل على وصول غير محدود لجميع الميزات</p>
      </div>

      <div className="bg-white/10 rounded-lg p-6 mb-6">
        <div className="flex items-center justify-center mb-4">
          <span className="text-4xl font-bold">$5</span>
          <span className="text-lg text-blue-200 mr-2">/شهر</span>
        </div>
        <div className="text-sm text-blue-200 mb-4">أو $50/سنة (وفر 17%)</div>

        <div className="space-y-2 text-sm text-left">
          <div className="flex items-center">
            <i className="fas fa-check text-green-400 mr-2"></i>
            <span>معالجة غير محدودة للـ PDF</span>
          </div>
          <div className="flex items-center">
            <i className="fas fa-check text-green-400 mr-2"></i>
            <span>جودة صوت عالية HD</span>
          </div>
          <div className="flex items-center">
            <i className="fas fa-check text-green-400 mr-2"></i>
            <span>دعم 8 لغات</span>
          </div>
          <div className="flex items-center">
            <i className="fas fa-check text-green-400 mr-2"></i>
            <span>موسيقى خلفية وتأثيرات</span>
          </div>
        </div>
      </div>

      <button
        onClick={handleCheckout}
        disabled={loading || userLoading}
        className="w-full bg-white text-blue-600 py-4 px-6 rounded-lg font-bold text-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {loading || userLoading ? (
          <div className="flex items-center justify-center">
            <i className="fas fa-spinner fa-spin mr-2"></i>
            جاري التحميل...
          </div>
        ) : user ? (
          <div className="flex items-center justify-center">
            <i className="fas fa-credit-card mr-2"></i>
            اشترك الآن - دفع آمن
          </div>
        ) : (
          <div className="flex items-center justify-center">
            <i className="fas fa-user mr-2"></i>
            سجل دخولك للاشتراك
          </div>
        )}
      </button>

      <div className="mt-4 flex items-center justify-center space-x-4 space-x-reverse text-blue-200">
        <i className="fab fa-cc-visa text-2xl"></i>
        <i className="fab fa-cc-mastercard text-2xl"></i>
        <i className="fab fa-stripe text-2xl"></i>
      </div>
      <p className="text-xs text-blue-200 mt-2">
        دفع آمن عبر بطاقات Visa/Mastercard
      </p>
    </div>
  );
}

function StoryComponent() {
  return <MainComponent redirectURL="/account" />;
});
}