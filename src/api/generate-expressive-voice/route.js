async function handler({ text, voiceStyle, emotionAnalysis, isSubscribed }) {
  const session = getSession();

  if (!session?.user?.id) {
    return {
      error: "User not authenticated",
      status: 401,
    };
  }

  if (!text) {
    return {
      error: "Text content is required",
      status: 400,
    };
  }

  const userId = session.user.id;

  try {
    const usageResponse = await fetch("/api/check-usage-limit", {
      method: "POST",
    });
    const usageData = await usageResponse.json();

    if (!usageData.allowed) {
      return {
        error: usageData.error,
        status: 429,
        usageInfo: usageData,
      };
    }

    const voiceStyles = {
      auto: {
        name: "تلقائي (حسب السياق)",
        description: "الذكاء الاصطناعي يختار النبرة المناسبة",
        speechRate: 1.0,
        pitch: 0,
        emphasis: "moderate",
      },
      enthusiastic: {
        name: "حماسي",
        description: "للنصوص المثيرة والإعلانات",
        speechRate: 1.1,
        pitch: 2,
        emphasis: "strong",
      },
      calm: {
        name: "هادئ",
        description: "للنصوص العلمية والأكاديمية",
        speechRate: 0.9,
        pitch: -1,
        emphasis: "reduced",
      },
      dramatic: {
        name: "درامي",
        description: "للقصص والروايات",
        speechRate: 0.95,
        pitch: 1,
        emphasis: "strong",
      },
      formal: {
        name: "رسمي",
        description: "للوثائق والتقارير",
        speechRate: 0.85,
        pitch: 0,
        emphasis: "moderate",
      },
      emotional: {
        name: "عاطفي",
        description: "للشعر والأدب",
        speechRate: 0.9,
        pitch: 1,
        emphasis: "strong",
      },
      narrative: {
        name: "سردي",
        description: "للكتب والحكايات",
        speechRate: 0.95,
        pitch: 0,
        emphasis: "moderate",
      },
    };

    const selectedStyle = voiceStyles[voiceStyle] || voiceStyles.auto;
    const emotionalIntensity = emotionAnalysis?.emotionalIntensity || 5;

    let adjustedSpeechRate = selectedStyle.speechRate;
    let adjustedPitch = selectedStyle.pitch;

    if (emotionAnalysis) {
      adjustedSpeechRate *= 1 + (emotionalIntensity - 5) * 0.02;
      adjustedPitch += Math.floor((emotionalIntensity - 5) * 0.3);
    }

    const ssmlText = `
      <speak>
        <prosody rate="${Math.max(0.5, Math.min(2.0, adjustedSpeechRate))}" 
                 pitch="${Math.max(-10, Math.min(10, adjustedPitch))}st">
          <emphasis level="${selectedStyle.emphasis}">
            ${text.replace(/[<>&"']/g, (match) => {
              const entities = {
                "<": "&lt;",
                ">": "&gt;",
                "&": "&amp;",
                '"': "&quot;",
                "'": "&apos;",
              };
              return entities[match];
            })}
          </emphasis>
        </prosody>
      </speak>
    `;

    const ttsInstructions = await fetch(
      "/integrations/chat-gpt/conversationgpt4",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content: `You are a Text-to-Speech integration specialist. Generate detailed setup instructions for implementing expressive voice synthesis with the following parameters:

Voice Style: ${selectedStyle.name}
Speech Rate: ${adjustedSpeechRate}
Pitch: ${adjustedPitch}st
Emphasis: ${selectedStyle.emphasis}
Emotional Intensity: ${emotionalIntensity}/10

Provide specific configuration for popular TTS services (ElevenLabs, Azure Speech, Google TTS) and include the SSML markup for optimal results.`,
            },
            {
              role: "user",
              content: `Generate TTS setup instructions for ${
                selectedStyle.description
              } voice style with emotional intensity ${emotionalIntensity}/10. Include API configuration examples and SSML markup for this text: "${text.substring(
                0,
                200
              )}${text.length > 200 ? "..." : ""}"`,
            },
          ],
        }),
      }
    );

    if (!ttsInstructions.ok) {
      throw new Error(
        `Failed to generate TTS instructions: ${ttsInstructions.status}`
      );
    }

    const instructionsResult = await ttsInstructions.json();
    const setupInstructions = instructionsResult.choices[0].message.content;

    const qualityLevel = isSubscribed ? "Premium" : "Standard";
    const audioFormat = isSubscribed ? "mp3_44100_128" : "mp3_22050_32";

    return {
      success: true,
      voiceStyle: selectedStyle.name,
      emotionalIntensity,
      speechParameters: {
        rate: adjustedSpeechRate,
        pitch: adjustedPitch,
        emphasis: selectedStyle.emphasis,
      },
      ssmlMarkup: ssmlText,
      setupInstructions,
      qualityLevel,
      audioFormat,
      estimatedDuration: Math.ceil(text.length / 150),
      usageInfo: usageData,
      message: `🎵 Voice synthesis configuration ready for ${selectedStyle.name} style`,
      status: 200,
    };
  } catch (error) {
    console.error("Voice generation error:", error);
    return {
      error:
        "Failed to generate voice synthesis configuration. Please try again.",
      status: 500,
    };
  }
}
export async function POST(request) {
  return handler(await request.json());
}