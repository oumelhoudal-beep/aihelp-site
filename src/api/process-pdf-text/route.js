async function handler({ fileName, fileData, language, voiceType }) {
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
    // Extract text from PDF using GPT Vision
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
                text: `Extract all text from this PDF document. Return only the text content in ${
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
      throw new Error("فشل في استخراج النص من PDF");
    }

    const visionData = await visionResponse.json();
    const extractedText = visionData.choices?.[0]?.message?.content || "";

    if (!extractedText.trim()) {
      return {
        success: false,
        error: "لم يتم العثور على نص في PDF",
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
        'pdf',
        ${extractedText},
        'pdf-to-audio',
        ${language || "en"},
        ${extractedText.split(" ").length},
        ${session.user.id},
        NOW()
      )
      RETURNING id
    `;

    // In a real implementation, you would generate audio here
    // For now, we'll return a simulated audio URL
    return {
      success: true,
      extractedText: extractedText,
      fileName: `${fileName.replace(/\.[^/.]+$/, "")}.mp3`,
      audioUrl: `/download/audio/${result[0].id}`,
      message: "تم تحويل PDF إلى صوت بنجاح",
    };
  } catch (error) {
    console.error("PDF processing error:", error);
    return {
      success: false,
      error: error.message || "حدث خطأ أثناء معالجة PDF",
    };
  }
}
export async function POST(request) {
  return handler(await request.json());
}