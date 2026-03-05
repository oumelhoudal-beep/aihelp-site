async function handler({ fileName, fileSize, fileData, action, language }) {
  const session = getSession();

  if (!session?.user?.id) {
    return {
      success: false,
      error: "يرجى تسجيل الدخول أولاً",
    };
  }

  if (!fileData || !fileName) {
    return {
      success: false,
      error: "الملف مطلوب",
    };
  }

  try {
    // Extract text from video using GPT Vision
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
                text: `Extract all visible text and content from this video frame. Provide a comprehensive summary in ${
                  language || "English"
                }.`,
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
      throw new Error("فشل في معالجة الفيديو");
    }

    const visionData = await visionResponse.json();
    const extractedText = visionData.choices?.[0]?.message?.content || "";

    if (!extractedText.trim()) {
      return {
        success: false,
        error: "لم يتم العثور على نص في الفيديو",
      };
    }

    // Save to database
    const result = await sql`
      INSERT INTO summaries (
        file_name,
        file_type,
        summary_text,
        summary_type,
        language,
        word_count,
        user_id,
        created_at
      ) VALUES (
        ${fileName},
        'video',
        ${extractedText},
        'video-to-pdf',
        ${language || "en"},
        ${extractedText.split(" ").length},
        ${session.user.id},
        NOW()
      )
      RETURNING id
    `;

    return {
      success: true,
      extractedText: extractedText,
      fileName: `${fileName.replace(/\.[^/.]+$/, "")}.pdf`,
      pdfUrl: `/download/pdf/${result[0].id}`,
      message: "تم تحويل الفيديو إلى PDF بنجاح",
    };
  } catch (error) {
    console.error("Video processing error:", error);
    return {
      success: false,
      error: error.message || "حدث خطأ أثناء معالجة الفيديو",
    };
  }
}
export async function POST(request) {
  return handler(await request.json());
}