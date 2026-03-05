"use client";
import React from "react";

function MainComponent() {
  const [user, setUser] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const [isRTL, setIsRTL] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [processedResult, setProcessedResult] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const languages = {
    en: { name: "English", flag: "🇺🇸", rtl: false },
    ar: { name: "العربية", flag: "🇸🇦", rtl: true },
    fr: { name: "Français", flag: "🇫🇷", rtl: false },
    de: { name: "Deutsch", flag: "🇩🇪", rtl: false },
    es: { name: "Español", flag: "🇪🇸", rtl: false },
    it: { name: "Italiano", flag: "🇮🇹", rtl: false },
    zh: { name: "中文", flag: "🇨🇳", rtl: false },
    ko: { name: "한국어", flag: "🇰🇷", rtl: false },
    ja: { name: "日本語", flag: "🇯🇵", rtl: false },
  };

  const translations = {
    en: {
      appTitle: "AI Processor",
      home: "Home",
      chat: "Chat",
      files: "Files",
      settings: "Settings",
      uploadFile: "Upload File",
      selectFile: "Select File",
      processing: "Processing...",
      processFile: "Process File",
      downloadResult: "Download Result",
      chatPlaceholder: "Type your message...",
      send: "Send",
      language: "Language",
      subscription: "Subscription",
      signOut: "Sign Out",
      premium: "Premium",
      free: "Free",
      owner: "Owner",
      upgradeNow: "Upgrade Now",
      usageLimit: "Usage Limit",
      dailyUsage: "Daily Usage",
      unlimited: "Unlimited",
      supportedFormats: "Supported: MP4, PDF, MP3, WAV, AVI, MOV",
      maxFileSize: "Max file size: 100MB (Premium: 500MB)",
      dragDrop: "Drag & drop files here or tap to select",
      videoToPdf: "Video to PDF",
      pdfToAudio: "PDF to Audio",
      translate: "Translate",
      analyze: "AI Analysis",
    },
    ar: {
      appTitle: "معالج الذكاء الاصطناعي",
      home: "الرئيسية",
      chat: "المحادثة",
      files: "الملفات",
      settings: "الإعدادات",
      uploadFile: "رفع ملف",
      selectFile: "اختر ملف",
      processing: "جاري المعالجة...",
      processFile: "معالجة الملف",
      downloadResult: "تحميل النتيجة",
      chatPlaceholder: "اكتب رسالتك...",
      send: "إرسال",
      language: "اللغة",
      subscription: "الاشتراك",
      signOut: "تسجيل الخروج",
      premium: "مميز",
      free: "مجاني",
      owner: "المالك",
      upgradeNow: "ترقية الآن",
      usageLimit: "حد الاستخدام",
      dailyUsage: "الاستخدام اليومي",
      unlimited: "غير محدود",
      supportedFormats: "المدعوم: MP4, PDF, MP3, WAV, AVI, MOV",
      maxFileSize: "حجم الملف الأقصى: 100 ميجا (المميز: 500 ميجا)",
      dragDrop: "اسحب وأفلت الملفات هنا أو اضغط للاختيار",
      videoToPdf: "فيديو إلى PDF",
      pdfToAudio: "PDF إلى صوت",
      translate: "ترجمة",
      analyze: "تحليل الذكاء الاصطناعي",
    },
  };

  const t = translations[selectedLanguage] || translations.en;

  const checkUserStatus = useCallback(async () => {
    try {
      const response = await fetch("/api/get-subscription-status", {
        method: "POST",
      });
      if (response.ok) {
        const data = await response.json();
        setSubscription(data);
        setUser({ isOwner: data.isOwner, status: data.status });
      }
    } catch (error) {
      console.error("Error checking user status:", error);
    }
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await checkUserStatus();
    setRefreshing(false);
  }, [checkUserStatus]);

  const pickFile = useCallback(async () => {
    try {
      const result = await RNImagePicker.launchImageLibraryAsync({
        mediaTypes: RNImagePicker.MediaTypeOptions.All,
        allowsEditing: false,
        quality: 1,
      });

      if (!result.canceled && result.assets[0]) {
        const file = result.assets[0];
        const maxSize =
          subscription?.status === "active"
            ? 500 * 1024 * 1024
            : 100 * 1024 * 1024;

        if (file.fileSize > maxSize) {
          setError("File size exceeds limit");
          return;
        }

        setUploadedFile(file);
        setError(null);
      }
    } catch (error) {
      console.error("Error picking file:", error);
      setError("Failed to select file");
    }
  }, [subscription]);

  const processFile = useCallback(
    async (processType) => {
      if (!uploadedFile) return;

      setProcessing(true);
      setError(null);

      try {
        let endpoint = "";
        let body = {};

        switch (processType) {
          case "video":
            endpoint = "/api/process-video";
            body = {
              videoFile: uploadedFile,
              targetLanguage: selectedLanguage,
              outputFormat: "pdf",
              extractFrames: 5,
            };
            break;
          case "pdf":
            endpoint = "/api/process-pdf-text";
            body = { pdfUrl: uploadedFile.uri };
            break;
          case "voice":
            endpoint = "/api/generate-expressive-voice";
            body = {
              text: "Sample text for voice generation",
              voiceStyle: "auto",
              isSubscribed: subscription?.status === "active",
            };
            break;
        }

        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });

        const data = await response.json();

        if (response.ok) {
          setProcessedResult(data);
          setSuccess("File processed successfully!");
        } else {
          setError(data.error || "Processing failed");
          if (data.status === 429) {
            setShowSubscriptionModal(true);
          }
        }
      } catch (error) {
        console.error("Processing error:", error);
        setError("Failed to process file");
      } finally {
        setProcessing(false);
      }
    },
    [uploadedFile, selectedLanguage, subscription]
  );

  const sendChatMessage = useCallback(async () => {
    if (!chatInput.trim()) return;

    const userMessage = {
      role: "user",
      content: chatInput,
      timestamp: new Date(),
    };
    setChatMessages((prev) => [...prev, userMessage]);
    setChatInput("");

    try {
      const response = await fetch("/integrations/chat-gpt/conversationgpt4", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content: `You are an AI assistant for a video and PDF processing app. Respond in ${languages[selectedLanguage].name}.`,
            },
            { role: "user", content: chatInput },
          ],
        }),
      });

      const data = await response.json();
      const aiMessage = {
        role: "assistant",
        content: data.choices[0].message.content,
        timestamp: new Date(),
      };
      setChatMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage = {
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again.",
        timestamp: new Date(),
      };
      setChatMessages((prev) => [...prev, errorMessage]);
    }
  }, [chatInput, selectedLanguage]);

  const changeLanguage = useCallback((langCode) => {
    setSelectedLanguage(langCode);
    setIsRTL(languages[langCode].rtl);
    setShowLanguageModal(false);
  }, []);

  const openSubscriptionUpgrade = useCallback(async () => {
    try {
      const response = await fetch("/api/stripe-checkout-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ redirectURL: window.location.href }),
      });

      const data = await response.json();
      if (data.url) {
        RNLinking.openURL(data.url);
      }
    } catch (error) {
      console.error("Subscription error:", error);
    }
  }, []);

  useEffect(() => {
    checkUserStatus();
  }, [checkUserStatus]);

  const renderHeader = () => (
    <RNView
      style={{
        flexDirection: isRTL ? "row-reverse" : "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: "#667eea",
        paddingTop: 50,
      }}
    >
      <RNText
        style={{
          fontSize: 20,
          fontWeight: "bold",
          color: "white",
        }}
      >
        {t.appTitle}
      </RNText>

      <RNView
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          alignItems: "center",
        }}
      >
        <RNTouchableOpacity
          onPress={() => setShowLanguageModal(true)}
          style={{
            backgroundColor: "rgba(255,255,255,0.2)",
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 15,
            marginRight: isRTL ? 0 : 10,
            marginLeft: isRTL ? 10 : 0,
          }}
        >
          <RNText style={{ color: "white", fontSize: 12 }}>
            {languages[selectedLanguage].flag}{" "}
            {languages[selectedLanguage].name}
          </RNText>
        </RNTouchableOpacity>

        {subscription && (
          <RNView
            style={{
              backgroundColor:
                subscription.status === "active"
                  ? "#4CAF50"
                  : subscription.isOwner
                  ? "#FF9800"
                  : "#f44336",
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 10,
            }}
          >
            <RNText
              style={{ color: "white", fontSize: 10, fontWeight: "bold" }}
            >
              {subscription.isOwner
                ? t.owner
                : subscription.status === "active"
                ? t.premium
                : t.free}
            </RNText>
          </RNView>
        )}
      </RNView>
    </RNView>
  );

  const renderTabBar = () => (
    <RNView
      style={{
        flexDirection: "row",
        backgroundColor: "white",
        borderTopWidth: 1,
        borderTopColor: "#e0e0e0",
        paddingVertical: 10,
      }}
    >
      {[
        { key: "home", icon: "🏠", label: t.home },
        { key: "chat", icon: "💬", label: t.chat },
        { key: "files", icon: "📁", label: t.files },
        { key: "settings", icon: "⚙️", label: t.settings },
      ].map((tab) => (
        <RNTouchableOpacity
          key={tab.key}
          onPress={() => setActiveTab(tab.key)}
          style={{
            flex: 1,
            alignItems: "center",
            paddingVertical: 5,
          }}
        >
          <RNText style={{ fontSize: 20, marginBottom: 2 }}>{tab.icon}</RNText>
          <RNText
            style={{
              fontSize: 12,
              color: activeTab === tab.key ? "#667eea" : "#666",
              fontWeight: activeTab === tab.key ? "bold" : "normal",
            }}
          >
            {tab.label}
          </RNText>
        </RNTouchableOpacity>
      ))}
    </RNView>
  );

  const renderHomeTab = () => (
    <RNScrollView
      style={{ flex: 1 }}
      refreshControl={
        <RNRefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <RNView style={{ padding: 20 }}>
        {subscription &&
          subscription.status !== "active" &&
          !subscription.isOwner && (
            <RNView
              style={{
                backgroundColor: "#fff3cd",
                padding: 15,
                borderRadius: 10,
                marginBottom: 20,
                borderLeftWidth: 4,
                borderLeftColor: "#ffc107",
              }}
            >
              <RNText style={{ fontWeight: "bold", marginBottom: 5 }}>
                {t.usageLimit}
              </RNText>
              <RNText style={{ marginBottom: 10 }}>{t.dailyUsage}: 1/1</RNText>
              <RNTouchableOpacity
                onPress={openSubscriptionUpgrade}
                style={{
                  backgroundColor: "#667eea",
                  padding: 10,
                  borderRadius: 5,
                  alignItems: "center",
                }}
              >
                <RNText style={{ color: "white", fontWeight: "bold" }}>
                  {t.upgradeNow}
                </RNText>
              </RNTouchableOpacity>
            </RNView>
          )}

        <RNView
          style={{
            backgroundColor: "white",
            borderRadius: 15,
            padding: 20,
            marginBottom: 20,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
          }}
        >
          <RNText
            style={{
              fontSize: 18,
              fontWeight: "bold",
              marginBottom: 15,
              textAlign: isRTL ? "right" : "left",
            }}
          >
            {t.uploadFile}
          </RNText>

          <RNTouchableOpacity
            onPress={pickFile}
            style={{
              borderWidth: 2,
              borderColor: uploadedFile ? "#4CAF50" : "#ddd",
              borderStyle: "dashed",
              borderRadius: 10,
              padding: 30,
              alignItems: "center",
              backgroundColor: uploadedFile ? "#f0f8f0" : "#f9f9f9",
            }}
          >
            <RNText style={{ fontSize: 40, marginBottom: 10 }}>
              {uploadedFile ? "✅" : "📁"}
            </RNText>
            <RNText
              style={{
                textAlign: "center",
                color: "#666",
                marginBottom: 10,
              }}
            >
              {uploadedFile
                ? uploadedFile.fileName || "File selected"
                : t.dragDrop}
            </RNText>
            <RNText
              style={{
                fontSize: 12,
                color: "#999",
                textAlign: "center",
              }}
            >
              {t.supportedFormats}
            </RNText>
            <RNText
              style={{
                fontSize: 12,
                color: "#999",
                textAlign: "center",
                marginTop: 5,
              }}
            >
              {t.maxFileSize}
            </RNText>
          </RNTouchableOpacity>

          {uploadedFile && (
            <RNView style={{ marginTop: 20 }}>
              <RNText
                style={{
                  fontSize: 16,
                  fontWeight: "bold",
                  marginBottom: 15,
                  textAlign: isRTL ? "right" : "left",
                }}
              >
                Processing Options:
              </RNText>

              <RNView
                style={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                }}
              >
                {[
                  { key: "video", icon: "🎥", label: t.videoToPdf },
                  { key: "pdf", icon: "📄", label: t.pdfToAudio },
                  { key: "translate", icon: "🌐", label: t.translate },
                  { key: "analyze", icon: "🤖", label: t.analyze },
                ].map((option) => (
                  <RNTouchableOpacity
                    key={option.key}
                    onPress={() => processFile(option.key)}
                    disabled={processing}
                    style={{
                      width: "48%",
                      backgroundColor: "#667eea",
                      padding: 15,
                      borderRadius: 10,
                      alignItems: "center",
                      marginBottom: 10,
                      opacity: processing ? 0.6 : 1,
                    }}
                  >
                    <RNText style={{ fontSize: 24, marginBottom: 5 }}>
                      {option.icon}
                    </RNText>
                    <RNText
                      style={{
                        color: "white",
                        fontWeight: "bold",
                        textAlign: "center",
                        fontSize: 12,
                      }}
                    >
                      {option.label}
                    </RNText>
                  </RNTouchableOpacity>
                ))}
              </RNView>
            </RNView>
          )}

          {processing && (
            <RNView
              style={{
                marginTop: 20,
                alignItems: "center",
                padding: 20,
              }}
            >
              <RNActivityIndicator size="large" color="#667eea" />
              <RNText
                style={{
                  marginTop: 10,
                  color: "#667eea",
                  fontWeight: "bold",
                }}
              >
                {t.processing}
              </RNText>
            </RNView>
          )}

          {processedResult && (
            <RNView
              style={{
                marginTop: 20,
                backgroundColor: "#f0f8f0",
                padding: 15,
                borderRadius: 10,
              }}
            >
              <RNText
                style={{
                  fontWeight: "bold",
                  marginBottom: 10,
                  color: "#4CAF50",
                }}
              >
                ✅ Processing Complete!
              </RNText>
              <RNTouchableOpacity
                style={{
                  backgroundColor: "#4CAF50",
                  padding: 10,
                  borderRadius: 5,
                  alignItems: "center",
                }}
              >
                <RNText style={{ color: "white", fontWeight: "bold" }}>
                  {t.downloadResult}
                </RNText>
              </RNTouchableOpacity>
            </RNView>
          )}
        </RNView>
      </RNView>
    </RNScrollView>
  );

  const renderChatTab = () => (
    <RNView style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      <RNScrollView
        style={{ flex: 1, padding: 15 }}
        showsVerticalScrollIndicator={false}
      >
        {chatMessages.map((message, index) => (
          <RNView
            key={index}
            style={{
              alignSelf:
                message.role === "user"
                  ? isRTL
                    ? "flex-start"
                    : "flex-end"
                  : isRTL
                  ? "flex-end"
                  : "flex-start",
              backgroundColor: message.role === "user" ? "#667eea" : "white",
              padding: 12,
              borderRadius: 15,
              marginBottom: 10,
              maxWidth: "80%",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.1,
              shadowRadius: 2,
              elevation: 2,
            }}
          >
            <RNText
              style={{
                color: message.role === "user" ? "white" : "#333",
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {message.content}
            </RNText>
            <RNText
              style={{
                fontSize: 10,
                color:
                  message.role === "user" ? "rgba(255,255,255,0.7)" : "#999",
                marginTop: 5,
                textAlign: isRTL ? "right" : "left",
              }}
            >
              {message.timestamp.toLocaleTimeString()}
            </RNText>
          </RNView>
        ))}
      </RNScrollView>

      <RNView
        style={{
          flexDirection: isRTL ? "row-reverse" : "row",
          padding: 15,
          backgroundColor: "white",
          alignItems: "center",
        }}
      >
        <RNTextInput
          style={{
            flex: 1,
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 25,
            paddingHorizontal: 15,
            paddingVertical: 10,
            marginRight: isRTL ? 0 : 10,
            marginLeft: isRTL ? 10 : 0,
            textAlign: isRTL ? "right" : "left",
          }}
          placeholder={t.chatPlaceholder}
          value={chatInput}
          onChangeText={setChatInput}
          multiline
          maxLength={500}
        />
        <RNTouchableOpacity
          onPress={sendChatMessage}
          disabled={!chatInput.trim()}
          style={{
            backgroundColor: chatInput.trim() ? "#667eea" : "#ccc",
            width: 45,
            height: 45,
            borderRadius: 22.5,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <RNText style={{ color: "white", fontSize: 16 }}>
            {isRTL ? "⬅️" : "➡️"}
          </RNText>
        </RNTouchableOpacity>
      </RNView>
    </RNView>
  );

  const renderFilesTab = () => (
    <RNView style={{ flex: 1, padding: 20 }}>
      <RNText
        style={{
          fontSize: 18,
          fontWeight: "bold",
          marginBottom: 20,
          textAlign: isRTL ? "right" : "left",
        }}
      >
        {t.files}
      </RNText>
      <RNView
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <RNText style={{ fontSize: 40, marginBottom: 10 }}>📁</RNText>
        <RNText style={{ color: "#666", textAlign: "center" }}>
          No files uploaded yet
        </RNText>
      </RNView>
    </RNView>
  );

  const renderSettingsTab = () => (
    <RNScrollView style={{ flex: 1, padding: 20 }}>
      <RNText
        style={{
          fontSize: 18,
          fontWeight: "bold",
          marginBottom: 20,
          textAlign: isRTL ? "right" : "left",
        }}
      >
        {t.settings}
      </RNText>

      <RNTouchableOpacity
        onPress={() => setShowLanguageModal(true)}
        style={{
          backgroundColor: "white",
          padding: 15,
          borderRadius: 10,
          marginBottom: 15,
          flexDirection: isRTL ? "row-reverse" : "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <RNText style={{ fontSize: 16 }}>{t.language}</RNText>
        <RNText style={{ color: "#667eea" }}>
          {languages[selectedLanguage].flag} {languages[selectedLanguage].name}
        </RNText>
      </RNTouchableOpacity>

      <RNTouchableOpacity
        onPress={() => setShowSubscriptionModal(true)}
        style={{
          backgroundColor: "white",
          padding: 15,
          borderRadius: 10,
          marginBottom: 15,
          flexDirection: isRTL ? "row-reverse" : "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <RNText style={{ fontSize: 16 }}>{t.subscription}</RNText>
        <RNText style={{ color: "#667eea" }}>
          {subscription?.isOwner
            ? t.owner
            : subscription?.status === "active"
            ? t.premium
            : t.free}
        </RNText>
      </RNTouchableOpacity>

      <RNTouchableOpacity
        style={{
          backgroundColor: "#f44336",
          padding: 15,
          borderRadius: 10,
          alignItems: "center",
        }}
      >
        <RNText style={{ color: "white", fontWeight: "bold" }}>
          {t.signOut}
        </RNText>
      </RNTouchableOpacity>
    </RNScrollView>
  );

  const renderLanguageModal = () => (
    <RNModal
      visible={showLanguageModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowLanguageModal(false)}
    >
      <RNView
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.5)",
          justifyContent: "flex-end",
        }}
      >
        <RNView
          style={{
            backgroundColor: "white",
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            padding: 20,
            maxHeight: "70%",
          }}
        >
          <RNText
            style={{
              fontSize: 18,
              fontWeight: "bold",
              marginBottom: 20,
              textAlign: "center",
            }}
          >
            {t.language}
          </RNText>

          <RNScrollView>
            {Object.entries(languages).map(([code, lang]) => (
              <RNTouchableOpacity
                key={code}
                onPress={() => changeLanguage(code)}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  padding: 15,
                  backgroundColor:
                    selectedLanguage === code ? "#f0f0f0" : "transparent",
                  borderRadius: 10,
                  marginBottom: 5,
                }}
              >
                <RNText style={{ fontSize: 24, marginRight: 15 }}>
                  {lang.flag}
                </RNText>
                <RNText
                  style={{
                    fontSize: 16,
                    fontWeight: selectedLanguage === code ? "bold" : "normal",
                  }}
                >
                  {lang.name}
                </RNText>
              </RNTouchableOpacity>
            ))}
          </RNScrollView>

          <RNTouchableOpacity
            onPress={() => setShowLanguageModal(false)}
            style={{
              backgroundColor: "#667eea",
              padding: 15,
              borderRadius: 10,
              alignItems: "center",
              marginTop: 20,
            }}
          >
            <RNText style={{ color: "white", fontWeight: "bold" }}>
              Close
            </RNText>
          </RNTouchableOpacity>
        </RNView>
      </RNView>
    </RNModal>
  );

  const renderSubscriptionModal = () => (
    <RNModal
      visible={showSubscriptionModal}
      transparent
      animationType="slide"
      onRequestClose={() => setShowSubscriptionModal(false)}
    >
      <RNView
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.5)",
          justifyContent: "center",
          padding: 20,
        }}
      >
        <RNView
          style={{
            backgroundColor: "white",
            borderRadius: 20,
            padding: 25,
            alignItems: "center",
          }}
        >
          <RNText style={{ fontSize: 24, marginBottom: 10 }}>⭐</RNText>
          <RNText
            style={{
              fontSize: 20,
              fontWeight: "bold",
              marginBottom: 15,
              textAlign: "center",
            }}
          >
            Upgrade to Premium
          </RNText>

          <RNText
            style={{
              textAlign: "center",
              color: "#666",
              marginBottom: 20,
              lineHeight: 22,
            }}
          >
            Get unlimited processing, larger file uploads, and priority support
            for just $5/month.
          </RNText>

          <RNTouchableOpacity
            onPress={openSubscriptionUpgrade}
            style={{
              backgroundColor: "#667eea",
              padding: 15,
              borderRadius: 10,
              alignItems: "center",
              width: "100%",
              marginBottom: 10,
            }}
          >
            <RNText
              style={{ color: "white", fontWeight: "bold", fontSize: 16 }}
            >
              {t.upgradeNow}
            </RNText>
          </RNTouchableOpacity>

          <RNTouchableOpacity
            onPress={() => setShowSubscriptionModal(false)}
            style={{
              padding: 10,
              alignItems: "center",
            }}
          >
            <RNText style={{ color: "#666" }}>Maybe Later</RNText>
          </RNTouchableOpacity>
        </RNView>
      </RNView>
    </RNModal>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return renderHomeTab();
      case "chat":
        return renderChatTab();
      case "files":
        return renderFilesTab();
      case "settings":
        return renderSettingsTab();
      default:
        return renderHomeTab();
    }
  };

  return (
    <RNView style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      {renderHeader()}

      {error && (
        <RNView
          style={{
            backgroundColor: "#ffebee",
            padding: 10,
            borderLeftWidth: 4,
            borderLeftColor: "#f44336",
          }}
        >
          <RNText style={{ color: "#c62828" }}>{error}</RNText>
        </RNView>
      )}

      {success && (
        <RNView
          style={{
            backgroundColor: "#e8f5e8",
            padding: 10,
            borderLeftWidth: 4,
            borderLeftColor: "#4CAF50",
          }}
        >
          <RNText style={{ color: "#2e7d32" }}>{success}</RNText>
        </RNView>
      )}

      <RNView style={{ flex: 1 }}>{renderContent()}</RNView>

      {renderTabBar()}
      {renderLanguageModal()}
      {renderSubscriptionModal()}
    </RNView>
  );
}

export default MainComponent;