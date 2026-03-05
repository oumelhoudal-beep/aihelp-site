async function handler({ fileName, fileData, sourceLanguage, targetLanguage }) {
  const session = getSession();

  if (!session?.user?.id) {
    return {
      success: false,
      error: "يرجى تسجيل الدخول أولاً",
    };
  }

  if (!fileData || !fileName || !targetLanguage) {
    return {
      success: false,
      error: "الملف واللغة المستهدفة مطلوبان",
    };
  }

  try {
    // First, extract text from video using GPT Vision
    const visionResponse = await fetch("/integrations/gpt-vision/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "Extract all visible text and spoken content from this video frame. Provide the complete transcript.",
              },
              {
                type: "image_url",
                image_url: {
                  url: fileData,
                },
              },
            ],
          },
        ],
      }),
    });

    if (!visionResponse.ok) {
      throw new Error("فشل في استخراج النص من الفيديو");
    }

    const visionData = await visionResponse.json();
    const extractedText = visionData.choices?.[0]?.message?.content || "";

    if (!extractedText.trim()) {
      return {
        success: false,
        error: "لم يتم العثور على نص في الفيديو",
      };
    }

    // Translate the extracted text
    const translateResponse = await fetch(
      "/integrations/google-translate/language/translate/v2",
      {
        method: "POST",
        body: new URLSearchParams({
          q: extractedText,
          target: targetLanguage,
          source: sourceLanguage || "auto",
        }),
      }
    );

    if (!translateResponse.ok) {
      throw new Error("فشل في ترجمة النص");
    }

    const translateData = await translateResponse.json();
    const translatedText =
      translateData.data?.translations?.[0]?.translatedText || extractedText;

    // Save to database
    const translationId = `VT-${Date.now()}-${Math.random()
      .toString(36)
      .substr(2, 9)}`;

    const result = await sql`
      INSERT INTO video_translations (
        translation_id,
        source_file,
        source_language,
        target_language,
        translation_data,
        status,
        user_id,
        created_at,
        completed_at
      ) VALUES (
        ${translationId},
        ${fileName},
        ${sourceLanguage || "auto"},
        ${targetLanguage},
        ${JSON.stringify({
          originalText: extractedText,
          translatedText: translatedText,
        })},
        'completed',
        ${session.user.id},
        NOW(),
        NOW()
      )
      RETURNING id
    `;

    return {
      success: true,
      translationId: translationId,
      originalText: extractedText,
      translatedText: translatedText,
      fileName: `${fileName.replace(/\.[^/.]+$/, "")}_${targetLanguage}.txt`,
      translatedVideoUrl: `/download/translation/${result[0].id}`,
      message: "تم ترجمة الفيديو بنجاح",
    };
  } catch (error) {
    console.error("Translation error:", error);
    return {
      success: false,
      error: error.message || "حدث خطأ أثناء ترجمة الفيديو",
    };
  }
}
export async function POST(request) {
  return handler(await request.json());
}