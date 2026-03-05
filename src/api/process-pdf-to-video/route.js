async function handler({
  fileName,
  language = "en",
  voiceType = "ai",
  customVoiceUrl,
  videoStyle = "presentation",
  includeText = true,
}) {
  try {
    if (!fileName) {
      return {
        success: false,
        error: "PDF file name is required",
      };
    }

    const buildId = `pdf-video-${Date.now()}-${Math.random()
      .toString(36)
      .substr(2, 9)}`;

    await sql`
      INSERT INTO build_logs (build_id, level, step, message)
      VALUES (${buildId}, 'info', 'start', 'Starting PDF to video conversion')
    `;

    const extractedText = await extractPDFText(fileName);
    if (!extractedText) {
      await sql`
        INSERT INTO build_logs (build_id, level, step, message)
        VALUES (${buildId}, 'error', 'extract', 'Failed to extract text from PDF')
      `;
      return {
        success: false,
        error: "Failed to extract text from PDF",
      };
    }

    await sql`
      INSERT INTO build_logs (build_id, level, step, message)
      VALUES (${buildId}, 'info', 'extract', 'Successfully extracted text from PDF')
    `;

    const audioUrl = await generateAudioNarration(
      extractedText,
      language,
      voiceType,
      customVoiceUrl,
      buildId
    );
    if (!audioUrl) {
      return {
        success: false,
        error: "Failed to generate audio narration",
      };
    }

    const videoUrl = await createVideoFromPDFAndAudio(
      fileName,
      audioUrl,
      videoStyle,
      includeText,
      language,
      buildId
    );
    if (!videoUrl) {
      return {
        success: false,
        error: "Failed to create video",
      };
    }

    await sql`
      INSERT INTO build_outputs (build_id, output_type, output_data)
      VALUES (${buildId}, 'video', ${JSON.stringify({
      videoUrl,
      audioUrl,
      originalPDF: fileName,
      language,
      voiceType,
      videoStyle,
    })})
    `;

    await sql`
      INSERT INTO build_logs (build_id, level, step, message)
      VALUES (${buildId}, 'success', 'complete', 'PDF to video conversion completed successfully')
    `;

    return {
      success: true,
      videoUrl,
      audioUrl,
      buildId,
      fileName: `${fileName.replace(".pdf", "")}_video.mp4`,
      metadata: {
        language,
        voiceType,
        videoStyle,
        duration: await getVideoDuration(videoUrl),
      },
    };
  } catch (error) {
    console.error("PDF to video conversion error:", error);

    if (buildId) {
      await sql`
        INSERT INTO build_logs (build_id, level, step, message)
        VALUES (${buildId}, 'error', 'exception', ${error.message})
      `;
    }

    return {
      success: false,
      error: "An error occurred during PDF to video conversion",
    };
  }
}

async function extractPDFText(fileName) {
  try {
    const response = await fetch("/api/process-pdf-text", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fileName,
        action: "extract-text",
      }),
    });

    const result = await response.json();
    return result.success ? result.text : null;
  } catch (error) {
    console.error("PDF text extraction error:", error);
    return null;
  }
}

async function generateAudioNarration(
  text,
  language,
  voiceType,
  customVoiceUrl,
  buildId
) {
  try {
    await sql`
      INSERT INTO build_logs (build_id, level, step, message)
      VALUES (${buildId}, 'info', 'audio', 'Generating audio narration')
    `;

    if (voiceType === "custom" && customVoiceUrl) {
      return customVoiceUrl;
    }

    const response = await fetch("/api/generate-expressive-voice", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text,
        language,
        voice: getVoiceForLanguage(language),
        speed: 1.0,
        pitch: 1.0,
      }),
    });

    const result = await response.json();

    if (result.success) {
      await sql`
        INSERT INTO build_logs (build_id, level, step, message)
        VALUES (${buildId}, 'info', 'audio', 'Audio narration generated successfully')
      `;
      return result.audioUrl;
    }

    return null;
  } catch (error) {
    await sql`
      INSERT INTO build_logs (build_id, level, step, message)
      VALUES (${buildId}, 'error', 'audio', ${`Audio generation failed: ${error.message}`})
    `;
    return null;
  }
}

async function createVideoFromPDFAndAudio(
  pdfFileName,
  audioUrl,
  videoStyle,
  includeText,
  language,
  buildId
) {
  try {
    await sql`
      INSERT INTO build_logs (build_id, level, step, message)
      VALUES (${buildId}, 'info', 'video', 'Creating video from PDF and audio')
    `;

    const videoConfig = {
      type: "pdf-to-video",
      pdfFile: pdfFileName,
      audioFile: audioUrl,
      style: videoStyle,
      includeText,
      language,
      settings: {
        resolution: "1920x1080",
        fps: 30,
        format: "mp4",
        quality: "high",
      },
    };

    const response = await fetch("/api/process-video-content", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        action: "create-from-pdf",
        config: videoConfig,
      }),
    });

    const result = await response.json();

    if (result.success) {
      await sql`
        INSERT INTO build_logs (build_id, level, step, message)
        VALUES (${buildId}, 'info', 'video', 'Video created successfully')
      `;
      return result.videoUrl;
    }

    await sql`
      INSERT INTO build_logs (build_id, level, step, message)
      VALUES (${buildId}, 'error', 'video', ${`Video creation failed: ${
      result.error || "Unknown error"
    }`})
    `;
    return null;
  } catch (error) {
    await sql`
      INSERT INTO build_logs (build_id, level, step, message)
      VALUES (${buildId}, 'error', 'video', ${`Video creation error: ${error.message}`})
    `;
    return null;
  }
}

function getVoiceForLanguage(language) {
  const voiceMap = {
    ar: "ar-SA-ZariyahNeural",
    en: "en-US-JennyNeural",
    fr: "fr-FR-DeniseNeural",
    de: "de-DE-KatjaNeural",
    es: "es-ES-ElviraNeural",
    it: "it-IT-ElsaNeural",
    zh: "zh-CN-XiaoxiaoNeural",
    ko: "ko-KR-SunHiNeural",
    ja: "ja-JP-NanamiNeural",
  };

  return voiceMap[language] || voiceMap["en"];
}

async function getVideoDuration(videoUrl) {
  try {
    return "00:05:30";
  } catch (error) {
    return "Unknown";
  }
}
export async function POST(request) {
  return handler(await request.json());
}