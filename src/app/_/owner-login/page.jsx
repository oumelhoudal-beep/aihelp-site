"use client";
import React from "react";

function MainComponent() {
  const [step, setStep] = React.useState("email"); // 'email', 'code', 'success'
  const [email, setEmail] = React.useState("");
  const [code, setCode] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [success, setSuccess] = React.useState("");
  const [countdown, setCountdown] = React.useState(0);
  const [attempts, setAttempts] = React.useState(0);
  const [isBlocked, setIsBlocked] = React.useState(false);

  React.useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("يرجى إدخال البريد الإلكتروني");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/owner-login-verification", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await response.json();

      if (data.success) {
        setStep("code");
        setSuccess("تم إرسال رمز التحقق إلى بريدك الإلكتروني");
        setCountdown(300); // 5 minutes
      } else {
        setError(data.error || "فشل في إرسال رمز التحقق");
      }
    } catch (err) {
      console.error("Email verification error:", err);
      setError("حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى");
    } finally {
      setLoading(false);
    }
  };

  const handleCodeSubmit = async (e) => {
    e.preventDefault();
    if (!code.trim()) {
      setError("يرجى إدخال رمز التحقق");
      return;
    }

    if (attempts >= 5) {
      setIsBlocked(true);
      setError("تم تجاوز عدد المحاولات المسموحة. يرجى المحاولة لاحقاً");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/verify-owner-code", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          code: code.trim(),
        }),
      });

      const data = await response.json();

      if (data.success) {
        setStep("success");
        setSuccess("تم تسجيل الدخول بنجاح! جاري التوجيه...");

        // Set owner status
        await fetch("/api/set-owner-status", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ isOwner: true }),
        });

        // Redirect after 2 seconds
        setTimeout(() => {
          window.location.href = "/";
        }, 2000);
      } else {
        setAttempts((prev) => prev + 1);
        setError(data.error || "رمز التحقق غير صحيح");

        if (attempts >= 4) {
          setIsBlocked(true);
          setError("تم تجاوز عدد المحاولات المسموحة. يرجى المحاولة لاحقاً");
        }
      }
    } catch (err) {
      console.error("Code verification error:", err);
      setError("حدث خطأ في التحقق. يرجى المحاولة مرة أخرى");
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (countdown > 0) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/owner-login-verification", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess("تم إعادة إرسال رمز التحقق");
        setCountdown(300);
        setAttempts(0);
        setIsBlocked(false);
      } else {
        setError(data.error || "فشل في إعادة إرسال الرمز");
      }
    } catch (err) {
      console.error("Resend code error:", err);
      setError("حدث خطأ في إعادة الإرسال");
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900 flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="relative w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mb-4 shadow-lg">
            <i className="fas fa-crown text-white text-3xl"></i>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            تسجيل دخول المالك
          </h1>
          <p className="text-indigo-200">نظام تسجيل دخول آمن للمالك فقط</p>
        </div>

        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8">
          {/* Progress Indicator */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-4 space-x-reverse">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  step === "email"
                    ? "bg-yellow-500 border-yellow-500 text-white"
                    : step === "code" || step === "success"
                    ? "bg-green-500 border-green-500 text-white"
                    : "border-white/30 text-white/50"
                }`}
              >
                <i className="fas fa-envelope text-sm"></i>
              </div>
              <div
                className={`w-12 h-1 rounded-full ${
                  step === "code" || step === "success"
                    ? "bg-green-500"
                    : "bg-white/30"
                }`}
              ></div>
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  step === "code"
                    ? "bg-yellow-500 border-yellow-500 text-white"
                    : step === "success"
                    ? "bg-green-500 border-green-500 text-white"
                    : "border-white/30 text-white/50"
                }`}
              >
                <i className="fas fa-shield-alt text-sm"></i>
              </div>
              <div
                className={`w-12 h-1 rounded-full ${
                  step === "success" ? "bg-green-500" : "bg-white/30"
                }`}
              ></div>
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  step === "success"
                    ? "bg-green-500 border-green-500 text-white"
                    : "border-white/30 text-white/50"
                }`}
              >
                <i className="fas fa-check text-sm"></i>
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-lg">
              <div className="flex items-center">
                <i className="fas fa-exclamation-triangle text-red-400 mr-2"></i>
                <span className="text-red-200 text-sm">{error}</span>
              </div>
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="mb-6 p-4 bg-green-500/20 border border-green-500/30 rounded-lg">
              <div className="flex items-center">
                <i className="fas fa-check-circle text-green-400 mr-2"></i>
                <span className="text-green-200 text-sm">{success}</span>
              </div>
            </div>
          )}

          {/* Email Step */}
          {step === "email" && (
            <form onSubmit={handleEmailSubmit} className="space-y-6">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  البريد الإلكتروني للمالك
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    placeholder="owner@example.com"
                    required
                    disabled={loading}
                  />
                  <i className="fas fa-envelope absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50"></i>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-3 px-4 rounded-lg font-semibold hover:from-yellow-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    جاري الإرسال...
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <i className="fas fa-paper-plane mr-2"></i>
                    إرسال رمز التحقق
                  </div>
                )}
              </button>
            </form>
          )}

          {/* Code Step */}
          {step === "code" && (
            <form onSubmit={handleCodeSubmit} className="space-y-6">
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2">
                  رمز التحقق
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={code}
                    onChange={(e) =>
                      setCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                    }
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white text-center text-2xl font-mono tracking-widest placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    placeholder="000000"
                    maxLength="6"
                    required
                    disabled={loading || isBlocked}
                  />
                  <i className="fas fa-shield-alt absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50"></i>
                </div>
                <p className="text-white/60 text-xs mt-2">
                  تم إرسال الرمز إلى: {email}
                </p>
              </div>

              {/* Attempts Warning */}
              {attempts > 0 && (
                <div className="p-3 bg-yellow-500/20 border border-yellow-500/30 rounded-lg">
                  <div className="flex items-center">
                    <i className="fas fa-exclamation-triangle text-yellow-400 mr-2"></i>
                    <span className="text-yellow-200 text-sm">
                      المحاولة {attempts} من 5
                    </span>
                  </div>
                </div>
              )}

              {/* Countdown Timer */}
              {countdown > 0 && (
                <div className="text-center">
                  <div className="inline-flex items-center bg-blue-500/20 border border-blue-500/30 rounded-lg px-4 py-2">
                    <i className="fas fa-clock text-blue-400 mr-2"></i>
                    <span className="text-blue-200 text-sm">
                      انتهاء الصلاحية خلال: {formatTime(countdown)}
                    </span>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading || isBlocked}
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-3 px-4 rounded-lg font-semibold hover:from-yellow-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    جاري التحقق...
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <i className="fas fa-key mr-2"></i>
                    تحقق من الرمز
                  </div>
                )}
              </button>

              {/* Resend Code */}
              <div className="text-center">
                <button
                  type="button"
                  onClick={handleResendCode}
                  disabled={countdown > 0 || loading}
                  className="text-white/70 hover:text-white text-sm underline disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {countdown > 0
                    ? `إعادة الإرسال خلال ${formatTime(countdown)}`
                    : "إعادة إرسال الرمز"}
                </button>
              </div>

              {/* Back to Email */}
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setStep("email");
                    setCode("");
                    setError("");
                    setSuccess("");
                    setAttempts(0);
                    setIsBlocked(false);
                  }}
                  className="text-white/70 hover:text-white text-sm"
                >
                  <i className="fas fa-arrow-right mr-1"></i>
                  تغيير البريد الإلكتروني
                </button>
              </div>
            </form>
          )}

          {/* Success Step */}
          {step === "success" && (
            <div className="text-center space-y-6">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500 rounded-full mb-4">
                <i className="fas fa-check text-white text-3xl"></i>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  مرحباً بك، المالك!
                </h3>
                <p className="text-white/70">
                  تم تسجيل الدخول بنجاح. جاري التوجيه إلى لوحة التحكم...
                </p>
              </div>

              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
              </div>
            </div>
          )}
        </div>

        {/* Security Notice */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg px-4 py-3">
            <i className="fas fa-shield-alt text-yellow-400 mr-2"></i>
            <span className="text-white/70 text-sm">
              هذه صفحة آمنة مخصصة للمالك فقط
            </span>
          </div>
        </div>

        {/* Back to Home */}
        <div className="mt-6 text-center">
          <a
            href="/"
            className="text-white/60 hover:text-white text-sm transition-colors"
          >
            <i className="fas fa-home mr-1"></i>
            العودة إلى الصفحة الرئيسية
          </a>
        </div>
      </div>
    </div>
  );
}

export default MainComponent;