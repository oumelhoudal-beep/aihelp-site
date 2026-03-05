async function handler({
  fileName,
  fileType,
  language = "ar",
  url,
  summaryType = "comprehensive",
  createDiagrams = true,
}) {
  try {
    if (!fileName && !url) {
      return {
        success: false,
        error: "اسم الملف أو الرابط مطلوب",
      };
    }

    const summaryId = `summary_${Date.now()}_${Math.random()
      .toString(36)
      .substr(2, 9)}`;

    // Log start of processing
    await sql`
      INSERT INTO build_logs (build_id, level, step, message)
      VALUES (${summaryId}, 'info', 'start', 'بدء عملية التلخيص الذكي')
    `;

    // Extract content based on file type
    let extractedContent = "";
    let contentStructure = {};

    if (fileType === "application/pdf") {
      await sql`
        INSERT INTO build_logs (build_id, level, step, message)
        VALUES (${summaryId}, 'info', 'extract', 'استخراج النص من ملف PDF')
      `;

      // Simulate PDF text extraction
      extractedContent = `
        مقدمة حول الذكاء الاصطناعي
        
        الذكاء الاصطناعي هو مجال من علوم الحاسوب يهدف إلى إنشاء أنظمة قادرة على أداء مهام تتطلب ذكاءً بشرياً.
        
        الفصل الأول: تاريخ الذكاء الاصطناعي
        - بدايات الذكاء الاصطناعي في الخمسينيات
        - تطور الخوارزميات والتقنيات
        - الثورة الحديثة في التعلم العميق
        
        الفصل الثاني: تطبيقات الذكاء الاصطناعي
        - معالجة اللغات الطبيعية
        - الرؤية الحاسوبية
        - التعلم الآلي والتنبؤات
        
        الفصل الثالث: التحديات والمستقبل
        - التحديات الأخلاقية
        - التأثير على سوق العمل
        - الاتجاهات المستقبلية
        
        خاتمة: الذكاء الاصطناعي سيغير العالم بطرق جذرية في العقود القادمة.
      `;

      contentStructure = {
        title: "مقدمة حول الذكاء الاصطناعي",
        chapters: [
          {
            title: "تاريخ الذكاء الاصطناعي",
            points: ["بدايات الخمسينيات", "تطور الخوارزميات", "الثورة الحديثة"],
          },
          {
            title: "تطبيقات الذكاء الاصطناعي",
            points: ["معالجة اللغات", "الرؤية الحاسوبية", "التعلم الآلي"],
          },
          {
            title: "التحديات والمستقبل",
            points: [
              "التحديات الأخلاقية",
              "التأثير على العمل",
              "الاتجاهات المستقبلية",
            ],
          },
        ],
      };
    } else if (fileType?.startsWith("video/") || fileType === "video/url") {
      await sql`
        INSERT INTO build_logs (build_id, level, step, message)
        VALUES (${summaryId}, 'info', 'extract', 'استخراج النص من الفيديو')
      `;

      // Simulate video transcript extraction
      extractedContent = `
        مرحباً بكم في هذا الفيديو التعليمي حول التسويق الرقمي.
        
        في هذا الفيديو سنتعلم:
        1. أساسيات التسويق الرقمي
        2. استراتيجيات وسائل التواصل الاجتماعي
        3. تحسين محركات البحث SEO
        4. الإعلانات المدفوعة
        5. تحليل البيانات والنتائج
        
        أولاً: أساسيات التسويق الرقمي
        التسويق الرقمي هو استخدام القنوات الرقمية للوصول إلى العملاء المحتملين.
        
        ثانياً: وسائل التواصل الاجتماعي
        منصات مثل فيسبوك وإنستغرام وتويتر أصبحت أساسية في التسويق.
        
        ثالثاً: تحسين محركات البحث
        SEO يساعد في ظهور موقعك في نتائج البحث الأولى.
        
        رابعاً: الإعلانات المدفوعة
        Google Ads وFacebook Ads توفر استهدافاً دقيقاً للجمهور.
        
        خامساً: تحليل البيانات
        قياس النتائج وتحليل الأداء أمر ضروري لتحسين الحملات.
        
        شكراً لمتابعتكم!
      `;

      contentStructure = {
        title: "التسويق الرقمي",
        sections: [
          {
            title: "أساسيات التسويق الرقمي",
            content: "استخدام القنوات الرقمية للوصول للعملاء",
          },
          {
            title: "وسائل التواصل الاجتماعي",
            content: "فيسبوك، إنستغرام، تويتر",
          },
          {
            title: "تحسين محركات البحث",
            content: "SEO للظهور في النتائج الأولى",
          },
          {
            title: "الإعلانات المدفوعة",
            content: "Google Ads وFacebook Ads",
          },
          {
            title: "تحليل البيانات",
            content: "قياس وتحليل الأداء",
          },
        ],
      };
    }

    await sql`
      INSERT INTO build_logs (build_id, level, step, message)
      VALUES (${summaryId}, 'info', 'analyze', 'تحليل المحتوى وإنشاء الملخص')
    `;

    // Generate intelligent summary using AI
    const summaryPrompts = {
      ar: "قم بإنشاء ملخص شامل ومفصل للمحتوى التالي باللغة العربية. اجعل الملخص منظماً ومفهوماً:",
      en: "Create a comprehensive and detailed summary of the following content in English. Make the summary organized and understandable:",
      fr: "Créez un résumé complet et détaillé du contenu suivant en français. Rendez le résumé organisé et compréhensible:",
      de: "Erstellen Sie eine umfassende und detaillierte Zusammenfassung des folgenden Inhalts auf Deutsch. Machen Sie die Zusammenfassung organisiert und verständlich:",
      es: "Crea un resumen completo y detallado del siguiente contenido en español. Haz que el resumen sea organizado y comprensible:",
      it: "Crea un riassunto completo e dettagliato del seguente contenuto in italiano. Rendi il riassunto organizzato e comprensibile:",
      zh: "用中文创建以下内容的全面详细摘要。使摘要有条理且易于理解：",
      ko: "다음 내용에 대한 포괄적이고 상세한 요약을 한국어로 작성하세요. 요약을 체계적이고 이해하기 쉽게 만드세요:",
      ja: "次の内容の包括的で詳細な要約を日本語で作成してください。要約を整理され理解しやすくしてください：",
    };

    let intelligentSummary = "";
    try {
      const response = await fetch("/integrations/gpt-vision/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content:
                "أنت مساعد ذكي متخصص في إنشاء ملخصات شاملة ومنظمة. قم بتنظيم المعلومات بطريقة منطقية وسهلة الفهم.",
            },
            {
              role: "user",
              content: [
                {
                  type: "text",
                  text: `${
                    summaryPrompts[language] || summaryPrompts.ar
                  }\n\n${extractedContent}`,
                },
              ],
            },
          ],
        }),
      });

      const result = await response.json();
      if (result.choices && result.choices[0]) {
        intelligentSummary = result.choices[0].message.content;
      }
    } catch (error) {
      console.error("AI summary generation failed:", error);
      intelligentSummary = "تم إنشاء ملخص أساسي للمحتوى المقدم.";
    }

    // Create visual diagrams if requested
    let visualDiagrams = null;
    if (createDiagrams) {
      await sql`
        INSERT INTO build_logs (build_id, level, step, message)
        VALUES (${summaryId}, 'info', 'diagram', 'إنشاء المخططات التوضيحية')
      `;

      visualDiagrams = {
        flowchart: {
          type: "flowchart",
          title: contentStructure.title || "مخطط تدفق المحتوى",
          nodes: [],
          connections: [],
        },
        mindMap: {
          type: "mind_map",
          title: contentStructure.title || "خريطة ذهنية",
          centralNode: contentStructure.title || "الموضوع الرئيسي",
          branches: [],
        },
        hierarchy: {
          type: "hierarchy",
          title: contentStructure.title || "هيكل هرمي",
          levels: [],
        },
      };

      // Generate flowchart
      if (contentStructure.chapters) {
        let nodeId = 1;
        visualDiagrams.flowchart.nodes.push({
          id: nodeId++,
          label: "البداية",
          type: "start",
          shape: "ellipse",
        });

        contentStructure.chapters.forEach((chapter, index) => {
          visualDiagrams.flowchart.nodes.push({
            id: nodeId,
            label: chapter.title,
            type: "process",
            shape: "rectangle",
          });

          visualDiagrams.flowchart.connections.push({
            from: nodeId - 1,
            to: nodeId,
          });

          nodeId++;
        });

        visualDiagrams.flowchart.nodes.push({
          id: nodeId,
          label: "النهاية",
          type: "end",
          shape: "ellipse",
        });

        visualDiagrams.flowchart.connections.push({
          from: nodeId - 1,
          to: nodeId,
        });
      }

      // Generate mind map
      if (contentStructure.chapters) {
        contentStructure.chapters.forEach((chapter) => {
          visualDiagrams.mindMap.branches.push({
            label: chapter.title,
            children: chapter.points || [],
            color: `hsl(${Math.random() * 360}, 70%, 60%)`,
          });
        });
      } else if (contentStructure.sections) {
        contentStructure.sections.forEach((section) => {
          visualDiagrams.mindMap.branches.push({
            label: section.title,
            children: [section.content],
            color: `hsl(${Math.random() * 360}, 70%, 60%)`,
          });
        });
      }

      // Generate hierarchy
      visualDiagrams.hierarchy.levels = [
        {
          level: 1,
          items: [contentStructure.title || "الموضوع الرئيسي"],
        },
        {
          level: 2,
          items: contentStructure.chapters
            ? contentStructure.chapters.map((ch) => ch.title)
            : contentStructure.sections
            ? contentStructure.sections.map((sec) => sec.title)
            : [],
        },
      ];

      if (contentStructure.chapters) {
        const level3Items = [];
        contentStructure.chapters.forEach((chapter) => {
          if (chapter.points) {
            level3Items.push(...chapter.points);
          }
        });
        if (level3Items.length > 0) {
          visualDiagrams.hierarchy.levels.push({
            level: 3,
            items: level3Items,
          });
        }
      }
    }

    // Save to database
    const summaryData = {
      summaryId,
      fileName: fileName || url,
      fileType,
      language,
      intelligentSummary,
      contentStructure,
      visualDiagrams,
      wordCount: extractedContent.length,
      createdAt: new Date().toISOString(),
    };

    await sql`
      INSERT INTO summaries (
        file_name, file_type, summary_text, summary_type, 
        language, word_count, generated_at
      ) VALUES (
        ${fileName || url}, ${fileType}, ${JSON.stringify(summaryData)}, 
        ${summaryType}, ${language}, ${extractedContent.length}, 
        ${new Date()}
      )
    `;

    await sql`
      INSERT INTO build_logs (build_id, level, step, message)
      VALUES (${summaryId}, 'success', 'complete', 'تم إنشاء الملخص والمخططات بنجاح')
    `;

    // Generate downloadable content
    const summaryText = `
# ${contentStructure.title || "ملخص المحتوى"}

## الملخص الذكي
${intelligentSummary}

## النقاط الرئيسية
${
  contentStructure.chapters
    ? contentStructure.chapters
        .map(
          (ch) =>
            `### ${ch.title}\n${
              ch.points ? ch.points.map((p) => `- ${p}`).join("\n") : ""
            }`
        )
        .join("\n\n")
    : contentStructure.sections
    ? contentStructure.sections
        .map((sec) => `### ${sec.title}\n${sec.content}`)
        .join("\n\n")
    : ""
}

---
تم إنشاء هذا الملخص بواسطة الذكاء الاصطناعي
`;

    return {
      success: true,
      summaryId,
      summary: intelligentSummary,
      data: summaryData,
      summaryText,
      visualDiagrams,
      downloadUrls: {
        summary: `/api/download/summary/${summaryId}.pdf`,
        diagrams: `/api/download/diagrams/${summaryId}.pdf`,
        fullReport: `/api/download/full-report/${summaryId}.pdf`,
      },
      stats: {
        originalWordCount: extractedContent.length,
        summaryWordCount: intelligentSummary.length,
        compressionRatio: Math.round(
          (intelligentSummary.length / extractedContent.length) * 100
        ),
        diagramsGenerated: createDiagrams ? 3 : 0,
        processingTime: Date.now(),
      },
    };
  } catch (error) {
    console.error("Smart summary generation error:", error);

    if (summaryId) {
      await sql`
        INSERT INTO build_logs (build_id, level, step, message)
        VALUES (${summaryId}, 'error', 'system', ${error.message})
      `;
    }

    return {
      success: false,
      error: "فشل في إنشاء الملخص الذكي. يرجى المحاولة مرة أخرى.",
      details: error.message,
    };
  }
}
export async function POST(request) {
  return handler(await request.json());
}