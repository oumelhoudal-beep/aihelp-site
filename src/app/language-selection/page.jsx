"use client";
import React from "react";

function MainComponent() {
  const [selectedLanguage, setSelectedLanguage] = React.useState(null);
  const [isRedirecting, setIsRedirecting] = React.useState(false);

  const languages = [
    {
      code: "ar",
      nativeName: "العربية",
      englishName: "Arabic",
      flag: "🇸🇦",
      direction: "rtl",
    },
    {
      code: "en",
      nativeName: "English",
      englishName: "English",
      flag: "🇺🇸",
      direction: "ltr",
    },
    {
      code: "fr",
      nativeName: "Français",
      englishName: "French",
      flag: "🇫🇷",
      direction: "ltr",
    },
    {
      code: "de",
      nativeName: "Deutsch",
      englishName: "German",
      flag: "🇩🇪",
      direction: "ltr",
    },
    {
      code: "es",
      nativeName: "Español",
      englishName: "Spanish",
      flag: "🇪🇸",
      direction: "ltr",
    },
    {
      code: "it",
      nativeName: "Italiano",
      englishName: "Italian",
      flag: "🇮🇹",
      direction: "ltr",
    },
    {
      code: "zh",
      nativeName: "中文",
      englishName: "Chinese",
      flag: "🇨🇳",
      direction: "ltr",
    },
    {
      code: "ko",
      nativeName: "한국어",
      englishName: "Korean",
      flag: "🇰🇷",
      direction: "ltr",
    },
    {
      code: "ja",
      nativeName: "日本語",
      englishName: "Japanese",
      flag: "🇯🇵",
      direction: "ltr",
    },
  ];

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language.code);
    setIsRedirecting(true);

    // Store selected language in localStorage
    localStorage.setItem("selectedLanguage", language.code);
    localStorage.setItem("languageDirection", language.direction);

    // Redirect to main chat interface after a brief delay
    setTimeout(() => {
      window.location.href = "/ai-processor";
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <i className="fas fa-robot text-3xl text-blue-600 mr-3"></i>
              <h1 className="text-2xl font-bold text-gray-800">AI Processor</h1>
            </div>
            <p className="text-gray-600">Choose your preferred language</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Select Your Language
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose your preferred language to continue with the AI-powered video
            and PDF processor
          </p>
        </div>

        {/* Language Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {languages.map((language) => (
            <button
              key={language.code}
              onClick={() => handleLanguageSelect(language)}
              disabled={isRedirecting}
              className={`bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-2 ${
                selectedLanguage === language.code
                  ? "border-blue-500 bg-blue-50"
                  : "border-transparent hover:border-blue-200"
              } ${
                isRedirecting
                  ? "opacity-50 cursor-not-allowed"
                  : "cursor-pointer"
              }`}
            >
              <div className="text-center">
                <div className="text-6xl mb-4">{language.flag}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {language.nativeName}
                </h3>
                <p className="text-gray-600">{language.englishName}</p>

                {selectedLanguage === language.code && (
                  <div className="mt-4 flex items-center justify-center">
                    <i className="fas fa-spinner fa-spin text-blue-600 mr-2"></i>
                    <span className="text-blue-600 font-semibold">
                      Loading...
                    </span>
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Features Preview */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            What you can do with AI Processor
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-video text-white text-2xl"></i>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">Video to PDF</h4>
              <p className="text-gray-600 text-sm">
                Convert video content to PDF documents
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-language text-white text-2xl"></i>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">
                Video Translation
              </h4>
              <p className="text-gray-600 text-sm">
                Translate videos between 9 languages
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-volume-up text-white text-2xl"></i>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">PDF to Audio</h4>
              <p className="text-gray-600 text-sm">
                Convert PDF files to high-quality audio
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-brain text-white text-2xl"></i>
              </div>
              <h4 className="font-semibold text-gray-800 mb-2">AI Analysis</h4>
              <p className="text-gray-600 text-sm">
                Smart content analysis and insights
              </p>
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="text-center mt-12">
          <div className="flex flex-wrap justify-center gap-6 text-gray-600">
            <a href="/" className="hover:text-blue-600 transition-colors">
              <i className="fas fa-home mr-1"></i>
              Home
            </a>
            <a href="/blog" className="hover:text-blue-600 transition-colors">
              <i className="fas fa-blog mr-1"></i>
              Blog
            </a>
            <a
              href="/account/signin"
              className="hover:text-blue-600 transition-colors"
            >
              <i className="fas fa-sign-in-alt mr-1"></i>
              Sign In
            </a>
          </div>
        </div>
      </main>

      {/* Loading Overlay */}
      {isRedirecting && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 text-center">
            <i className="fas fa-spinner fa-spin text-4xl text-blue-600 mb-4"></i>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Setting up your language...
            </h3>
            <p className="text-gray-600">Redirecting to AI Processor</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default MainComponent;