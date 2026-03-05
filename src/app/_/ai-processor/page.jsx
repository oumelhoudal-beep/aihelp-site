"use client";
import React from "react";

function MainComponent() {
  const [messages, setMessages] = React.useState([]);
  const [inputMessage, setInputMessage] = React.useState("");
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [selectedLanguage, setSelectedLanguage] = React.useState("ar");
  const [uploadedFile, setUploadedFile] = React.useState(null);
  const [dragActive, setDragActive] = React.useState(false);
  const [freeUsageCount, setFreeUsageCount] = React.useState(0);
  const [showUpgradeModal, setShowUpgradeModal] = React.useState(false);
  const [isOwner, setIsOwner] = React.useState(false);
  const [isSubscribed, setIsSubscribed] = React.useState(false);

  const user = null; // Placeholder for user data
  const userLoading = false; // Placeholder for user loading state

  React.useEffect(() => {
    if (!userLoading && user) {
      checkUserStatus();
    }
  }, [user, userLoading]);

  const checkUserStatus = async () => {
    try {
      const response = await fetch("/api/check-usage-limit", {
        method: "POST",
      });
      const data = await response.json();

      if (data.subscription === "owner") {
        setIsOwner(true);
        setIsSubscribed(false);
        setFreeUsageCount(0);
      } else if (data.subscription === "premium") {
        setIsOwner(false);
        setIsSubscribed(true);
        setFreeUsageCount(0);
      } else {
        setIsOwner(false);
        setIsSubscribed(false);
        setFreeUsageCount(data.usageCount || 0);
      }
    } catch (error) {
      console.error("Error checking user status:", error);
    }
  };

  React.useEffect(() => {
    const savedLanguage = localStorage.getItem("selectedLanguage");
    const savedDirection = localStorage.getItem("languageDirection");
    const savedUsageCount = localStorage.getItem("freeUsageCount");

    if (savedLanguage) {
      setSelectedLanguage(savedLanguage);
      document.documentElement.dir = savedDirection || "ltr";
    } else {
      setSelectedLanguage("ar");
      document.documentElement.dir = "rtl";
      localStorage.setItem("selectedLanguage", "ar");
      localStorage.setItem("languageDirection", "rtl");
    }

    if (savedUsageCount) {
      setFreeUsageCount(parseInt(savedUsageCount));
    }

    const welcomeMessages = {
      ar: "مرحباً! أنا مساعدك الذكي المتطور لمعالجة الفيديو والـ PDF. يمكنني:\n\n🎥 ترجمة الفيديوهات لأي لغة مع المحافظة على المعنى الأصلي\n📄 تحويل PDF إلى فيديو بصوت ذكي أو صوتك الخاص\n🎬 تحويل الفيديو إلى PDF مع استخراج النص\n📊 تلخيص ذكي وتحويل المحتوى إلى مخططات توضيحية\n🔗 معالجة روابط الفيديو من YouTube وVimeo مباشرة\n🎙️ دعم الملفات الصوتية لإنشاء أصوات مخصصة\n\n✨ ميزات جديدة:\n• ترجمة متقدمة تحافظ على السياق\n• إنشاء فيديوهات تفاعلية من PDF\n• تحليل ذكي وإنشاء مخططات توضيحية (مخططات تدفق، خرائط ذهنية)\n• تلخيص شامل مع إمكانية التصدير\n\nلديك 5 استخدامات مجانية، ثم يمكنك الاشتراك مقابل 10$ شهرياً للاستخدام اللامحدود.",

      en: "Hello! I'm your advanced AI assistant for video and PDF processing. I can:\n\n🎥 Translate videos to any language while preserving original meaning\n📄 Convert PDF to video with AI voice or your custom voice\n🎬 Convert video to PDF with text extraction\n📊 Smart summarization and create explanatory diagrams\n🔗 Process video URLs from YouTube and Vimeo directly\n🎙️ Support audio files for custom voice creation\n\n✨ New Features:\n• Advanced translation preserving context\n• Interactive video creation from PDFs\n• Smart analysis and explanatory diagram creation (flowcharts, mind maps)\n• Comprehensive summaries with export options\n\nYou have 5 free uses, then you can subscribe for $10/month for unlimited access.",

      fr: "Bonjour! Je suis votre assistant IA avancé pour le traitement vidéo et PDF. Je peux:\n\n🎥 Traduire des vidéos dans n'importe quelle langue en préservant le sens original\n📄 Convertir PDF en vidéo avec voix IA ou votre voix personnalisée\n🎬 Convertir vidéo en PDF avec extraction de texte\n📊 Résumé intelligent et création de diagrammes explicatifs\n🔗 Traiter les URLs vidéo de YouTube et Vimeo directement\n🎙️ Support des fichiers audio pour création de voix personnalisée\n\n✨ Nouvelles fonctionnalités:\n• Traduction avancée préservant le contexte\n• Création vidéo interactive à partir de PDFs\n• Analyse intelligente et création de diagrammes explicatifs (organigrammes, cartes mentales)\n• Résumés complets avec options d'export\n\nVous avez 5 utilisations gratuites, puis vous pouvez vous abonner pour 10$/mois pour un accès illimité.",

      de: "Hallo! Ich bin Ihr fortgeschrittener KI-Assistent für Video- und PDF-Verarbeitung. Ich kann:\n\n🎥 Videos in jede Sprache übersetzen und dabei die ursprüngliche Bedeutung bewahren\n📄 PDF in Video mit KI-Stimme oder Ihrer eigenen Stimme konvertieren\n🎬 Video in PDF mit Textextraktion konvertieren\n📊 Intelligente Zusammenfassung und Erstellung von Erklärungsdiagrammen\n🔗 Video-URLs von YouTube und Vimeo direkt verarbeiten\n🎙️ Unterstützung von Audiodateien für benutzerdefinierte Stimmerstellung\n\n✨ Neue Funktionen:\n• Erweiterte Übersetzung mit Kontextbewahrung\n• Interaktive Videoerstellung aus PDFs\n• Intelligente Analyse und Erstellung von Erklärungsdiagrammen (Flussdiagramme, Mind Maps)\n• Umfassende Zusammenfassungen mit Exportoptionen\n\nSie haben 5 kostenlose Nutzungen, dann können Sie für 10$/Monat für unbegrenzten Zugang abonnieren.",

      es: "¡Hola! Soy tu asistente de IA avanzado para procesamiento de video y PDF. Puedo:\n\n🎥 Traducir videos a cualquier idioma preservando el significado original\n📄 Convertir PDF a video con voz IA o tu voz personalizada\n🎬 Convertir video a PDF con extracción de texto\n📊 Resumen inteligente y creación de diagramas explicativos\n🔗 Procesar URLs de video de YouTube y Vimeo directamente\n🎙️ Soporte de archivos de audio para creación de voz personalizada\n\n✨ Nuevas características:\n• Traducción avanzada preservando contexto\n• Creación de video interactivo desde PDFs\n• Análisis inteligente y creación de diagramas explicativos (diagramas de flujo, mapas mentales)\n• Resúmenes completos con opciones de exportación\n\nTienes 5 usos gratuitos, luego puedes suscribirte por $10/mes para acceso ilimitado.",

      it: "Ciao! Sono il tuo assistente AI avanzato per l'elaborazione di video e PDF. Posso:\n\n🎥 Tradurre video in qualsiasi lingua preservando il significato originale\n📄 Convertire PDF in video con voce AI o la tua voce personalizzata\n🎬 Convertire video in PDF con estrazione del testo\n📊 Riassunto intelligente e creazione di diagrammi esplicativi\n🔗 Elaborare URL video da YouTube e Vimeo direttamente\n🎙️ Supporto file audio per creazione voce personalizzata\n\n✨ Nuove funzionalità:\n• Traduzione avanzata preservando il contesto\n• Creazione video interattiva da PDF\n• Analisi intelligente e creazione di diagrammi esplicativi (diagrammi di flusso, mappe mentali)\n• Riassunti completi con opzioni di esportazione\n\nHai 5 usi gratuiti, poi puoi abbonarti per $10/mese per accesso illimitato.",

      zh: "你好！我是您的高级AI助手，专门处理视频和PDF。我可以：\n\n🎥 将视频翻译成任何语言并保持原意\n📄 将PDF转换为带AI语音或您自定义语音的视频\n🎬 将视频转换为PDF并提取文本\n📊 智能摘要和创建解释性图表\n🔗 直接处理YouTube和Vimeo的视频URL\n🎙️ 支持音频文件创建自定义语音\n\n✨ 新功能：\n• 保持上下文的高级翻譯\n• 从PDF创建交互式视频\n• 智能分析和创建解释性图表（流程图、思维导图）\n• 带导出选项的包括的な要約\n\n您有5次免费使用，然后可以订阅每月10美元获得无限访问。",

      ko: "안녕하세요! 저는 비디오 및 PDF 처리를 위한 고급 AI 어시스턴트입니다. 저는 다음을 할 수 있습니다:\n\n🎥 원래 의미를 보존하면서 비디오를 모든 언어로 번역\n📄 AI 음성 또는 사용자 정의 음성으로 PDF를 비디오로 변환\n🎬 텍스트 추출과 함께 비디오를 PDF로 변환\n📊 스마트 요약 및 설명 다이어그램 생성\n🔗 YouTube 및 Vimeo의 비디오 URL 직접 처리\n🎙️ 사용자 정의 음성 생성을 위한 오디오 파일 지원\n\n✨ 새로운 기능:\n• 컨텍스트를 보존하는 고급 번역\n• PDF에서 대화형 비디오 생성\n• 스마트 분석 및 설명 다이어그램 생성 (플로우차트, 마인드맵)\n• 내보내기 옵션이 있는 포괄적인 요약\n\n5번의 무료 사용이 있으며, 그 후月 $10로 구독하여 무제한 액세스를 받을 수 있습니다.",

      ja: "こんにちは！私はビデオとPDF処理のための高度なAIアシスタントです。私は以下ができます:\n\n🎥 元の意味を保持しながらビデオを任意の言語に翻訳\n📄 AI音声またはカスタム音声でPDFをビデオに変換\n🎬 テキスト抽出でビデオをPDFに変換\n📊 スマート要約と説明図の作成\n🔗 YouTubeとVimeoのビデオURLを直接処理\n🎙️ カスタム音声作成のためのオーディオファイルサポート\n\n✨ 新機能：\n• コンテキストを保持する高度な翻訳\n• PDFからのインタラクティブビデオ作成\n• スマート分析と説明図の作成（フローチャート、マインドマップ）\n• エクスポートオプション付きの包括的な要約\n\n5回の無料使用があり、その後月額10ドルで無制限アクセスを購読できます。",
    };

    setMessages([
      {
        id: 1,
        type: "assistant",
        content: welcomeMessages[savedLanguage || "ar"] || welcomeMessages.ar,
        timestamp: new Date(),
      },
    ]);
  }, []);

  const languages = [
    { code: "ar", name: "العربية", flag: "🇸🇦" },
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "fr", name: "Français", flag: "🇫🇷" },
    { code: "de", name: "Deutsch", flag: "🇩🇪" },
    { code: "es", name: "Español", flag: "🇪🇸" },
    { code: "it", name: "Italiano", flag: "🇮🇹" },
    { code: "zh", name: "中文", flag: "🇨🇳" },
    { code: "ko", name: "한국어", flag: "🇰🇷" },
    { code: "ja", name: "日本語", flag: "🇯🇵" },
  ];

  const messagesEndRef = React.useRef(null);
  const fileInputRef = React.useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFileUpload(files[0]);
    }
  };

  const checkUsageLimit = () => {
    if (!user) {
      const signInMessages = {
        ar: "يجب تسجيل الدخول أولاً للاستفادة من الخدمة",
        en: "Please sign in first to use the service",
        fr: "Veuillez vous connecter d'abord pour utiliser le service",
        de: "Bitte melden Sie sich zuerst an, um den Service zu nutzen",
        es: "Por favor inicie sesión primero para usar el servicio",
        it: "Effettua prima l'accesso per utilizzare il servizio",
        zh: "请先登录以使用该服务",
        ko: "서비스를 이용하려면 먼저 로그인하세요",
        ja: "サービスを利用するには、まずサインインしてください",
      };

      addMessage(
        "assistant",
        signInMessages[selectedLanguage] || signInMessages.ar
      );

      setTimeout(() => {
        window.location.href = "/account/signin?callbackUrl=/ai-processor";
      }, 2000);

      return false;
    }

    if (isOwner) {
      return true;
    }

    if (isSubscribed) {
      return true;
    }

    if (freeUsageCount >= 5) {
      setShowUpgradeModal(true);
      return false;
    }

    return true;
  };

  const incrementUsageCount = async () => {
    if (!isOwner && !isSubscribed && user) {
      await checkUserStatus();
    }
  };

  const handleFileUpload = async (file) => {
    if (!user) {
      const signInMessages = {
        ar: "يجب تسجيل الدخول أولاً لرفع الملفات",
        en: "Please sign in first to upload files",
        fr: "Veuillez vous connecter d'abord pour télécharger des fichiers",
        de: "Bitte melden Sie sich zuerst an, um Dateien hochzuladen",
        es: "Por favor inicie sesión primero para subir archivos",
        it: "Effettua prima l'accesso per caricare file",
        zh: "请先登录以上传文件",
        ko: "파일을 업로드하려면 먼저 로그인하세요",
        ja: "ファイルをアップロードするには、まずサインインしてください",
      };

      addMessage(
        "assistant",
        signInMessages[selectedLanguage] || signInMessages.en
      );

      setTimeout(() => {
        window.location.href = "/account/signin?callbackUrl=/ai-processor";
      }, 2000);

      return;
    }

    if (!checkUsageLimit()) {
      return;
    }

    const maxSize = isOwner
      ? Infinity
      : isSubscribed
      ? 500 * 1024 * 1024
      : 50 * 1024 * 1024;

    if (file.size > maxSize && !isOwner) {
      addMessage(
        "assistant",
        getLocalizedText(
          "fileSizeError",
          selectedLanguage,
          isSubscribed ? "500" : "50"
        )
      );
      return;
    }

    const allowedTypes = [
      "video/mp4",
      "video/avi",
      "video/mov",
      "video/wmv",
      "video/flv",
      "application/pdf",
      "audio/mp3",
      "audio/wav",
      "audio/m4a",
    ];

    if (!allowedTypes.includes(file.type)) {
      addMessage(
        "assistant",
        getLocalizedText("fileTypeError", selectedLanguage)
      );
      return;
    }

    await incrementUsageCount();

    setUploadedFile(file);
    addMessage(
      "user",
      `${getLocalizedText("fileUploaded", selectedLanguage)}: ${file.name}`
    );
    addMessage(
      "assistant",
      getLocalizedText("fileUploadSuccess", selectedLanguage)
    );

    if (!isOwner && !isSubscribed) {
      const remaining = 5 - freeUsageCount;
      if (remaining > 0) {
        const remainingMessage = {
          ar: `متبقي لديك ${remaining} استخدامات مجانية من أصل 5`,
          en: `You have ${remaining} free uses remaining out of 5`,
          fr: `Il vous reste ${remaining} utilisations gratuites sur 5`,
          de: `Sie haben noch ${remaining} kostenlose Nutzungen von 5`,
          es: `Te quedan ${remaining} usos gratuitos de 5`,
          it: `Ti rimangono ${remaining} usi gratuiti su 5`,
          zh: `您还有${remaining}次免费使用（共5次）`,
          ko: `5번 중 ${remaining}번의 무료 사용이 남았습니다`,
          ja: `5回中あと${remaining}回の無料使用が残っています`,
        };

        setTimeout(() => {
          addMessage(
            "assistant",
            remainingMessage[selectedLanguage] || remainingMessage.en
          );
        }, 1000);
      }
    }
  };

  const getLocalizedText = (key, lang, param = "") => {
    const texts = {
      pleaseSignIn: {
        ar: "يرجى تسجيل الدخول أولاً للاستفادة من الخدمة",
        en: "Please sign in first to use the service",
        fr: "Veuillez vous connecter d'abord pour utiliser le service",
        de: "Bitte melden Sie sich zuerst an, um den Service zu nutzen",
        es: "Por favor inicie sesión primero para usar el servicio",
        it: "Effettua prima l'accesso per utilizzare il servizio",
        zh: "请先登录以使用该服务",
        ko: "서비스를 이용하려면 먼저 로그인하세요",
        ja: "サービスを利用するには、まずサインインしてください",
      },
      fileSizeError: {
        ar: `حجم الملف كبير جداً. الحد الأقصى ${param} ميجابايت.`,
        en: `File size too large. Maximum ${param} MB.`,
        fr: `Taille de fichier trop grande. Maximum ${param} Mo.`,
        de: `Dateigröße zu groß. Maximum ${param} MB.`,
        es: `Tamaño de archivo demasiado grande. Máximo ${param} MB.`,
        it: `Dimensione file troppo grande. Massimo ${param} MB.`,
        zh: `文件大小过大。最大 ${param} MB。`,
        ko: `파일 크기가 너무 큽니다. 최대 ${param} MB.`,
        ja: `ファイルサイズが大きすぎます。最大 ${param} MB。`,
      },
      fileTypeError: {
        ar: "نوع الملف غير مدعوم. يرجى رفع ملف فيديو أو PDF أو صوت.",
        en: "File type not supported. Please upload a video, PDF, or audio file.",
        fr: "Type de fichier non pris en charge. Veuillez télécharger un fichier vidéo, PDF ou audio.",
        de: "Dateityp nicht unterstützt. Bitte laden Sie eine Video-, PDF- oder Audiodatei hoch.",
        es: "Tipo de archivo no compatible. Sube un archivo de video, PDF o audio.",
        it: "Tipo di file non supportato. Carica un file video, PDF o audio.",
        zh: "不支持的文件类型。请上传视频、PDF或音频文件。",
        ko: "지원되지 않는 파일 형식입니다. 비디오, PDF 또는 오디오 파일을 업로드하세요.",
        ja: "サポートされていないファイル形式です。ビデオ、PDF、またはオーディオファイルをアップロードしてください。",
      },
      fileUploaded: {
        ar: "تم رفع الملف",
        en: "File uploaded",
        fr: "Fichier téléchargé",
        de: "Datei hochgeladen",
        es: "Archivo subido",
        it: "File caricato",
        zh: "文件已上传",
        ko: "파일 업로드됨",
        ja: "ファイルがアップロードされました",
      },
      fileUploadSuccess: {
        ar: "تم رفع الملف بنجاح! اكتب ما تريد فعله بالملف (مثل: حول إلى PDF، ترجم إلى الإنجليزية، حول إلى صوت)",
        en: "File uploaded successfully! Type what you want to do with the file (e.g., convert to PDF, translate to English, convert to audio)",
        fr: "Fichier téléchargé avec succès! Tapez ce que vous voulez faire avec le fichier (ex: convertir en PDF, traduire en anglais, convertir en audio)",
        de: "Datei erfolgreich hochgeladen! Geben Sie ein, was Sie mit der Datei machen möchten (z.B. in PDF konvertieren, ins Englische übersetzen, in Audio konvertieren)",
        es: "¡Archivo subido exitosamente! Escribe qué quieres hacer con el archivo (ej: convertir a PDF, traducir al inglés, convertir a audio)",
        it: "File caricato con successo! Digita cosa vuoi fare con il file (es: convertire in PDF, tradurre in inglese, convertire in audio)",
        zh: "文件上传成功！输入您想对文件执行的操作（例如：转换为PDF、翻译成英文、转换为音频）",
        ko: "파일이 성공적으로 업로드되었습니다! 파일로 무엇을 하고 싶은지 입력하세요 (예: PDF로 변환, 영어로 번역, 오디오로 변환)",
        ja: "ファイルが正常にアップロードされました！ファイルで何をしたいかを入力してください（例：PDFに変換、英語に翻訳、オーディオに変換）",
      },
      noFileError: {
        ar: "يرجى رفع ملف فيديو أو PDF أولاً.",
        en: "Please upload a video or PDF file first.",
        fr: "Veuillez d'abord télécharger un fichier vidéo ou PDF.",
        de: "Bitte laden Sie zuerst eine Video- oder PDF-Datei hoch.",
        es: "Por favor suba primero un archivo de video o PDF.",
        it: "Carica prima un file video o PDF.",
        zh: "请先上传视频或PDF文件。",
        ko: "먼저 비디오 또는 PDF 파일을 업로드해 주세요.",
        ja: "まずビデオまたはPDFファイルをアップロードしてください。",
      },
      processing: {
        ar: "جاري المعالجة...",
        en: "Processing...",
        fr: "Traitement...",
        de: "Verarbeitung...",
        es: "Procesando...",
        it: "Elaborazione...",
        zh: "处理中...",
        ko: "처리 중...",
        ja: "処理中...",
      },
      processingError: {
        ar: "حدث خطأ أثناء المعالجة. يرجى المحاولة مرة أخرى.",
        en: "Processing error. Please try again.",
        fr: "Erreur de traitement. Veuillez réessayer.",
        de: "Verarbeitungsfehler. Bitte versuchen Sie es erneut.",
        es: "Error de procesamiento. Por favor, inténtelo de nuevo.",
        it: "Errore elaborazione. Per favore riprova.",
        zh: "处理时发生错误。请重试。",
        ko: "처리 중 오류가 발생했습니다. 다시 시도해 주세요.",
        ja: "処理中にエラーが発生しました。もう一度お試しください。",
      },
      usageLimitError: {
        ar: "تم تجاوز حد الاستخدام اليومي.",
        en: "Daily usage limit exceeded.",
        fr: "Limite d'utilisation quotidienne dépassée.",
        de: "Täglicher Nutzungsbeschränkung überschritten.",
        es: "Límite diario de uso excedido.",
        it: "Limite di utilizzo giornaliero superato.",
        zh: "每日使用限制已超过。",
        ko: "일일 사용 제한을 초과했습니다.",
        ja: "日次使用制限を超えました。",
      },
      videoToPdfSuccess: {
        ar: "تم تحويل الفيديو إلى PDF بنجاح!",
        en: "Video converted to PDF successfully!",
        fr: "Vidéo convertie en PDF avec succès!",
        de: "Video erfolgreich in PDF konvertiert!",
        es: "¡Video convertido a PDF exitosamente!",
        it: "Video convertito in PDF con successo!",
        zh: "视频成功转换为PDF！",
        ko: "비디오가 PDF로 성공적으로 변환되었습니다!",
        ja: "ビデオがPDFに正常に変換されました！",
      },
      videoToPdfError: {
        ar: "فشل في تحويل الفيديو إلى PDF",
        en: "Failed to convert video to PDF",
        fr: "Échec de la conversion de la vidéo en PDF",
        de: "Fehler beim Konvertieren des Videos in PDF",
        es: "Error al convertir el video a PDF",
        it: "Impossibile convertire il video in PDF",
        zh: "无法将视频转换为PDF",
        ko: "비디오를 PDF로 변환하지 못했습니다",
        ja: "ビデオをPDFに変換できませんでした",
      },
      translationSuccess: {
        ar: "تم ترجمة الفيديو بنجاح إلى",
        en: "Video translated successfully to",
        fr: "Vidéo traduite avec succès en",
        de: "Video erfolgreich übersetzt nach",
        es: "Video traducido exitosamente a",
        it: "Video tradotto con successo in",
        zh: "视频成功翻译为",
        ko: "비디오가 성공적으로 번역되었습니다:",
        ja: "ビデオが正常に翻訳されました:",
      },
      translationError: {
        ar: "فشل في ترجمة الفيديو",
        en: "Failed to translate video",
        fr: "Échec de la traduction de la vidéo",
        de: "Fehler beim Übersetzen des Videos",
        es: "Error al traducir el video",
        it: "Impossibile tradurre il video",
        zh: "无法翻译视频",
        ko: "비디오 번역에 실패했습니다",
        ja: "ビデオの翻訳に失敗しました",
      },
      pdfToAudioSuccess: {
        ar: "تم تحويل PDF إلى ملف صوتي بنجاح!",
        en: "PDF converted to audio successfully!",
        fr: "PDF converti en audio avec succès!",
        de: "PDF erfolgreich in Audio konvertiert!",
        es: "¡PDF convertido a audio exitosamente!",
        it: "PDF convertito in audio con successo!",
        zh: "PDF成功转换为音频！",
        ko: "PDF가 오디오로 성공적으로 변환되었습니다!",
        ja: "PDFがオーディオに正常に変換されました！",
      },
      pdfToAudioError: {
        ar: "فشل في تحويل PDF إلى صوت",
        en: "Failed to convert PDF to audio",
        fr: "Échec de la conversion du PDF en audio",
        de: "Fehler beim Konvertieren von PDF in Audio",
        es: "Error al convertir PDF a audio",
        it: "Impossibile convertire PDF in audio",
        zh: "无法将PDF转换为音频",
        ko: "PDF를 오디오로 변환하지 못했습니다",
        ja: "PDFをオーディオに変換できませんでした",
      },
      analysisError: {
        ar: "فشل في تحليل الملف",
        en: "Failed to analyze file",
        fr: "Échec de l'analyse du fichier",
        de: "Fehler beim Analysieren der Datei",
        es: "Error al analizar el archivo",
        it: "Impossibile analizzare il file",
        zh: "无法分析文件",
        ko: "파일 분석에 실패했습니다",
        ja: "ファイルの分析に失敗しました",
      },
    };

    return texts[key]?.[lang] || texts[key]?.en || "";
  };

  const addMessage = (type, content, options = {}) => {
    const newMessage = {
      id: Date.now(),
      type,
      content,
      timestamp: new Date(),
      ...options,
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const startProcessing = async (userMessage) => {
    if (!uploadedFile) {
      addMessage(
        "assistant",
        getLocalizedText("noFileError", selectedLanguage)
      );
      return;
    }

    setIsProcessing(true);
    addMessage("assistant", getLocalizedText("processing", selectedLanguage));

    try {
      if (!isOwner && !isSubscribed) {
        const usageResponse = await fetch("/api/check-usage-limit", {
          method: "POST",
        });
        const usageData = await usageResponse.json();

        if (!usageData.allowed) {
          addMessage(
            "assistant",
            usageData.error ||
              getLocalizedText("usageLimitError", selectedLanguage)
          );
          setIsProcessing(false);
          return;
        }
      }

      const lowerMessage = userMessage.toLowerCase();
      let processingType = "ai-analysis";

      if (lowerMessage.includes("pdf") || lowerMessage.includes("convert")) {
        processingType = "video-to-pdf";
      } else if (
        lowerMessage.includes("translate") ||
        lowerMessage.includes("ترجم")
      ) {
        processingType = "video-translate";
      } else if (
        lowerMessage.includes("audio") ||
        lowerMessage.includes("صوت")
      ) {
        processingType = "pdf-audio";
      }

      switch (processingType) {
        case "video-to-pdf":
          await processVideoToPDF();
          break;
        case "video-translate":
          await processVideoTranslation();
          break;
        case "pdf-audio":
          await processPDFToAudio();
          break;
        case "ai-analysis":
          await processAIAnalysis(userMessage);
          break;
      }
    } catch (error) {
      console.error("Processing error:", error);
      addMessage(
        "assistant",
        getLocalizedText("processingError", selectedLanguage)
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const processVideoToPDF = async () => {
    try {
      const response = await fetch("/api/process-video-content", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fileName: uploadedFile.name,
          fileSize: uploadedFile.size,
          action: "video-to-pdf",
        }),
      });

      const result = await response.json();

      if (result.success) {
        addMessage("assistant", "تم تحويل الفيديو إلى PDF بنجاح!", {
          downloadLink: result.pdfUrl,
          fileName: result.fileName,
        });
      } else {
        addMessage("assistant", result.error || "فشل في تحويل الفيديو.");
      }
    } catch (error) {
      addMessage("assistant", "حدث خطأ في تحويل الفيديو.");
    }
  };

  const processVideoTranslation = async () => {
    try {
      const response = await fetch(
        "/integrations/google-translate/language/translate/v2",
        {
          method: "POST",
          body: new URLSearchParams({
            q: "Video translation processing...",
            target: selectedLanguage,
            source: "auto",
          }),
        }
      );

      const result = await response.json();

      if (result.data) {
        addMessage(
          "assistant",
          `تم بدء ترجمة الفيديو إلى ${
            languages.find((l) => l.code === selectedLanguage)?.name
          }. ستتلقى إشعاراً عند اكتمال العملية.`
        );
      }
    } catch (error) {
      addMessage("assistant", "حدث خطأ في ترجمة الفيديو.");
    }
  };

  const processPDFToAudio = async () => {
    try {
      const response = await fetch("/api/process-pdf-text", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fileName: uploadedFile.name,
          language: selectedLanguage,
        }),
      });

      const result = await response.json();

      if (result.success) {
        addMessage("assistant", "تم تحويل PDF إلى ملف صوتي بنجاح!", {
          downloadLink: result.audioUrl,
          fileName: result.fileName,
        });
      } else {
        addMessage("assistant", result.error || "فشل في تحويل PDF إلى صوت.");
      }
    } catch (error) {
      addMessage("assistant", "حدث خطأ في تحويل PDF.");
    }
  };

  const processAIAnalysis = async (userMessage) => {
    try {
      const messages = [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `قم بتحليل هذا الملف: ${uploadedFile.name}. اعطني ملخص شامل عن المحتوى.`,
            },
          ],
        },
      ];

      const response = await fetch("/integrations/gpt-vision/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages }),
      });

      const result = await response.json();

      if (result.choices && result.choices[0]) {
        addMessage("assistant", result.choices[0].message.content);
      } else {
        addMessage("assistant", "فشل في تحليل الملف.");
      }
    } catch (error) {
      addMessage("assistant", "حدث خطأ في التحليل الذكي.");
    }
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    if (!checkUsageLimit()) {
      return;
    }

    incrementUsageCount();

    addMessage("user", inputMessage);

    if (uploadedFile) {
      startProcessing(inputMessage);
    } else {
      const responses = {
        ar: "مرحباً! لمساعدتك، يرجى رفع ملف فيديو أو PDF أولاً.",
        en: "Hello! To help you, please upload a video or PDF file first.",
        fr: "Bonjour! Pour vous aider, veuillez d'abord télécharger un fichier vidéo ou PDF.",
        de: "Hallo! Um Ihnen zu helfen, laden Sie bitte zuerst eine Video- oder PDF-Datei hoch.",
        es: "¡Hola! Para ayudarte, por favor suba primero un archivo de video o PDF.",
        it: "Ciao! Per aiutarti, carica prima un file video o PDF.",
        zh: "你好！为了帮助您，请先上传视频或PDF文件。",
        ko: "안녕하세요! 도움을 드리기 위해 먼저 비디오 또는 PDF 파일을 업로드해 주세요.",
        ja: "こんにちは！お手伝いするために、まずビデオまたはPDFファイルをアップロードしてください。",
      };

      addMessage("assistant", responses[selectedLanguage] || responses.en);
    }

    if (!isOwner && !isSubscribed) {
      const remaining = 5 - freeUsageCount;
      if (remaining > 0) {
        const remainingMessage = {
          ar: `متبقي لديك ${remaining} استخدامات مجانية`,
          en: `You have ${remaining} free uses remaining`,
          fr: `Il vous reste ${remaining} utilisations gratuites`,
          de: `Sie haben noch ${remaining} kostenlose Nutzungen`,
          es: `Te quedan ${remaining} usos gratuitos`,
          it: `Ti rimangono ${remaining} usi gratuiti`,
          zh: `您还有${remaining}次免费使用`,
          ko: `${remaining}번의 무료 사용이 남았습니다`,
          ja: `あと${remaining}回の無料使用が残っています`,
        };

        setTimeout(() => {
          addMessage(
            "assistant",
            remainingMessage[selectedLanguage] || remainingMessage.en
          );
        }, 1000);
      }
    }

    setInputMessage("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white shadow-sm border-b flex-shrink-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <a href="/" className="flex items-center">
                <i className="fas fa-robot text-2xl text-blue-600 mr-2"></i>
                <span className="text-xl font-bold text-gray-800">
                  Transverse
                </span>
              </a>
            </div>
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="flex items-center bg-gray-100 rounded-lg px-3 py-1">
                <span className="text-lg mr-2">
                  {languages.find((l) => l.code === selectedLanguage)?.flag}
                </span>
                <span className="text-sm font-medium text-gray-700">
                  {languages.find((l) => l.code === selectedLanguage)?.name}
                </span>
                <a href="/" className="ml-2 text-blue-600 hover:text-blue-800">
                  <i className="fas fa-edit text-xs"></i>
                </a>
              </div>

              {!userLoading && user && !isOwner && !isSubscribed && (
                <div className="flex items-center bg-blue-50 border border-blue-200 rounded-lg px-3 py-1">
                  <i className="fas fa-counter text-blue-600 mr-1"></i>
                  <span className="text-sm font-medium text-blue-700">
                    {freeUsageCount}/5{" "}
                    {selectedLanguage === "ar" ? "مستخدم" : "used"}
                  </span>
                </div>
              )}

              {!userLoading && user && isOwner ? (
                <span className="bg-gradient-to-r from-yellow-400 to-orange-600 text-white px-3 py-1 rounded-full text-xs font-bold">
                  <i className="fas fa-crown mr-1"></i>
                  Owner
                </span>
              ) : !userLoading && user && isSubscribed ? (
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                  <i className="fas fa-crown mr-1"></i>
                  Premium
                </span>
              ) : !userLoading && user ? (
                <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs">
                  Free ({5 - freeUsageCount}{" "}
                  {selectedLanguage === "ar" ? "متبقي" : "left"})
                </span>
              ) : null}

              {!userLoading && !user ? (
                <a
                  href="/account/signin?callbackUrl=/ai-processor"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {selectedLanguage === "ar" ? "تسجيل الدخول" : "Sign In"}
                </a>
              ) : !userLoading && user ? (
                <a
                  href="/account/logout"
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  {selectedLanguage === "ar" ? "تسجيل الخروج" : "Sign Out"}
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full">
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.type === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] ${
                  message.type === "user" ? "order-2" : "order-1"
                }`}
              >
                {message.type === "assistant" && (
                  <div className="flex items-center mb-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-2">
                      <i className="fas fa-robot text-white text-sm"></i>
                    </div>
                    <span className="text-sm text-gray-600">AI Assistant</span>
                  </div>
                )}

                <div
                  className={`rounded-lg p-4 ${
                    message.type === "user"
                      ? "bg-blue-600 text-white ml-auto"
                      : "bg-white border border-gray-200 text-gray-800"
                  }`}
                >
                  <div className="whitespace-pre-wrap">{message.content}</div>

                  {message.downloadLink && (
                    <div className="mt-3 pt-3 border-t border-gray-300">
                      <a
                        href={message.downloadLink}
                        download={message.fileName}
                        className="inline-flex items-center bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <i className="fas fa-download mr-2"></i>
                        Download File
                      </a>
                    </div>
                  )}
                </div>

                <div className="text-xs text-gray-500 mt-1 px-1">
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}

          {isProcessing && (
            <div className="flex justify-start">
              <div className="max-w-[80%]">
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-2">
                    <i className="fas fa-robot text-white text-sm"></i>
                  </div>
                  <span className="text-sm text-gray-600">AI Assistant</span>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center">
                    <i className="fas fa-spinner fa-spin text-blue-600 mr-2"></i>
                    <span className="text-gray-600">Processing...</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {!uploadedFile && (
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
                {selectedLanguage === "ar"
                  ? "اختر نوع المعالجة:"
                  : "Choose Processing Type:"}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-colors shadow-lg"
                >
                  <i className="fas fa-file-video text-2xl mb-2"></i>
                  <div className="font-semibold">
                    {selectedLanguage === "ar"
                      ? "تحويل فيديو إلى PDF"
                      : "Video to PDF"}
                  </div>
                  <div className="text-sm opacity-90">
                    {selectedLanguage === "ar"
                      ? "استخراج النص من الفيديو"
                      : "Extract text from video"}
                  </div>
                </button>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-lg hover:from-purple-600 hover:to-purple-700 transition-colors shadow-lg"
                >
                  <i className="fas fa-language text-2xl mb-2"></i>
                  <div className="font-semibold">
                    {selectedLanguage === "ar"
                      ? "ترجمة الفيديو"
                      : "Video Translation"}
                  </div>
                  <div className="text-sm opacity-90">
                    {selectedLanguage === "ar"
                      ? "ترجمة بين 9 لغات"
                      : "Translate between 9 languages"}
                  </div>
                </button>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-lg hover:from-green-600 hover:to-green-700 transition-colors shadow-lg"
                >
                  <i className="fas fa-volume-up text-2xl mb-2"></i>
                  <div className="font-semibold">
                    {selectedLanguage === "ar" ? "PDF إلى صوت" : "PDF to Audio"}
                  </div>
                  <div className="text-sm opacity-90">
                    {selectedLanguage === "ar"
                      ? "تحويل النص إلى صوت"
                      : "Convert text to speech"}
                  </div>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white p-4 rounded-lg hover:from-indigo-600 hover:to-indigo-700 transition-colors shadow-lg"
                >
                  <i className="fas fa-chart-line text-2xl mb-2"></i>
                  <div className="font-semibold">
                    {selectedLanguage === "ar"
                      ? "إنشاء مخططات توضيحية"
                      : "Create Charts & Diagrams"}
                  </div>
                  <div className="text-sm opacity-90">
                    {selectedLanguage === "ar"
                      ? "مخططات تدفق وخرائط ذهنية"
                      : "Flowcharts & mind maps"}
                  </div>
                </button>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 rounded-lg hover:from-orange-600 hover:to-orange-700 transition-colors shadow-lg"
                >
                  <i className="fas fa-brain text-2xl mb-2"></i>
                  <div className="font-semibold">
                    {selectedLanguage === "ar"
                      ? "تحليل ذكي وتلخيص"
                      : "AI Analysis & Summary"}
                  </div>
                  <div className="text-sm opacity-90">
                    {selectedLanguage === "ar"
                      ? "تحليل شامل للمحتوى"
                      : "Comprehensive content analysis"}
                  </div>
                </button>
              </div>
            </div>

            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <i className="fas fa-cloud-upload-alt text-4xl text-gray-400 mb-4"></i>
              <p className="text-gray-600 mb-4">
                {selectedLanguage === "ar"
                  ? "اسحب وأفلت ملفك هنا، أو اضغط لاختيار الملف"
                  : "Drag and drop your file here, or click to select"}
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*,application/pdf,audio/*"
                onChange={(e) =>
                  e.target.files[0] && handleFileUpload(e.target.files[0])
                }
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                {selectedLanguage === "ar" ? "اختر ملف" : "Select File"}
              </button>
              <p className="text-xs text-gray-500 mt-2">
                {selectedLanguage === "ar" ? "الحد الأقصى:" : "Max size:"}{" "}
                {isOwner
                  ? selectedLanguage === "ar"
                    ? "لامحدود"
                    : "Unlimited"
                  : isSubscribed
                  ? "500MB"
                  : "50MB"}
              </p>
            </div>
          </div>
        )}

        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="flex space-x-4 space-x-reverse">
            <div className="flex-1">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={
                  uploadedFile
                    ? "Type what you want to do with your file..."
                    : "Upload a file first to get started..."
                }
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                rows="2"
                disabled={isProcessing}
              />
            </div>
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isProcessing}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      </div>

      {showUpgradeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="text-center">
              <i className="fas fa-crown text-4xl text-yellow-500 mb-4"></i>
              <h3 className="text-xl font-bold text-gray-800 mb-4">
                {selectedLanguage === "ar"
                  ? "اشترك للمتابعة"
                  : "Upgrade to Continue"}
              </h3>
              <p className="text-gray-600 mb-6">
                {selectedLanguage === "ar"
                  ? "لقد استنفدت استخداماتك المجانية (5 مرات). اشترك الآن للحصول على وصول لامحدود."
                  : "You've used all your free attempts (5 times). Subscribe now for unlimited access."}
              </p>

              <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg p-6 mb-6">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">$10</div>
                  <div className="text-lg mb-4">
                    {selectedLanguage === "ar" ? "شهرياً" : "per month"}
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-center">
                      <i className="fas fa-check mr-2"></i>
                      {selectedLanguage === "ar"
                        ? "استخدام لامحدود"
                        : "Unlimited usage"}
                    </div>
                    <div className="flex items-center justify-center">
                      <i className="fas fa-check mr-2"></i>
                      {selectedLanguage === "ar"
                        ? "معالجة ملفات كبيرة (500MB)"
                        : "Large files (500MB)"}
                    </div>
                    <div className="flex items-center justify-center">
                      <i className="fas fa-check mr-2"></i>
                      {selectedLanguage === "ar"
                        ? "دعم أولوية"
                        : "Priority support"}
                    </div>
                    <div className="flex items-center justify-center">
                      <i className="fas fa-check mr-2"></i>
                      {selectedLanguage === "ar"
                        ? "ميزات جديدة أولاً"
                        : "Early access to new features"}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 space-x-reverse">
                <button
                  onClick={() => setShowUpgradeModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  {selectedLanguage === "ar" ? "إلغاء" : "Cancel"}
                </button>
                <a
                  href="/payment"
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-colors text-center"
                >
                  {selectedLanguage === "ar" ? "اشترك الآن" : "Subscribe Now"}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MainComponent;