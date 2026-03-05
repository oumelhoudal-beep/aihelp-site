"use client";
import React from "react";

function MainComponent() {
  const [activeTab, setActiveTab] = React.useState("monthly");
  const [openFaq, setOpenFaq] = React.useState(null);

  const features = [
    {
      icon: "fas fa-video",
      title: "تحويل الفيديو إلى PDF",
      description:
        "استخراج النص من الفيديو وتحويله إلى PDF بتقنية الذكاء الاصطناعي المتقدمة",
    },
    {
      icon: "fas fa-language",
      title: "ترجمة الفيديو متعددة اللغات",
      description:
        "ترجمة الفيديو بين 9 لغات مختلفة مع الحفاظ على جودة الصوت والمحتوى",
    },
    {
      icon: "fas fa-globe",
      title: "دعم 9 لغات مختلفة",
      description:
        "العربية، الإنجليزية، الفرنسية، الألمانية، الإسبانية، الإيطالية، الصينية، الكورية، واليابانية",
    },
    {
      icon: "fas fa-brain",
      title: "تحليل المشاعر بالذكاء الاصطناعي",
      description:
        "يحلل النص ويختار النبرة المناسبة تلقائياً للحصول على أفضل تجربة استماع",
    },
    {
      icon: "fas fa-volume-up",
      title: "جودة صوت عالية HD",
      description: "صوت طبيعي بجودة استوديو مع دعم تقنيات الضغط المتقدمة",
    },
    {
      icon: "fas fa-comments",
      title: "واجهة ChatGPT التفاعلية",
      description:
        "واجهة محادثة ذكية وسهلة الاستخدام مثل ChatGPT للتفاعل مع التطبيق",
    },
    {
      icon: "fas fa-book-open",
      title: "وضع الفصول التلقائي",
      description: "يكتشف الفصول تلقائياً ويقسم الكتاب لسهولة التنقل والاستماع",
    },
    {
      icon: "fas fa-bookmark",
      title: "العلامات المرجعية",
      description: "احفظ أماكنك المفضلة وأضف ملاحظات شخصية لكل علامة مرجعية",
    },
  ];

  const competitors = [
    {
      feature: "دعم اللغة العربية",
      us: true,
      competitor1: false,
      competitor2: true,
      competitor3: false,
    },
    {
      feature: "تحليل المشاعر بالذكاء الاصطناعي",
      us: true,
      competitor1: false,
      competitor2: false,
      competitor3: false,
    },
    {
      feature: "جودة صوت HD",
      us: true,
      competitor1: true,
      competitor2: false,
      competitor3: true,
    },
    {
      feature: "وضع الفصول التلقائي",
      us: true,
      competitor1: false,
      competitor2: false,
      competitor3: false,
    },
    {
      feature: "العلامات المرجعية",
      us: true,
      competitor1: true,
      competitor2: false,
      competitor3: false,
    },
    {
      feature: "موسيقى خلفية",
      us: true,
      competitor1: false,
      competitor2: false,
      competitor3: false,
    },
    {
      feature: "السعر الشهري",
      us: "$5",
      competitor1: "$15",
      competitor2: "$12",
      competitor3: "$20",
    },
  ];

  const testimonials = [
    {
      name: "أحمد محمد",
      role: "طالب جامعي",
      content:
        "غيّر حياتي الدراسية! أستطيع الآن الاستماع لكتبي الدراسية أثناء التنقل. الصوت طبيعي جداً والجودة ممتازة.",
      rating: 5,
      avatar: "👨‍🎓",
    },
    {
      name: "فاطمة العلي",
      role: "مديرة تسويق",
      content:
        "أستخدمه لتحويل التقارير والدراسات إلى ملفات صوتية. وفر علي ساعات من القراءة وأصبحت أكثر إنتاجية.",
      rating: 5,
      avatar: "👩‍💼",
    },
    {
      name: "خالد السعيد",
      role: "كاتب ومؤلف",
      content:
        "كمؤلف، أحتاج لمراجعة نصوصي بطرق مختلفة. هذا التطبيق يساعدني على اكتشاف الأخطاء وتحسين النص.",
      rating: 5,
      avatar: "✍️",
    },
  ];

  const faqs = [
    {
      question: "هل يدعم التطبيق اللغة العربية بشكل كامل؟",
      answer:
        "نعم، التطبيق مصمم خصيصاً لدعم اللغة العربية بجودة عالية، بالإضافة إلى 7 لغات أخرى. يمكنه قراءة النصوص العربية بنطق صحيح ونبرة طبيعية.",
    },
    {
      question: "كم يستغرق تحويل ملف PDF إلى صوت؟",
      answer:
        "عادة ما يستغرق الأمر من 30 ثانية إلى 3 دقائق حسب حجم الملف وطوله. المشتركون المميزون يحصلون على معالجة أولوية أسرع.",
    },
    {
      question: "هل يمكنني استخدام صوتي الشخصي؟",
      answer:
        "نعم! يمكنك رفع عينة صوتية (10-30 ثانية) وسيقوم الذكاء الاصطناعي بتعلم صوتك وتطبيقه على النص المقروء.",
    },
    {
      question: "ما هي أنواع ملفات PDF المدعومة؟",
      answer:
        "ندعم جميع ملفات PDF التي تحتوي على نص قابل للاستخراج. الكتب، المقالات، التقارير، الأوراق البحثية، والوثائق الرسمية.",
    },
    {
      question: "هل هناك حد أقصى لحجم الملف؟",
      answer:
        "المستخدمون المجانيون: حتى 10 صفحات يومياً. المشتركون المميزون: بدون حدود مع ملفات تصل إلى 500 صفحة لكل ملف.",
    },
    {
      question: "هل يمكنني إلغاء الاشتراك في أي وقت؟",
      answer:
        "بالطبع! يمكنك إلغاء الاشتراك في أي وقت من لوحة التحكم. لن يتم تجديد الاشتراك تلقائياً بعد الإلغاء.",
    },
  ];

  const handleGetStarted = () => {
    window.location.href = "/language-selection";
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <i className="fas fa-robot text-3xl mr-3"></i>
              <h1 className="text-2xl font-bold">معالج الذكاء الاصطناعي</h1>
            </div>
            <nav className="hidden md:flex space-x-8 space-x-reverse">
              <a
                href="#features"
                className="hover:text-blue-200 transition-colors"
              >
                الميزات
              </a>
              <a
                href="#pricing"
                className="hover:text-blue-200 transition-colors"
              >
                الأسعار
              </a>
              <a href="#faq" className="hover:text-blue-200 transition-colors">
                الأسئلة الشائعة
              </a>
              <a href="/blog" className="hover:text-blue-200 transition-colors">
                المدونة
              </a>
              <a
                href="/publish-app"
                className="hover:text-blue-200 transition-colors"
              >
                نشر التطبيق
              </a>
              <a
                href="/account/signin"
                className="hover:text-blue-200 transition-colors"
              >
                تسجيل الدخول
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              معالج الذكاء الاصطناعي
              <br />
              <span className="text-blue-600">للفيديو والـ PDF</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              أول منصة ذكية متكاملة تدعم تحويل الفيديو إلى PDF، ترجمة الفيديو
              بين 9 لغات، وتحويل PDF إلى صوت بجودة احترافية. واجهة ChatGPT سهلة
              الاستخدام مع تقنيات الذكاء الاصطناعي المتقدمة.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button
                onClick={handleGetStarted}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
              >
                <i className="fas fa-robot mr-2"></i>
                جرب المعالج الذكي مجاناً
              </button>
              <a
                href="/ai-processor"
                className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition-colors shadow-lg text-center"
              >
                <i className="fas fa-magic mr-2"></i>
                ادخل للمعالج الذكي مباشرة
              </a>
              <button className="border border-blue-600 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors">
                <i className="fas fa-video mr-2"></i>
                شاهد العرض التوضيحي
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">50,000+</div>
                <div className="text-gray-600">مستخدم نشط</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-indigo-600">1M+</div>
                <div className="text-gray-600">ملف معالج</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">9</div>
                <div className="text-gray-600">لغات مدعومة</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">99.9%</div>
                <div className="text-gray-600">دقة المعالجة</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                هل تعاني من هذه المشاكل؟
              </h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <i className="fas fa-times-circle text-red-500 mt-1 mr-3"></i>
                  <p className="text-gray-700">
                    صعوبة استخراج النص من الفيديوهات التعليمية
                  </p>
                </div>
                <div className="flex items-start">
                  <i className="fas fa-times-circle text-red-500 mt-1 mr-3"></i>
                  <p className="text-gray-700">
                    الحاجة لترجمة الفيديوهات بين لغات متعددة
                  </p>
                </div>
                <div className="flex items-start">
                  <i className="fas fa-times-circle text-red-500 mt-1 mr-3"></i>
                  <p className="text-gray-700">
                    قضاء ساعات طويلة في قراءة الوثائق والكتب
                  </p>
                </div>
                <div className="flex items-start">
                  <i className="fas fa-times-circle text-red-500 mt-1 mr-3"></i>
                  <p className="text-gray-700">واجهات معقدة صعبة الاستخدام</p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                الحل الذكي الشامل معنا!
              </h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                  <p className="text-gray-700">
                    تحويل فوري للفيديو إلى PDF مع استخراج النص بدقة عالية
                  </p>
                </div>
                <div className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                  <p className="text-gray-700">
                    ترجمة احترافية بين 9 لغات مع الحفاظ على المعنى
                  </p>
                </div>
                <div className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                  <p className="text-gray-700">
                    تحويل PDF إلى صوت طبيعي بجودة استوديو
                  </p>
                </div>
                <div className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                  <p className="text-gray-700">
                    واجهة ChatGPT سهلة ومألوفة للجميع
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              ميزات متقدمة لتجربة استماع مثالية
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              تقنيات الذكاء الاصطناعي المتطورة تجعل من تطبيقنا الخيار الأول
              لتحويل النصوص إلى صوت طبيعي
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="text-center">
                  <i
                    className={`${feature.icon} text-4xl text-blue-600 mb-4`}
                  ></i>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              لماذا نحن الأفضل؟
            </h2>
            <p className="text-xl text-gray-600">
              مقارنة شاملة مع أشهر المنافسين في السوق
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-right text-sm font-medium text-gray-900">
                      الميزة
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-blue-600">
                      قارئ PDF الذكي
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-gray-500">
                      المنافس أ
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-gray-500">
                      المنافس ب
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-medium text-gray-500">
                      المنافس ج
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {competitors.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {item.feature}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {typeof item.us === "boolean" ? (
                          item.us ? (
                            <i className="fas fa-check text-green-500"></i>
                          ) : (
                            <i className="fas fa-times text-red-500"></i>
                          )
                        ) : (
                          <span className="text-blue-600 font-semibold">
                            {item.us}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {typeof item.competitor1 === "boolean" ? (
                          item.competitor1 ? (
                            <i className="fas fa-check text-green-500"></i>
                          ) : (
                            <i className="fas fa-times text-red-500"></i>
                          )
                        ) : (
                          <span className="text-gray-600">
                            {item.competitor1}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {typeof item.competitor2 === "boolean" ? (
                          item.competitor2 ? (
                            <i className="fas fa-check text-green-500"></i>
                          ) : (
                            <i className="fas fa-times text-red-500"></i>
                          )
                        ) : (
                          <span className="text-gray-600">
                            {item.competitor2}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {typeof item.competitor3 === "boolean" ? (
                          item.competitor3 ? (
                            <i className="fas fa-check text-green-500"></i>
                          ) : (
                            <i className="fas fa-times text-red-500"></i>
                          )
                        ) : (
                          <span className="text-gray-600">
                            {item.competitor3}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              ماذا يقول عملاؤنا؟
            </h2>
            <p className="text-xl text-gray-600">
              آراء حقيقية من مستخدمين راضين عن الخدمة
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-3">{testimonial.avatar}</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i key={i} className="fas fa-star text-yellow-400"></i>
                  ))}
                </div>
                <p className="text-gray-700 italic">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              خطط تناسب جميع الاحتياجات
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              ابدأ مجاناً أو احصل على ميزات متقدمة مع الخطة المميزة
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <div className="border border-gray-200 rounded-lg p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  الخطة المجانية
                </h3>
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  مجاني
                </div>
                <p className="text-gray-600">للاستخدام الشخصي البسيط</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-3"></i>
                  <span>معالجة PDF واحد يومياً</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-3"></i>
                  <span>جودة صوت أساسية</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-3"></i>
                  <span>دعم 8 لغات</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-3"></i>
                  <span>أنماط صوت متعددة</span>
                </li>
              </ul>
              <button
                onClick={handleGetStarted}
                className="w-full border border-blue-600 text-blue-600 py-3 px-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                ابدأ مجاناً
              </button>
            </div>

            {/* Premium Plan */}
            <div className="border-2 border-blue-500 rounded-lg p-8 bg-blue-50 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  الأكثر شعبية
                </span>
              </div>
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-2">
                  الخطة المميزة
                </h3>
                <div className="text-4xl font-bold text-blue-900 mb-2">
                  $5<span className="text-lg">/شهر</span>
                </div>
                <p className="text-blue-700">للمحترفين والطلاب</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-3"></i>
                  <span>معالجة غير محدودة للـ PDF</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-3"></i>
                  <span>جودة صوت عالية HD</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-3"></i>
                  <span>موسيقى خلفية</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-3"></i>
                  <span>وضع الفصول التلقائي</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-3"></i>
                  <span>العلامات المرجعية</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-3"></i>
                  <span>معالجة أولوية</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-3"></i>
                  <span>تحليل المشاعر المتقدم</span>
                </li>
              </ul>
              <button
                onClick={handleGetStarted}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                ابدأ التجربة المجانية
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              كيف يعمل التطبيق؟
            </h2>
            <p className="text-xl text-gray-600">
              4 خطوات بسيطة للحصول على كتابك الصوتي
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                ارفع ملف PDF
              </h3>
              <p className="text-gray-600">
                اختر أي ملف PDF من جهازك (كتاب، مقال، تقرير)
              </p>
            </div>
            <div className="text-center">
              <div className="bg-indigo-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                ارفع عينة صوتية
              </h3>
              <p className="text-gray-600">
                سجل 10-30 ثانية من صوتك أو اختر صوت جاهز
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                اختر الإعدادات
              </h3>
              <p className="text-gray-600">
                حدد اللغة ونمط الصوت والسرعة المفضلة
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                استمع وحمّل
              </h3>
              <p className="text-gray-600">
                احصل على كتابك الصوتي جاهز للاستماع والتحميل
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              الأسئلة الشائعة
            </h2>
            <p className="text-xl text-gray-600">
              إجابات على أكثر الأسئلة شيوعاً حول خدمتنا
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg">
                <button
                  className="w-full px-6 py-4 text-right flex justify-between items-center hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="font-semibold text-gray-900">
                    {faq.question}
                  </span>
                  <i
                    className={`fas fa-chevron-${
                      openFaq === index ? "up" : "down"
                    } text-gray-500`}
                  ></i>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-700">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">
            جاهز لتجربة مستقبل القراءة؟
          </h2>
          <p className="text-xl mb-8">
            انضم إلى آلاف المستخدمين الذين غيّروا طريقة تعاملهم مع المحتوى
            المكتوب
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleGetStarted}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <i className="fas fa-rocket mr-2"></i>
              ابدأ مجاناً الآن
            </button>
            <button className="border border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              <i className="fas fa-phone mr-2"></i>
              تواصل معنا
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <i className="fas fa-robot text-2xl mr-2"></i>
                <h3 className="text-xl font-bold">معالج الذكاء الاصطناعي</h3>
              </div>
              <p className="text-gray-400 mb-4">
                أول منصة ذكية متكاملة لمعالجة الفيديو والـ PDF بتقنيات الذكاء
                الاصطناعي المتقدمة
              </p>
              <div className="flex space-x-4 space-x-reverse">
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <i className="fab fa-facebook text-xl"></i>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <i className="fab fa-twitter text-xl"></i>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <i className="fab fa-linkedin text-xl"></i>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <i className="fab fa-youtube text-xl"></i>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">المنتج</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#features"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    الميزات
                  </a>
                </li>
                <li>
                  <a
                    href="#pricing"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    الأسعار
                  </a>
                </li>
                <li>
                  <a
                    href="/ai-processor"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    المعالج الذكي
                  </a>
                </li>
                <li>
                  <a
                    href="/publish-app"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    نشر التطبيق
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">الدعم</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#faq"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    الأسئلة الشائعة
                  </a>
                </li>
                <li>
                  <a
                    href="/publish-guide"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    دليل النشر
                  </a>
                </li>
                <li>
                  <a
                    href="/blog"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    المدونة
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    تواصل معنا
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">الشركة</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    من نحن
                  </a>
                </li>
                <li>
                  <a
                    href="/blog"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    المدونة
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    الوظائف
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    الشراكات
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 معالج الذكاء الاصطناعي. جميع الحقوق محفوظة.
            </p>
            <div className="flex space-x-6 space-x-reverse mt-4 md:mt-0">
              <a
                href="#"
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                سياسة الخصوصية
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                شروط الاستخدام
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                ملفات تعريف الارتباط
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default MainComponent;