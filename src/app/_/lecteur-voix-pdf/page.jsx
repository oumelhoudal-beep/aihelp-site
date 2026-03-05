"use client";
import React from "react";

import { useUpload } from "../utilities/runtime-helpers";

function MainComponent() {
  const [pdfFile, setPdfFile] = React.useState(null);
  const [voiceFile, setVoiceFile] = React.useState(null);
  const [extractedText, setExtractedText] = React.useState("");
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [isReading, setIsReading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [audioUrl, setAudioUrl] = React.useState("");
  const [usageInfo, setUsageInfo] = React.useState(null);
  const [emotionAnalysis, setEmotionAnalysis] = React.useState(null);
  const [selectedVoiceStyle, setSelectedVoiceStyle] = React.useState("auto");
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [isGeneratingAudio, setIsGeneratingAudio] = React.useState(false);

  // ✨ NEW: Advanced Features
  const [selectedLanguage, setSelectedLanguage] = React.useState("ar");
  const [readingSpeed, setReadingSpeed] = React.useState(1.0);
  const [voicePitch, setVoicePitch] = React.useState(0);
  const [backgroundMusic, setBackgroundMusic] = React.useState(false);
  const [chapterMode, setChapterMode] = React.useState(false);
  const [chapters, setChapters] = React.useState([]);
  const [currentChapter, setCurrentChapter] = React.useState(0);
  const [bookmarkMode, setBookmarkMode] = React.useState(false);
  const [bookmarks, setBookmarks] = React.useState([]);
  const [showAdvancedSettings, setShowAdvancedSettings] = React.useState(false);
  const [textSummary, setTextSummary] = React.useState("");
  const [keyPoints, setKeyPoints] = React.useState([]);
  const [estimatedReadingTime, setEstimatedReadingTime] = React.useState(0);

  const [upload, { loading: uploadLoading }] = useUpload();
  const { data: user, loading: userLoading } = useUser();
  const { isSubscribed, loading: subscriptionLoading } = useIsSubscribed();

  // ✨ NEW: Language Support
  const supportedLanguages = {
    ar: { name: "العربية", flag: "🇸🇦", voice: "Arabic (Saudi Arabia)" },
    en: { name: "English", flag: "🇺🇸", voice: "English (US)" },
    fr: { name: "Français", flag: "🇫🇷", voice: "French (France)" },
    es: { name: "Español", flag: "🇪🇸", voice: "Spanish (Spain)" },
    de: { name: "Deutsch", flag: "🇩🇪", voice: "German (Germany)" },
    it: { name: "Italiano", flag: "🇮🇹", voice: "Italian (Italy)" },
    tr: { name: "Türkçe", flag: "🇹🇷", voice: "Turkish (Turkey)" },
    ru: { name: "Русский", flag: "🇷🇺", voice: "Russian (Russia)" },
  };

  const voiceStyles = {
    auto: {
      name: "تلقائي (حسب السياق)",
      icon: "🤖",
      description: "الذكاء الاصطناعي يختار النبرة المناسبة",
    },
    enthusiastic: {
      name: "حماسي",
      icon: "🔥",
      description: "للنصوص المثيرة والإعلانات",
    },
    calm: {
      name: "هادئ",
      icon: "🧘",
      description: "للنصوص العلمية والأكاديمية",
    },
    dramatic: { name: "درامي", icon: "🎭", description: "للقصص والروايات" },
    formal: { name: "رسمي", icon: "👔", description: "للوثائق والتقارير" },
    emotional: { name: "عاطفي", icon: "💝", description: "للشعر والأدب" },
    narrative: { name: "سردي", icon: "📚", description: "للكتب والحكايات" },
    // ✨ NEW: Additional Voice Styles
    professional: { name: "مهني", icon: "💼", description: "للعروض التقديمية" },
    friendly: { name: "ودود", icon: "😊", description: "للمحادثات والحوارات" },
    mysterious: { name: "غامض", icon: "🔮", description: "للقصص المثيرة" },
    educational: {
      name: "تعليمي",
      icon: "🎓",
      description: "للدروس والشروحات",
    },
  };

  // ✨ NEW: Calculate reading time
  const calculateReadingTime = (text) => {
    const wordsPerMinute = selectedLanguage === "ar" ? 180 : 200;
    const words = text.split(" ").length;
    return Math.ceil(words / wordsPerMinute);
  };

  // ✨ NEW: Auto-detect chapters
  const detectChapters = (text) => {
    const chapterPatterns = [
      /الفصل\s+\d+/g,
      /Chapter\s+\d+/gi,
      /الباب\s+\d+/g,
      /القسم\s+\d+/g,
      /^\d+\.\s/gm,
      /^[A-Z][^.!?]*[.!?]$/gm,
    ];

    const detectedChapters = [];
    let chapterIndex = 0;

    chapterPatterns.forEach((pattern) => {
      const matches = text.match(pattern);
      if (matches) {
        matches.forEach((match) => {
          const index = text.indexOf(match);
          if (index !== -1) {
            detectedChapters.push({
              id: chapterIndex++,
              title: match.trim(),
              startIndex: index,
              text: text.substring(index, index + 500) + "...",
            });
          }
        });
      }
    });

    return detectedChapters.slice(0, 10); // Limit to 10 chapters
  };

  // ✨ NEW: Generate summary and key points
  const generateSummaryAndKeyPoints = (text) => {
    const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 10);
    const summary = sentences.slice(0, 3).join(". ") + ".";

    const keyWords = text.match(/\b[A-Za-z\u0600-\u06FF]{4,}\b/g) || [];
    const wordFreq = {};
    keyWords.forEach((word) => {
      wordFreq[word] = (wordFreq[word] || 0) + 1;
    });

    const sortedWords = Object.entries(wordFreq)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([word]) => word);

    return { summary, keyPoints: sortedWords };
  };

  const handlePdfUpload = async (event) => {
    const file = event.target.files[0];
    if (file && file.type === "application/pdf") {
      setPdfFile(file);
      setError("");
      await extractTextFromPdf(file);
    } else {
      setError("Please select a valid PDF file");
    }
  };

  const handleVoiceUpload = async (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith("audio/")) {
      setVoiceFile(file);
      setError("");
    } else {
      setError("Please select a valid audio file");
    }
  };

  const extractTextFromPdf = async (file) => {
    if (!user) {
      setError("Please sign in to use this feature");
      return;
    }

    setIsProcessing(true);
    setError("");

    try {
      // Upload PDF file first
      const { url: pdfUrl, error: uploadError } = await upload({ file });
      if (uploadError) {
        throw new Error(uploadError);
      }

      // Use the new backend function to process PDF and analyze emotions
      const response = await fetch("/api/process-pdf-text", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          pdfUrl: pdfUrl,
        }),
      });

      if (!response.ok) {
        throw new Error(
          `Failed to process PDF: ${response.status} ${response.statusText}`
        );
      }

      const result = await response.json();

      if (result.error) {
        throw new Error(result.error);
      }

      setExtractedText(result.extractedText);
      setUsageInfo(result.usageInfo);

      // ✨ NEW: Enhanced text analysis
      const readingTime = calculateReadingTime(result.extractedText);
      setEstimatedReadingTime(readingTime);

      const detectedChapters = detectChapters(result.extractedText);
      setChapters(detectedChapters);
      setChapterMode(detectedChapters.length > 0);

      const { summary, keyPoints } = generateSummaryAndKeyPoints(
        result.extractedText
      );
      setTextSummary(summary);
      setKeyPoints(keyPoints);

      if (result.emotionAnalysis) {
        setEmotionAnalysis(result.emotionAnalysis);
        // Auto-select the recommended voice style if user hasn't manually selected one
        if (selectedVoiceStyle === "auto") {
          setSelectedVoiceStyle(result.emotionAnalysis.recommendedVoiceStyle);
        }
      }

      if (result.warning) {
        setError(`⚠️ ${result.warning}`);
      }
    } catch (err) {
      console.error("PDF processing error:", err);
      setError("Failed to extract text from PDF. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  // ✨ NEW: Add bookmark function
  const addBookmark = (position, note = "") => {
    const newBookmark = {
      id: Date.now(),
      position,
      note,
      timestamp: new Date().toLocaleString(),
      text: extractedText.substring(position, position + 100) + "...",
    };
    setBookmarks([...bookmarks, newBookmark]);
  };

  const generateVoiceReading = async () => {
    if (!extractedText) {
      setError("Please upload a PDF first");
      return;
    }

    setIsGeneratingAudio(true);
    setError("");

    try {
      const response = await fetch("/api/generate-expressive-voice", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: extractedText,
          voiceStyle: selectedVoiceStyle,
          emotionAnalysis: emotionAnalysis,
          isSubscribed: isSubscribed,
          // ✨ NEW: Advanced parameters
          language: selectedLanguage,
          speed: readingSpeed,
          pitch: voicePitch,
          backgroundMusic: backgroundMusic,
          chapterMode: chapterMode,
          currentChapter: currentChapter,
        }),
      });

      if (!response.ok) {
        throw new Error(
          `Failed to generate voice: ${response.status} ${response.statusText}`
        );
      }

      const result = await response.json();

      if (result.error) {
        throw new Error(result.error);
      }

      // Display the comprehensive setup instructions and configuration
      const voiceStyleInfo = voiceStyles[selectedVoiceStyle];
      const languageInfo = supportedLanguages[selectedLanguage];

      setError(`🎵 ${result.message}

🌍 Language: ${languageInfo.flag} ${languageInfo.name}
📊 Voice Configuration:
• Style: ${result.voiceStyle} (${voiceStyleInfo.description})
• Quality: ${result.qualityLevel}
• Speech Rate: ${readingSpeed}x
• Pitch: ${voicePitch > 0 ? "+" : ""}${voicePitch}st
• Background Music: ${backgroundMusic ? "Enabled" : "Disabled"}
• Chapter Mode: ${chapterMode ? "Enabled" : "Disabled"}
• Estimated Duration: ${estimatedReadingTime} minutes

🔧 TTS Setup Instructions:
${result.setupInstructions}

📝 SSML Markup Ready:
The system has generated optimized SSML markup for ${
        result.voiceStyle
      } voice synthesis.

${
  emotionAnalysis
    ? `
🧠 Emotion Analysis Applied:
• Primary emotion: ${emotionAnalysis.primaryEmotion}
• Text type: ${emotionAnalysis.textType}
• Emotional intensity: ${emotionAnalysis.emotionalIntensity}/10
• Key elements: ${emotionAnalysis.keyEmotionalElements.slice(0, 3).join(", ")}
`
    : ""
}

✨ Ready for ${result.qualityLevel} quality voice generation!`);

      // In a real implementation, this would set the actual audio URL
      // setAudioUrl(result.audioUrl);
    } catch (err) {
      console.error("Voice generation error:", err);
      setError("Failed to generate voice reading. Please try again.");
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  const handleUpgrade = async () => {
    try {
      const response = await fetch("/api/stripe-checkout-link", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          redirectURL: window.location.href,
        }),
      });
      const data = await response.json();
      if (data.url) {
        window.open(data.url, "_blank", "popup");
      }
    } catch (err) {
      console.error("Checkout error:", err);
      setError("Failed to start checkout process");
    }
  };

  if (userLoading || subscriptionLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <i className="fas fa-spinner fa-spin text-4xl text-blue-500 mb-4"></i>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              🎧 قارئ PDF الذكي بالصوت الطبيعي
            </h1>
            <p className="text-gray-600 mb-6">
              حول أي PDF إلى كتاب صوتي بجودة احترافية - يدعم العربية والإنجليزية
            </p>
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-md mx-auto">
              <i className="fas fa-user-circle text-6xl text-gray-400 mb-4"></i>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                سجل دخولك للمتابعة
              </h2>
              <p className="text-gray-600 mb-6">
                أنشئ حساباً مجانياً لتبدأ استخدام قارئ PDF الذكي
              </p>
              <div className="space-y-3">
                <a
                  href="/account/signin"
                  className="block w-full bg-blue-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-600 transition-colors text-center"
                >
                  تسجيل الدخول
                </a>
                <a
                  href="/account/signup"
                  className="block w-full border border-blue-500 text-blue-500 py-3 px-6 rounded-lg font-semibold hover:bg-blue-50 transition-colors text-center"
                >
                  إنشاء حساب جديد
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header with user info and subscription status */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              🎧 قارئ PDF الذكي بالصوت الطبيعي
            </h1>
            <p className="text-gray-600">
              حول أي PDF إلى كتاب صوتي بجودة احترافية - يدعم 8 لغات مختلفة
            </p>
          </div>
          <div className="text-right">
            <div className="bg-white rounded-lg shadow-lg p-4">
              <p className="text-sm text-gray-600">مرحباً، {user.email}</p>
              {isSubscribed ? (
                <div className="flex items-center text-green-600 mt-1">
                  <i className="fas fa-crown mr-1"></i>
                  <span className="text-sm font-semibold">مستخدم مميز</span>
                </div>
              ) : (
                <div className="flex items-center text-orange-600 mt-1">
                  <i className="fas fa-user mr-1"></i>
                  <span className="text-sm">مستخدم مجاني</span>
                </div>
              )}
              <a
                href="/account/logout"
                className="text-xs text-gray-500 hover:text-gray-700 mt-2 block"
              >
                تسجيل الخروج
              </a>
            </div>
          </div>
        </div>

        {/* Usage Info and Upgrade Banner */}
        {usageInfo && !isSubscribed && (
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-orange-800">
                  الاستخدام اليومي: {usageInfo.usageCount}/{usageInfo.limit}
                </h3>
                <p className="text-sm text-orange-700">
                  المستخدمون المجانيون يمكنهم معالجة PDF واحد يومياً
                </p>
              </div>
              <button
                onClick={handleUpgrade}
                className="bg-orange-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
              >
                ترقية للمميز - $5/شهر
              </button>
            </div>
          </div>
        )}

        {isSubscribed && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <i className="fas fa-check-circle text-green-500 mr-2"></i>
              <span className="text-green-700 font-semibold">
                العضوية المميزة نشطة - استخدام غير محدود وجودة صوت عالية
              </span>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* PDF Upload Section */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <i className="fas fa-file-pdf text-red-500 mr-2"></i>
              رفع ملف PDF
            </h2>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
              <input
                type="file"
                accept=".pdf"
                onChange={handlePdfUpload}
                className="hidden"
                id="pdf-upload"
                disabled={!user || (usageInfo && !usageInfo.allowed)}
              />
              <label
                htmlFor="pdf-upload"
                className={`cursor-pointer ${
                  !user || (usageInfo && !usageInfo.allowed)
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }`}
              >
                <i className="fas fa-cloud-upload-alt text-4xl text-gray-400 mb-2"></i>
                <p className="text-gray-600">اضغط لرفع ملف PDF</p>
                {pdfFile && (
                  <p className="text-green-600 mt-2">
                    <i className="fas fa-check mr-1"></i>
                    {pdfFile.name}
                  </p>
                )}
              </label>
            </div>

            {/* ✨ NEW: Text Analysis Results */}
            {extractedText && (
              <div className="mt-4 space-y-3">
                <div className="bg-blue-50 rounded-lg p-3">
                  <h4 className="font-semibold text-blue-800 mb-2">
                    📊 تحليل النص
                  </h4>
                  <div className="text-sm text-blue-700 space-y-1">
                    <p>⏱️ وقت القراءة المقدر: {estimatedReadingTime} دقيقة</p>
                    <p>
                      📄 عدد الكلمات:{" "}
                      {extractedText.split(" ").length.toLocaleString()}
                    </p>
                    {chapters.length > 0 && (
                      <p>📚 الفصول المكتشفة: {chapters.length}</p>
                    )}
                  </div>
                </div>

                {textSummary && (
                  <div className="bg-green-50 rounded-lg p-3">
                    <h4 className="font-semibold text-green-800 mb-2">
                      📝 ملخص سريع
                    </h4>
                    <p className="text-sm text-green-700">{textSummary}</p>
                  </div>
                )}

                {keyPoints.length > 0 && (
                  <div className="bg-purple-50 rounded-lg p-3">
                    <h4 className="font-semibold text-purple-800 mb-2">
                      🔑 الكلمات المفتاحية
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {keyPoints.map((point, index) => (
                        <span
                          key={index}
                          className="bg-purple-200 text-purple-800 px-2 py-1 rounded-full text-xs"
                        >
                          {point}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Voice Upload Section */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <i className="fas fa-microphone text-blue-500 mr-2"></i>
              رفع عينة صوتية
              {isSubscribed && (
                <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                  جودة عالية
                </span>
              )}
            </h2>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
              <input
                type="file"
                accept="audio/*"
                onChange={handleVoiceUpload}
                className="hidden"
                id="voice-upload"
              />
              <label htmlFor="voice-upload" className="cursor-pointer">
                <i className="fas fa-volume-up text-4xl text-gray-400 mb-2"></i>
                <p className="text-gray-600">اضغط لرفع ملف صوتي</p>
                <p className="text-xs text-gray-500 mt-1">
                  10-30 ثانية للحصول على أفضل النتائج
                </p>
                {voiceFile && (
                  <p className="text-green-600 mt-2">
                    <i className="fas fa-check mr-1"></i>
                    {voiceFile.name}
                  </p>
                )}
              </label>
            </div>
          </div>

          {/* ✨ NEW: Advanced Settings */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                <i className="fas fa-cog text-gray-500 mr-2"></i>
                إعدادات متقدمة
              </h2>
              <button
                onClick={() => setShowAdvancedSettings(!showAdvancedSettings)}
                className="text-blue-500 hover:text-blue-700"
              >
                <i
                  className={`fas fa-chevron-${
                    showAdvancedSettings ? "up" : "down"
                  }`}
                ></i>
              </button>
            </div>

            <div
              className={`space-y-4 ${
                showAdvancedSettings ? "block" : "hidden"
              }`}
            >
              {/* Language Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  🌍 اللغة
                </label>
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {Object.entries(supportedLanguages).map(([code, lang]) => (
                    <option key={code} value={code}>
                      {lang.flag} {lang.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Reading Speed */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ⚡ سرعة القراءة: {readingSpeed}x
                </label>
                <input
                  type="range"
                  min="0.5"
                  max="2.0"
                  step="0.1"
                  value={readingSpeed}
                  onChange={(e) => setReadingSpeed(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              {/* Voice Pitch */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  🎵 طبقة الصوت: {voicePitch > 0 ? "+" : ""}
                  {voicePitch}
                </label>
                <input
                  type="range"
                  min="-10"
                  max="10"
                  step="1"
                  value={voicePitch}
                  onChange={(e) => setVoicePitch(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>

              {/* Background Music */}
              {isSubscribed && (
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">
                    🎼 موسيقى خلفية
                  </label>
                  <button
                    onClick={() => setBackgroundMusic(!backgroundMusic)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      backgroundMusic ? "bg-blue-600" : "bg-gray-200"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        backgroundMusic ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              )}

              {/* Bookmark Mode */}
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">
                  🔖 وضع العلامات المرجعية
                </label>
                <button
                  onClick={() => setBookmarkMode(!bookmarkMode)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    bookmarkMode ? "bg-blue-600" : "bg-gray-200"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      bookmarkMode ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Processing Status */}
        {(isProcessing || uploadLoading) && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <i className="fas fa-spinner fa-spin text-blue-500 mr-2"></i>
              <span className="text-blue-700">
                {isProcessing ? "استخراج النص من PDF..." : "رفع الملف..."}
              </span>
            </div>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <i className="fas fa-exclamation-triangle text-red-500 mr-2"></i>
                <span className="text-red-700 whitespace-pre-line">
                  {error}
                </span>
              </div>
              {error.includes("Daily limit exceeded") && (
                <button
                  onClick={handleUpgrade}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors"
                >
                  ترقية الآن
                </button>
              )}
            </div>
          </div>
        )}

        {/* ✨ NEW: Chapters Display */}
        {chapters.length > 0 && chapterMode && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <i className="fas fa-book text-blue-600 mr-2"></i>
              الفصول المكتشفة ({chapters.length})
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {chapters.map((chapter, index) => (
                <div
                  key={chapter.id}
                  className={`border rounded-lg p-3 cursor-pointer transition-colors ${
                    currentChapter === index
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() => setCurrentChapter(index)}
                >
                  <h4 className="font-semibold text-gray-800 mb-1">
                    {chapter.title}
                  </h4>
                  <p className="text-xs text-gray-600">{chapter.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ✨ NEW: Bookmarks Display */}
        {bookmarks.length > 0 && bookmarkMode && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <i className="fas fa-bookmark text-yellow-600 mr-2"></i>
              العلامات المرجعية ({bookmarks.length})
            </h3>
            <div className="space-y-3">
              {bookmarks.map((bookmark) => (
                <div
                  key={bookmark.id}
                  className="border border-gray-200 rounded-lg p-3"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs text-gray-500">
                      {bookmark.timestamp}
                    </span>
                    <button
                      onClick={() =>
                        setBookmarks(
                          bookmarks.filter((b) => b.id !== bookmark.id)
                        )
                      }
                      className="text-red-500 hover:text-red-700"
                    >
                      <i className="fas fa-trash text-xs"></i>
                    </button>
                  </div>
                  <p className="text-sm text-gray-700">{bookmark.text}</p>
                  {bookmark.note && (
                    <p className="text-xs text-blue-600 mt-1">
                      📝 {bookmark.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Voice Style Selection */}
        {extractedText && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <i className="fas fa-theater-masks text-purple-600 mr-2"></i>
              اختر نمط الصوت
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(voiceStyles).map(([key, style]) => (
                <div
                  key={key}
                  className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                    selectedVoiceStyle === key
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() => setSelectedVoiceStyle(key)}
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">{style.icon}</div>
                    <h4 className="font-semibold text-gray-800 mb-1">
                      {style.name}
                    </h4>
                    <p className="text-xs text-gray-600">{style.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Extracted Text Display */}
        {extractedText && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                <i className="fas fa-file-alt text-gray-600 mr-2"></i>
                النص المستخرج
              </h3>
              {bookmarkMode && (
                <button
                  onClick={() => addBookmark(0, "بداية النص")}
                  className="text-yellow-600 hover:text-yellow-700"
                >
                  <i className="fas fa-bookmark mr-1"></i>
                  إضافة علامة مرجعية
                </button>
              )}
            </div>
            <div className="bg-gray-50 rounded-lg p-4 max-h-64 overflow-y-auto">
              <p className="text-gray-700 whitespace-pre-wrap text-sm leading-relaxed">
                {extractedText}
              </p>
            </div>
          </div>
        )}

        {/* Generate Voice Reading Button */}
        {extractedText && (
          <div className="text-center mb-6">
            <button
              onClick={generateVoiceReading}
              disabled={isGeneratingAudio || !voiceFile}
              className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg text-lg"
            >
              {isGeneratingAudio ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  جاري إنتاج الصوت...
                </>
              ) : (
                <>
                  <i className="fas fa-magic mr-2"></i>
                  إنتاج الكتاب الصوتي بالذكاء الاصطناعي
                  {isSubscribed && (
                    <span className="ml-2 text-xs">(جودة عالية)</span>
                  )}
                </>
              )}
            </button>
            <p className="text-sm text-gray-600 mt-2">
              {supportedLanguages[selectedLanguage].flag}{" "}
              {supportedLanguages[selectedLanguage].name} •
              {voiceStyles[selectedVoiceStyle].icon}{" "}
              {voiceStyles[selectedVoiceStyle].name} •{readingSpeed}x السرعة
            </p>
          </div>
        )}

        {/* Audio Player */}
        {audioUrl && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <i className="fas fa-headphones text-green-500 mr-2"></i>
              الكتاب الصوتي جاهز
            </h3>
            <audio controls className="w-full mb-4">
              <source src={audioUrl} type="audio/mpeg" />
              متصفحك لا يدعم عنصر الصوت.
            </audio>
            <div className="flex justify-center space-x-4">
              <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                <i className="fas fa-download mr-2"></i>
                تحميل
              </button>
              <button className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors">
                <i className="fas fa-share mr-2"></i>
                مشاركة
              </button>
            </div>
          </div>
        )}

        {/* ✨ NEW: Enhanced Pricing Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mt-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-6 text-center flex items-center justify-center">
            <i className="fas fa-crown text-yellow-500 mr-2"></i>
            الخطط والميزات
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border rounded-lg p-6">
              <h4 className="font-semibold text-gray-800 mb-4 text-center">
                الخطة المجانية
              </h4>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  معالجة PDF واحد يومياً
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  جودة صوت أساسية
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  دعم 8 لغات
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  أنماط صوت متعددة
                </li>
              </ul>
              <div className="text-center">
                <span className="text-2xl font-bold text-gray-800">مجاني</span>
              </div>
            </div>
            <div className="border-2 border-blue-500 rounded-lg p-6 bg-blue-50 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-xs font-semibold">
                  الأكثر شعبية
                </span>
              </div>
              <h4 className="font-semibold text-blue-800 mb-4 text-center flex items-center justify-center">
                الخطة المميزة
                <i className="fas fa-crown ml-2 text-yellow-500"></i>
              </h4>
              <ul className="text-sm text-blue-700 space-y-2 mb-6">
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  معالجة غير محدودة للـ PDF
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  جودة صوت عالية HD
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  موسيقى خلفية
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  وضع الفصول التلقائي
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  العلامات المرجعية
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  معالجة أولوية
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2"></i>
                  تحليل المشاعر المتقدم
                </li>
              </ul>
              <div className="text-center mb-4">
                <span className="text-3xl font-bold text-blue-800">$5</span>
                <span className="text-blue-600">/شهر</span>
              </div>
              {!isSubscribed && (
                <button
                  onClick={handleUpgrade}
                  className="w-full bg-blue-500 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                >
                  ترقية الآن
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ✨ NEW: Enhanced Instructions */}
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-6 mt-8">
          <h3 className="text-lg font-semibold text-yellow-800 mb-4 flex items-center">
            <i className="fas fa-lightbulb mr-2"></i>
            كيفية الاستخدام - دليل شامل
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3 mt-1">
                  1
                </div>
                <div>
                  <h4 className="font-semibold text-yellow-800">رفع ملف PDF</h4>
                  <p className="text-yellow-700 text-sm">
                    ارفع أي ملف PDF (كتاب، مقال، تقرير) لاستخراج النص تلقائياً
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3 mt-1">
                  2
                </div>
                <div>
                  <h4 className="font-semibold text-yellow-800">
                    رفع عينة صوتية
                  </h4>
                  <p className="text-yellow-700 text-sm">
                    ارفع تسجيل صوتي (10-30 ثانية) للشخص الذي تريد استنساخ صوته
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3 mt-1">
                  3
                </div>
                <div>
                  <h4 className="font-semibold text-yellow-800">
                    اختيار الإعدادات
                  </h4>
                  <p className="text-yellow-700 text-sm">
                    اختر اللغة، نمط الصوت، السرعة، والميزات المتقدمة
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3 mt-1">
                  4
                </div>
                <div>
                  <h4 className="font-semibold text-yellow-800">
                    إنتاج الكتاب الصوتي
                  </h4>
                  <p className="text-yellow-700 text-sm">
                    اضغط على زر الإنتاج واتركنا نحول النص إلى صوت طبيعي
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3 mt-1">
                  5
                </div>
                <div>
                  <h4 className="font-semibold text-yellow-800">
                    الاستماع والتحميل
                  </h4>
                  <p className="text-yellow-700 text-sm">
                    استمع للنتيجة، حمل الملف، أو شاركه مع الآخرين
                  </p>
                </div>
              </div>

              <div className="bg-yellow-100 rounded-lg p-3 mt-4">
                <h4 className="font-semibold text-yellow-800 mb-2">
                  💡 نصائح للحصول على أفضل النتائج:
                </h4>
                <ul className="text-yellow-700 text-sm space-y-1">
                  <li>• استخدم تسجيل صوتي واضح وبدون ضوضاء</li>
                  <li>• اختر نمط الصوت المناسب لنوع النص</li>
                  <li>• جرب سرعات قراءة مختلفة حسب تفضيلك</li>
                  <li>• استخدم وضع الفصول للكتب الطويلة</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainComponent;