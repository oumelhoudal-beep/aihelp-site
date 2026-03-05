async function handler({
  fileName,
  fileType,
  language = "ar",
  url,
  diagramType = "flowchart",
}) {
  try {
    if (!fileName && !url) {
      return {
        success: false,
        error: "اسم الملف أو الرابط مطلوب لإنشاء المخططات التوضيحية",
      };
    }

    const chartId = `chart_${Date.now()}_${Math.random()
      .toString(36)
      .substr(2, 9)}`;

    // Log start of processing
    await sql`
      INSERT INTO build_logs (build_id, level, step, message)
      VALUES (${chartId}, 'info', 'start', 'بدء إنشاء المخططات التوضيحية')
    `;

    // Extract content for diagram creation
    let extractedContent = "";
    let contentStructure = {};

    if (fileType === "application/pdf") {
      await sql`
        INSERT INTO build_logs (build_id, level, step, message)
        VALUES (${chartId}, 'info', 'extract', 'تحليل محتوى PDF لإنشاء المخططات')
      `;

      // Simulate PDF content analysis for diagrams
      extractedContent = `
        دليل إدارة المشاريع
        
        مراحل إدارة المشروع:
        1. التخطيط والتحضير
        2. التنفيذ والمتابعة  
        3. المراقبة والتحكم
        4. الإنجاز والتسليم
        
        عناصر التخطيط:
        - تحديد الأهداف
        - تخصيص الموارد
        - وضع الجدول الزمني
        - تحديد المخاطر
        
        فريق العمل:
        - مدير المشروع
        - المطورون
        - المصممون
        - فريق الجودة
        - العملاء
      `;

      contentStructure = {
        title: "دليل إدارة المشاريع",
        mainProcess: [
          "التخطيط والتحضير",
          "التنفيذ والمتابعة",
          "المراقبة والتحكم",
          "الإنجاز والتسليم",
        ],
        planningElements: [
          "تحديد الأهداف",
          "تخصيص الموارد",
          "وضع الجدول الزمني",
          "تحديد المخاطر",
        ],
        team: [
          "مدير المشروع",
          "المطورون",
          "المصممون",
          "فريق الجودة",
          "العملاء",
        ],
      };
    } else if (fileType?.startsWith("video/") || fileType === "video/url") {
      await sql`
        INSERT INTO build_logs (build_id, level, step, message)
        VALUES (${chartId}, 'info', 'extract', 'تحليل محتوى الفيديو لإنشاء المخططات')
      `;

      // Simulate video content analysis for diagrams
      extractedContent = `
        شرح عملية التصنيع
        
        خطوات الإنتاج:
        1. استلام المواد الخام
        2. الفحص والجودة
        3. التصنيع والتجميع
        4. الاختبار النهائي
        5. التعبئة والتغليف
        6. الشحن والتوزيع
        
        أقسام المصنع:
        - قسم المواد الخام
        - خط الإنتاج الأول
        - خط الإنتاج الثاني
        - قسم الجودة
        - المخازن
        - قسم الشحن
        
        نظام الجودة:
        - فحص المواد الواردة
        - مراقبة الإنتاج
        - اختبار المنتج النهائي
        - شهادات الجودة
      `;

      contentStructure = {
        title: "عملية التصنيع",
        productionSteps: [
          "استلام المواد الخام",
          "الفحص والجودة",
          "التصنيع والتجميع",
          "الاختبار النهائي",
          "التعبئة والتغليف",
          "الشحن والتوزيع",
        ],
        departments: [
          "قسم المواد الخام",
          "خط الإنتاج الأول",
          "خط الإنتاج الثاني",
          "قسم الجودة",
          "المخازن",
          "قسم الشحن",
        ],
        qualitySystem: [
          "فحص المواد الواردة",
          "مراقبة الإنتاج",
          "اختبار المنتج النهائي",
          "شهادات الجودة",
        ],
      };
    }

    await sql`
      INSERT INTO build_logs (build_id, level, step, message)
      VALUES (${chartId}, 'info', 'analyze', 'تحليل المحتوى وإنشاء المخططات التوضيحية')
    `;

    // Create different types of explanatory diagrams
    const diagrams = {};

    // 1. Flowchart - مخطط تدفق العمليات
    diagrams.flowchart = {
      type: "flowchart",
      title: `مخطط تدفق: ${contentStructure.title}`,
      description: "يوضح تسلسل العمليات والخطوات",
      nodes: [],
      connections: [],
      style: {
        nodeColor: "#3B82F6",
        connectionColor: "#6B7280",
        backgroundColor: "#F8FAFC",
      },
    };

    // Create flowchart nodes
    if (contentStructure.mainProcess) {
      // Add start node
      diagrams.flowchart.nodes.push({
        id: "start",
        label: "البداية",
        type: "start",
        shape: "ellipse",
        position: { x: 200, y: 50 },
      });

      // Add process nodes
      contentStructure.mainProcess.forEach((step, index) => {
        const nodeId = `step_${index}`;
        diagrams.flowchart.nodes.push({
          id: nodeId,
          label: step,
          type: "process",
          shape: "rectangle",
          position: { x: 200, y: 150 + index * 100 },
        });

        // Connect to previous node
        const prevId = index === 0 ? "start" : `step_${index - 1}`;
        diagrams.flowchart.connections.push({
          from: prevId,
          to: nodeId,
          type: "arrow",
        });
      });

      // Add end node
      diagrams.flowchart.nodes.push({
        id: "end",
        label: "النهاية",
        type: "end",
        shape: "ellipse",
        position: {
          x: 200,
          y: 150 + contentStructure.mainProcess.length * 100,
        },
      });

      diagrams.flowchart.connections.push({
        from: `step_${contentStructure.mainProcess.length - 1}`,
        to: "end",
        type: "arrow",
      });
    } else if (contentStructure.productionSteps) {
      // Similar logic for production steps
      diagrams.flowchart.nodes.push({
        id: "start",
        label: "بداية الإنتاج",
        type: "start",
        shape: "ellipse",
        position: { x: 200, y: 50 },
      });

      contentStructure.productionSteps.forEach((step, index) => {
        const nodeId = `prod_${index}`;
        diagrams.flowchart.nodes.push({
          id: nodeId,
          label: step,
          type: "process",
          shape: "rectangle",
          position: { x: 200, y: 150 + index * 100 },
        });

        const prevId = index === 0 ? "start" : `prod_${index - 1}`;
        diagrams.flowchart.connections.push({
          from: prevId,
          to: nodeId,
          type: "arrow",
        });
      });
    }

    // 2. Mind Map - خريطة ذهنية
    diagrams.mindMap = {
      type: "mind_map",
      title: `خريطة ذهنية: ${contentStructure.title}`,
      description: "يوضح العلاقات والروابط بين المفاهيم",
      centralNode: contentStructure.title,
      branches: [],
      style: {
        centralColor: "#8B5CF6",
        branchColors: ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#6366F1"],
      },
    };

    // Create mind map branches
    let branchIndex = 0;
    if (contentStructure.planningElements) {
      diagrams.mindMap.branches.push({
        id: `branch_${branchIndex++}`,
        label: "عناصر التخطيط",
        children: contentStructure.planningElements,
        color: diagrams.mindMap.style.branchColors[0],
        position: { angle: 0, distance: 150 },
      });
    }

    if (contentStructure.team) {
      diagrams.mindMap.branches.push({
        id: `branch_${branchIndex++}`,
        label: "فريق العمل",
        children: contentStructure.team,
        color: diagrams.mindMap.style.branchColors[1],
        position: { angle: 90, distance: 150 },
      });
    }

    if (contentStructure.departments) {
      diagrams.mindMap.branches.push({
        id: `branch_${branchIndex++}`,
        label: "الأقسام",
        children: contentStructure.departments,
        color: diagrams.mindMap.style.branchColors[2],
        position: { angle: 180, distance: 150 },
      });
    }

    if (contentStructure.qualitySystem) {
      diagrams.mindMap.branches.push({
        id: `branch_${branchIndex++}`,
        label: "نظام الجودة",
        children: contentStructure.qualitySystem,
        color: diagrams.mindMap.style.branchColors[3],
        position: { angle: 270, distance: 150 },
      });
    }

    // 3. Organizational Chart - مخطط تنظيمي
    diagrams.orgChart = {
      type: "organizational",
      title: `المخطط التنظيمي: ${contentStructure.title}`,
      description: "يوضح الهيكل التنظيمي والتسلسل الهرمي",
      levels: [],
      style: {
        levelColors: ["#8B5CF6", "#3B82F6", "#10B981", "#F59E0B"],
        connectionStyle: "hierarchical",
      },
    };

    // Create organizational levels
    diagrams.orgChart.levels.push({
      level: 1,
      items: [contentStructure.title],
      color: diagrams.orgChart.style.levelColors[0],
    });

    if (contentStructure.mainProcess) {
      diagrams.orgChart.levels.push({
        level: 2,
        items: ["مراحل العمل"],
        color: diagrams.orgChart.style.levelColors[1],
      });

      diagrams.orgChart.levels.push({
        level: 3,
        items: contentStructure.mainProcess,
        color: diagrams.orgChart.style.levelColors[2],
      });
    }

    if (contentStructure.team) {
      diagrams.orgChart.levels.push({
        level: 2,
        items: ["الفريق"],
        color: diagrams.orgChart.style.levelColors[1],
      });

      diagrams.orgChart.levels.push({
        level: 3,
        items: contentStructure.team,
        color: diagrams.orgChart.style.levelColors[2],
      });
    }

    // 4. Process Diagram - مخطط العمليات
    diagrams.processMap = {
      type: "process_map",
      title: `خريطة العمليات: ${contentStructure.title}`,
      description: "يوضح تفاصيل العمليات والتفاعلات",
      processes: [],
      interactions: [],
      style: {
        processColor: "#10B981",
        interactionColor: "#6B7280",
        highlightColor: "#F59E0B",
      },
    };

    // Create process map
    if (contentStructure.productionSteps) {
      contentStructure.productionSteps.forEach((step, index) => {
        diagrams.processMap.processes.push({
          id: `process_${index}`,
          name: step,
          type: "main_process",
          position: { x: 100 + index * 150, y: 200 },
          inputs: index === 0 ? ["مواد خام"] : [`مخرجات العملية ${index}`],
          outputs: [`مخرجات العملية ${index + 1}`],
        });

        if (index > 0) {
          diagrams.processMap.interactions.push({
            from: `process_${index - 1}`,
            to: `process_${index}`,
            type: "data_flow",
          });
        }
      });
    }

    await sql`
      INSERT INTO build_logs (build_id, level, step, message)
      VALUES (${chartId}, 'info', 'generate', 'إنشاء ملفات المخططات للتحميل')
    `;

    // Save to database
    const chartData = {
      chartId,
      fileName: fileName || url,
      fileType,
      language,
      diagrams,
      contentStructure,
      createdAt: new Date().toISOString(),
    };

    await sql`
      INSERT INTO chart_visualizations (
        chart_id, source_file, chart_config, data_points, 
        chart_type, language, created_at
      ) VALUES (
        ${chartId}, ${fileName || url}, ${JSON.stringify(diagrams)}, 
        ${JSON.stringify(contentStructure)}, ${diagramType}, 
        ${language}, ${new Date()}
      )
    `;

    await sql`
      INSERT INTO build_logs (build_id, level, step, message)
      VALUES (${chartId}, 'success', 'complete', 'تم إنشاء جميع المخططات التوضيحية بنجاح')
    `;

    // Generate summary of created diagrams
    const diagramSummary = `
تم إنشاء المخططات التوضيحية التالية:

🔄 **مخطط التدفق (Flowchart)**
- يوضح تسلسل العمليات والخطوات
- عدد العقد: ${diagrams.flowchart.nodes.length}
- عدد الاتصالات: ${diagrams.flowchart.connections.length}

🧠 **الخريطة الذهنية (Mind Map)**  
- يوضح العلاقات بين المفاهيم
- الموضوع المركزي: ${diagrams.mindMap.centralNode}
- عدد الفروع: ${diagrams.mindMap.branches.length}

🏢 **المخطط التنظيمي (Organizational Chart)**
- يوضح الهيكل التنظيمي
- عدد المستويات: ${diagrams.orgChart.levels.length}

⚙️ **خريطة العمليات (Process Map)**
- يوضح تفاصيل العمليات
- عدد العمليات: ${diagrams.processMap.processes.length}

يمكنك تحميل المخططات كملفات PDF أو صور عالية الجودة.
`;

    return {
      success: true,
      chartId,
      summary: diagramSummary,
      data: chartData,
      diagrams,
      downloadUrls: {
        allDiagrams: `/api/download/diagrams/${chartId}.pdf`,
        flowchart: `/api/download/flowchart/${chartId}.pdf`,
        mindMap: `/api/download/mindmap/${chartId}.pdf`,
        orgChart: `/api/download/orgchart/${chartId}.pdf`,
        processMap: `/api/download/processmap/${chartId}.pdf`,
      },
      stats: {
        totalDiagrams: 4,
        flowchartNodes: diagrams.flowchart.nodes.length,
        mindMapBranches: diagrams.mindMap.branches.length,
        orgLevels: diagrams.orgChart.levels.length,
        processes: diagrams.processMap.processes.length,
        processingTime: Date.now(),
      },
    };
  } catch (error) {
    console.error("Chart creation error:", error);

    if (chartId) {
      await sql`
        INSERT INTO build_logs (build_id, level, step, message)
        VALUES (${chartId}, 'error', 'system', ${error.message})
      `;
    }

    return {
      success: false,
      error: "فشل في إنشاء المخططات التوضيحية. يرجى المحاولة مرة أخرى.",
      details: error.message,
    };
  }
}
export async function POST(request) {
  return handler(await request.json());
}