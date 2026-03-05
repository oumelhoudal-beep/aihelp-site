"use client";
import React from "react";

function MainComponent() {
  const [selectedLanguage, setSelectedLanguage] = React.useState(null);
  const [isAnimating, setIsAnimating] = React.useState(false);

  const languages = [
    {
      code: "ar",
      name: "العربية",
      englishName: "Arabic",
      flag: "🇸🇦",
      direction: "rtl",
    },
    {
      code: "en",
      name: "English",
      englishName: "English",
      flag: "🇺🇸",
      direction: "ltr",
    },
    {
      code: "fr",
      name: "Français",
      englishName: "French",
      flag: "🇫🇷",
      direction: "ltr",
    },
    {
      code: "de",
      name: "Deutsch",
      englishName: "German",
      flag: "🇩🇪",
      direction: "ltr",
    },
    {
      code: "es",
      name: "Español",
      englishName: "Spanish",
      flag: "🇪🇸",
      direction: "ltr",
    },
    {
      code: "it",
      name: "Italiano",
      englishName: "Italian",
      flag: "🇮🇹",
      direction: "ltr",
    },
    {
      code: "zh",
      name: "中文",
      englishName: "Chinese",
      flag: "🇨🇳",
      direction: "ltr",
    },
    {
      code: "ko",
      name: "한국어",
      englishName: "Korean",
      flag: "🇰🇷",
      direction: "ltr",
    },
    {
      code: "ja",
      name: "日本語",
      englishName: "Japanese",
      flag: "🇯🇵",
      direction: "ltr",
    },
  ];

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language.code);
    setIsAnimating(true);

    if (typeof window !== "undefined") {
      localStorage.setItem("selectedLanguage", language.code);
      localStorage.setItem("languageDirection", language.direction);
      document.documentElement.dir = language.direction;

      setTimeout(() => {
        window.location.href = "/ai-processor";
      }, 800);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 flex items-center justify-center p-4">
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <i className="fas fa-robot text-6xl text-white mr-4"></i>
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              AI Processor
            </h1>
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
            Choose Your Language
          </h2>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            Select your preferred language to get started with our AI-powered
            video and PDF processing platform
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {languages.map((language) => (
            <button
              key={language.code}
              onClick={() => handleLanguageSelect(language)}
              disabled={isAnimating}
              className={`group relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-2xl ${
                selectedLanguage === language.code
                  ? "bg-white/30 scale-105 shadow-2xl"
                  : ""
              } ${isAnimating ? "cursor-not-allowed" : "cursor-pointer"}`}
            >
              {selectedLanguage === language.code && (
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <i className="fas fa-check text-white text-sm"></i>
                </div>
              )}

              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {language.flag}
              </div>

              <h3 className="text-xl font-bold text-white mb-2">
                {language.name}
              </h3>

              <p className="text-blue-100 text-sm opacity-80">
                {language.englishName}
              </p>

              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          ))}
        </div>

        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 mb-8">
          <h3 className="text-xl font-bold text-white mb-6 text-center">
            What you'll get access to:
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <i className="fas fa-video text-3xl text-blue-300 mb-3"></i>
              <h4 className="font-semibold text-white mb-2">Video to PDF</h4>
              <p className="text-blue-100 text-sm">
                Convert videos to PDF with AI-powered text extraction
              </p>
            </div>
            <div className="text-center">
              <i className="fas fa-language text-3xl text-purple-300 mb-3"></i>
              <h4 className="font-semibold text-white mb-2">
                Multi-Language Translation
              </h4>
              <p className="text-blue-100 text-sm">
                Translate content between 9 different languages
              </p>
            </div>
            <div className="text-center">
              <i className="fas fa-volume-up text-3xl text-indigo-300 mb-3"></i>
              <h4 className="font-semibold text-white mb-2">PDF to Audio</h4>
              <p className="text-blue-100 text-sm">
                Convert PDF documents to high-quality audio
              </p>
            </div>
          </div>
        </div>

        {isAnimating && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 text-center max-w-sm mx-4">
              <i className="fas fa-spinner fa-spin text-4xl text-blue-600 mb-4"></i>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Setting up your experience...
              </h3>
              <p className="text-gray-600">
                Preparing the AI processor in your selected language
              </p>
            </div>
          </div>
        )}

        <div className="text-center">
          <p className="text-blue-100 text-sm mb-4">
            You can change your language preference anytime in the settings
          </p>
          <div className="flex items-center justify-center space-x-6 space-x-reverse">
            <a
              href="#"
              className="text-blue-200 hover:text-white text-sm transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-blue-200 hover:text-white text-sm transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-blue-200 hover:text-white text-sm transition-colors"
            >
              Support
            </a>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .group:hover .flag {
          animation: float 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default MainComponent;