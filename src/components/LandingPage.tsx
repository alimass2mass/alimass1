import React, { useState } from 'react';
import { translations } from '../translations';
import { BookOpen, Star, HelpCircle, Mail, MapPin, GraduationCap, CheckCircle2, ChevronDown, ChevronUp, Cpu, Award } from 'lucide-react';

interface LandingPageProps {
  lang: 'en' | 'ar';
  onGetStarted: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ lang, onGetStarted }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const getLocalized = (key: string) => {
    return translations[key]?.[lang] || key;
  };

  const isRtl = lang === 'ar';

  const categories = [
    { name: { en: "Medicine", ar: "الطب البشري" }, description: { en: "Anatomy, Surgery, Pathologies", ar: "التشريح والفسلجة، الأمراض والعمليات" }, icon: "🩺" },
    { name: { en: "Engineering", ar: "الهندسة بمختلف فروعها" }, description: { en: "Thermodynamics, Statics, Calculus", ar: "ديناميكا الحرارة، الميكانيك الهيكلي، الرياضيات" }, icon: "⚙️" },
    { name: { en: "Pharmacy", ar: "الصيدلة وعلم الأدوية" }, description: { en: "Pharmacology, Formulations", ar: "علم العقاقير، التفاعلات والكيمياء الصيدلانية" }, icon: "🧪" },
    { name: { en: "Science", ar: "العلوم العامة" }, description: { en: "Biology, Chemistry, Physics", ar: "علم الأحياء والفيزياء والكيمياء التطبيقية" }, icon: "🔬" },
    { name: { en: "Mathematics", ar: "الرياضيات والهندسة" }, description: { en: "Algebra, Calculus, Statistics", ar: "حساب التفاضل، الجبر الخطي، الإحصاء" }, icon: "📈" },
    { name: { en: "Physics", ar: "الفيزياء الكونية والذرية" }, description: { en: "Quantum, Mechanics, Electricity", ar: "الفيزياء الحديثة، الكهربائية، الميكانيك" }, icon: "⚛️" },
    { name: { en: "Chemistry", ar: "الكيمياء العضوية والصناعية" }, description: { en: "Organic, Physical, Industrial", ar: "الكيمياء العضوية واللاعضوية وهندسة الكيمياء" }, icon: "⚗️" },
    { name: { en: "Biology", ar: "علوم الحياة" }, description: { en: "Genetics, Microbiology, Ecology", ar: "علم الوراثة، الأحياء الدقيقة، الخلايا الكائنة" }, icon: "🌱" },
    { name: { en: "Literature", ar: "الآداب والنقد الأدبي" }, description: { en: "History, Prose, Literary Criticism", ar: "تاريخ النصوص والبحوث والتحليل اللغوي" }, icon: "📚" },
    { name: { en: "Languages", ar: "اللغات والترجمة" }, description: { en: "Arabic, English grammar, Linguistics", ar: "قواعد اللغة العربية والإنجليزية وتراكيب الكلمات" }, icon: "🌐" },
    { name: { en: "School Subjects", ar: "المناهج والدروس المدرسية" }, description: { en: "Middle & Secondary school focus", ar: "مواد الدراسة المتوسطة والإعدادية المبسطة" }, icon: "🎒" }
  ];

  const featuresList = [
    {
      title: { en: "AI Summarization System", ar: "نظام التلخيص الذكي والاحترافي" },
      desc: { en: "Converts dense, detailed texts, images, snapshots and handwritten files into clean structure.", ar: "تصنيف المادة وضغط الملفات مهما كانت صعبة أو صامتة أو مكتوبة بخط اليد إلى ملخصات غنية." },
      icon: "📑"
    },
    {
      title: { en: "Explain Like a Teacher Mode", ar: "شرح الأستاذ المبسط (Explain like a Teacher)" },
      desc: { en: "Explains tricky systems with analogies matching school children, high schoolers, or complex engineering.", ar: "تقريب الفكرة والمفاهيم الصعبة بطريقة الأستاذ خطوة بخطوة مع مراعاة السن والمرحلة المستهدفة." },
      icon: "🧑‍🏫"
    },
    {
      title: { en: "Academic Practice Exams", ar: "مولد الأسئلة والامتحانات الموجهة" },
      desc: { en: "Auto-generates high-yield exam board questions and answers with complete logic explanations.", ar: "توقع وإنشاء الأسئلة الامتحان للدروس مع إجابات نموذجية لتثبيت الفهم." },
      icon: "🎯"
    },
    {
      title: { en: "Recall Flashcard Deck", ar: "بطاقات استذكار نشطة وتفاعلية" },
      desc: { en: "Generates high recall cards for formulas, definitions, chemistry symbols, or anatomy.", ar: "بطاقات تفاعلية تختبر حفظ القوانين، الرموز الكيميائية والمفردات المصادفة." },
      icon: "🎴"
    },
    {
      title: { en: "Revision & Quick Sheets", ar: "الأوراق الذكية والمراجعة فائقة السرعة" },
      desc: { en: "Creates a compact 1-page digital cheat sheet to review everything 10 minutes prior to entering the exam.", ar: "أوراق المراجعة الفائقة ليلة الامتحان في تجميع وتلخيص الأفكار بدقيقة واحدة." },
      icon: "⚡"
    },
    {
      title: { en: "Custom Educational Modes", ar: "موائم المستويات الدراسية التلقائي" },
      desc: { en: "Explanations dynamically adapt whether the user is in school mode or advanced (med/eng) modes.", ar: "تكييف تلقائي ومثالي لكامل لغة الذكاء حسب تخصصك: مدرسة، جامعي، أو طب وهندسة." },
      icon: "🧬"
    }
  ];

  return (
    <div className={`space-y-24 pb-16 text-slate-100 ${isRtl ? 'rtl text-right' : 'ltr text-left'}`} id="landing-container">
      {/* Hero Section */}
      <section className="relative pt-24 pb-12 flex flex-col items-center text-center px-4 max-w-4xl mx-auto" id="hero-section">
        {/* Floating background blobs */}
        <div className="absolute -top-12 -left-12 w-72 h-72 bg-violet-600/10 rounded-full filter blur-3xl -z-10" />
        <div className="absolute top-12 -right-12 w-72 h-72 bg-fuchsia-600/10 rounded-full filter blur-3xl -z-10" />

        {/* Association Affiliation Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-semibold mb-6 shadow-sm backdrop-blur-md" id="affiliation-banner">
          <Award className="w-4.5 h-4.5 text-violet-400" />
          <span>{getLocalized("affiliatedWith")}</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-violet-200 via-violet-400 to-indigo-300 bg-clip-text text-transparent leading-tight mb-6" id="hero-title">
          {getLocalized("appName")}
        </h1>
        
        <p className="text-lg md:text-xl text-slate-300/90 leading-relaxed mb-8 max-w-2xl px-2" id="hero-tagline">
          {getLocalized("tagline")}
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center" id="hero-action-area">
          <button
            onClick={onGetStarted}
            className="px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl shadow-lg shadow-violet-500/20 font-bold transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center gap-2 group text-base"
            id="cta-started-btn"
          >
            <GraduationCap className="w-5 h-5 text-violet-100 animate-pulse" />
            <span>{getLocalized("getStarted")}</span>
          </button>
          
          <div className="px-4 py-2 rounded-lg border border-slate-700 bg-slate-800/60 font-medium text-slate-300 text-sm backdrop-blur-md" id="quota-preview-badge">
            ⚡ {getLocalized("freeTierLimit")}
          </div>
        </div>

        {/* Credits banner */}
        <div className="mt-8 text-xs text-slate-400 border border-slate-700/50 bg-slate-800/40 rounded-lg px-4 py-2.5 backdrop-blur-sm shadow-inner" id="developer-badge">
          {getLocalized("developedBy")}
        </div>
      </section>

      {/* Structured Features Grid */}
      <section className="max-w-7xl mx-auto px-4" id="features-section">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-violet-500/10 border border-violet-500/20 text-violet-400 rounded-full text-xs font-semibold mb-3">
            <Cpu className="w-4 h-4" />
            <span>StudyMind Framework</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            {getLocalized("features")}
          </h2>
          <p className="mt-4 max-w-2xl text-slate-400 mx-auto text-sm">
            {lang === 'ar' 
              ? "نستغل تقنيات جيميناي 2.5 فلاش الفائقة لتسريع دراستك وحفظ كامل الدروس." 
              : "We unlock the power of Gemini 2.5 Flash to bring you the best-formatted academic notes."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="features-grid">
          {featuresList.map((feat, i) => (
            <div
              key={i}
              className="group p-6 rounded-2xl border border-slate-700/50 bg-slate-800/30 hover:bg-slate-800/60 hover:border-violet-500/50 transition-all shadow-md backdrop-blur-sm relative overflow-hidden"
              id={`feature-card-${i}`}
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-violet-600/5 rounded-full filter blur-xl group-hover:bg-violet-600/10 transition-all" />
              <div className="text-3xl mb-4 p-2 bg-slate-700/30 rounded-lg w-fit group-hover:scale-110 transition-transform">
                {feat.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-violet-300 transition-colors">
                {lang === 'en' ? feat.title.en : feat.title.ar}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {lang === 'en' ? feat.desc.en : feat.desc.ar}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Educational Categories Showcase */}
      <section className="max-w-7xl mx-auto px-4" id="categories-section">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white">
            {lang === 'ar' ? "التخصصات الأكاديمية المدعومة كلياً" : "Fully Supported Academic Fields"}
          </h2>
          <p className="mt-4 max-w-2xl text-slate-400 mx-auto text-sm">
            {lang === 'ar'
              ? "مهيأ خصيصاً بمصطلحات دقيقة لكافة مستويات العلوم العليا والدراسات العامة."
              : "Structured custom dictionaries for deep sciences, high school modules, and professional studies."}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4" id="categories-grid">
          {categories.map((cat, i) => (
            <div
              key={i}
              className="p-5 rounded-xl border border-slate-700/40 bg-slate-800/20 text-center hover:border-violet-500/50 hover:bg-slate-800/40 transition-all group backdrop-blur-xs cursor-pointer"
              id={`category-card-${i}`}
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">{cat.icon}</div>
              <h3 className="text-sm font-bold text-white group-hover:text-violet-300">
                {lang === 'en' ? cat.name.en : cat.name.ar}
              </h3>
              <p className="text-[10.5px] text-slate-400 mt-1 line-clamp-2">
                {lang === 'en' ? cat.description.en : cat.description.ar}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="max-w-5xl mx-auto px-4 relative" id="pricing-section">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white">
            {getLocalized("pricingTitle")}
          </h2>
          <p className="mt-4 max-w-xl text-slate-400 mx-auto text-sm">
            {lang === 'ar'
              ? "ابدأ مجاناً مع 3 ملخصات تفاعلية، ثم أكمل بدراسة غير محدودة بـ 10 دولارات شهرياً."
              : "Kickstart your studies with 3 highly detailed professional AI files, transition anytime."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto" id="pricing-grid">
          {/* Free plan */}
          <div className="p-8 rounded-2xl border border-slate-700/50 bg-slate-800/30 relative flex flex-col justify-between backdrop-blur-sm" id="free-plan-card">
            <div>
              <h3 className="text-xl font-bold text-slate-200">{getLocalized("freePlan")}</h3>
              <p className="text-xs text-slate-400 mt-1">{getLocalized("freePlanDesc")}</p>
              <div className="my-6">
                <span className="text-3xl font-extrabold text-white">{lang === 'ar' ? "مجاني" : "Free"}</span>
                <span className="text-slate-400 text-sm"> / {lang === 'ar' ? "3 ملفات إجمالاً" : "3 files total"}</span>
              </div>
              <ul className="space-y-3.5 text-sm text-slate-300 border-t border-slate-700/50 pt-6">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
                  <span>{lang === 'ar' ? "3 ملخصات دراسية احترافية" : "3 professional academic studies"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
                  <span>{lang === 'ar' ? "كل المكونات: فلاش كاردز المراجعة والأسئلة" : "All sections: flashcards and practice test questions"}</span>
                </li>
                <li className="flex items-center gap-2 text-slate-500">
                  <span className="w-1.5 h-1.5 bg-slate-500 rounded-full mx-1.5 shrink-0" />
                  <span>{lang === 'ar' ? "تحميل كـ PDF غير مدعوم" : "Standard PDF download excluded"}</span>
                </li>
              </ul>
            </div>
            <button
              onClick={onGetStarted}
              className="mt-8 w-full py-3 rounded-xl bg-slate-700/50 hover:bg-slate-700 text-white font-bold transition-all cursor-pointer"
            >
              {lang === 'ar' ? "تابع مجاناً" : "Continue Free"}
            </button>
          </div>

          {/* Premium Plan */}
          <div className="p-8 rounded-2xl border-2 border-violet-500 bg-slate-800/50 relative flex flex-col justify-between shadow-lg shadow-violet-500/5 backdrop-blur-sm" id="premium-plan-card">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-violet-500 text-white font-bold text-[10.5px] uppercase tracking-wider rounded-full shadow">
              {lang === 'ar' ? "موصى به" : "RECOMMENDED"}
            </div>
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-1.5">
                <span>{getLocalized("premiumPlan")}</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">{getLocalized("premiumPlanDesc")}</p>
              <div className="my-6">
                <span className="text-3xl font-extrabold text-white">{lang === 'ar' ? "10 $" : "$10"}</span>
                <span className="text-slate-300 text-sm"> / {lang === 'ar' ? "شهرياً للطلاب" : "monthly"}</span>
              </div>
              <ul className="space-y-3.5 text-sm text-slate-300 border-t border-slate-700/80 pt-6">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-violet-400 shrink-0" />
                  <span>{lang === 'ar' ? "ملخصات لانهائية بغير حدود" : "Unlimited high priority summaries"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-violet-400 shrink-0" />
                  <span>{lang === 'ar' ? "دعم كامل لتحسس الخطوط اليدوية OCR" : "High scale OCR handwritten notes reading capability"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-violet-400 shrink-0" />
                  <span>{lang === 'ar' ? "تحميل PDF مباشر بأي لغة ومنسق تلقائياً" : "Download PDF files for quick printing"}</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-violet-400 shrink-0" />
                  <span>{lang === 'ar' ? "معالجة أسرع وأولوية في معالجات جيميناي" : "Prioritized high speed processing queues"}</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => {
                const phoneNumber = "9647806053200";
                const text = lang === 'ar'
                  ? "مرحباً، أود الاشتراك في باقة StudyMind AI المميزة لتفعيل حسابي لرفع الملفات والملخصات اللانهائية بغير حدود."
                  : "Hello, I would like to subscribe to StudyMind AI Premium plan to activate my account for unlimited summaries.";
                const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
                window.open(whatsappUrl, '_blank');
              }}
              className="mt-8 w-full py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold rounded-xl transition-all transform hover:-translate-y-0.5 shadow shadow-violet-500/10 cursor-pointer"
            >
              {lang === 'ar' ? "اشترك الآن" : "Upgrade to Premium"}
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4" id="testimonials-section">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-white">
            {getLocalized("testimonials")}
          </h2>
          <p className="mt-4 max-w-xl text-slate-400 mx-auto text-sm">
            {lang === 'ar' ? "ما يقوله الطلاب والأساتذة في جامعات ومدارس العراق والوطن العربي" : "What students and instructors across Iraq and the Arab world say about our educational engine."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="testimonials-grid">
          {[
            {
              name: "أ.د أحمد العبادي (بابل)",
              role: "أستاذ بكلية الهندسة الكيماوية",
              text: "تطبيق ستادي مايند يسهل علي صياغة امتحانات نموذجية واختبارات تمكن طلابي من تثبيت المفاهيم الهندسية المعقدة في فترات قياسية.",
              stars: 5,
              src: "🧬"
            },
            {
              name: "حوراء محمد (البصرة)",
              role: "طالبة كلية طب أسنان",
              text: "تلخيص مادة التشريح وعلم الأدوية الطويل لم يعد كابوساً. ميزة (الشرح كأستاذ مبسط) تفهمني المفاهيم وعبر ميزة تحميل الـ PDF أطبع ملخصي بدقائق.",
              stars: 5,
              src: "🩺"
            },
            {
              name: "سجاد الهاشمي (بغداد)",
              role: "طالب مرحلة سادس إعدادي",
              text: "ستادي مايند بالباقة المجانية وفر لي ٣ خرائط استذكار للمادة صعدت معدلي بشكل خارق خصوصاً بالفيزياء والرياضيات. شكراً لمهندس علي.",
              stars: 5,
              src: "📈"
            }
          ].map((test, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-slate-700/40 bg-slate-800/20 backdrop-blur-xs flex flex-col justify-between"
              id={`testimonial-card-${idx}`}
            >
              <div>
                <div className="flex items-center gap-1.5 text-amber-500 mb-3">
                  {[...Array(test.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 italic leading-relaxed">
                  “{test.text}”
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-slate-700/50 pt-4">
                <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-lg">{test.src}</div>
                <div>
                  <h4 className="text-sm font-bold text-white">{test.name}</h4>
                  <p className="text-xs text-slate-400">{test.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="max-w-3xl mx-auto px-4" id="faq-section">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white flex items-center justify-center gap-2">
            <HelpCircle className="w-7 h-7 text-violet-400" />
            <span>{getLocalized("faqTitle")}</span>
          </h2>
        </div>

        <div className="space-y-4" id="faq-accordion">
          {[
            { q: getLocalized("faqQ1"), a: getLocalized("faqA1") },
            { q: getLocalized("faqQ2"), a: getLocalized("faqA2") },
            { q: getLocalized("faqQ3"), a: getLocalized("faqA3") },
            { q: { en: "Who backs StudyMind AI?", ar: "من يشرف على المنصة؟" }, a: { en: "Our software framework is developed under the guidance of Eng.Ali saif Al DIN HAIDER Al-nawfal and is proudly affiliated with the General Authority of Chemical Engineers in Basrah, Iraq.", ar: "تم تطوير وتصميم المنصة بواسطة Eng.Ali saif Al DIN HAIDER Al-nawfal، وهي تابعة للهيئة العامة للمهندسين الكيمياويين في البصرة." } }
          ].map((faq, i) => (
            <div
              key={i}
              className="border border-slate-700/50 bg-slate-800/30 rounded-xl overflow-hidden transition-all duration-300"
              id={`faq-item-${i}`}
            >
              <button
                onClick={() => toggleFaq(i)}
                className="w-full flex items-center justify-between p-5 text-left text-sm font-bold text-white hover:bg-slate-700/20 transition-all cursor-pointer"
              >
                <span className={isRtl ? 'text-right' : 'text-left'}>{lang === 'en' ? faq.q.en : faq.q.ar}</span>
                {openFaq === i ? <ChevronUp className="w-5 h-5 text-violet-400 shrink-0" /> : <ChevronDown className="w-5 h-5 text-violet-400 shrink-0" />}
              </button>
              {openFaq === i && (
                <div className="p-5 font-medium border-t border-slate-700/40 text-xs text-slate-300 bg-slate-800/20 leading-relaxed">
                  {lang === 'en' ? faq.a.en : faq.a.ar}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-4xl mx-auto px-4" id="contact-section">
        <div className="p-8 rounded-2xl border border-slate-700/50 bg-slate-800/40 relative backdrop-blur-sm overflow-hidden" id="contact-inner">
          <div className="absolute top-0 right-0 w-36 h-36 bg-violet-600/5 rounded-full filter blur-2xl" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">{getLocalized("contact")}</h2>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                {lang === 'ar'
                  ? "لأي استفسارات بخصوص عقود المدارس أو الدعم الفني أو ترقية الحسابات في العراق والوطن العربي، تواصل معنا فوراً."
                  : "Reach out to our academic team for volume school onboarding, support, or billing enquiries."}
              </p>
              
              <div className="space-y-4 text-xs font-semibold text-slate-300">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-violet-400 shrink-0" />
                  <span>{getLocalized("address")}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-violet-400 shrink-0" />
                  <div>
                    <a href="mailto:support@studymindai.app" className="hover:text-white underline">support@studymindai.app</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/40 rounded-xl p-6 border border-slate-800" id="contact-form">
              <h4 className="text-sm font-bold text-white mb-4">{lang === 'ar' ? "إرسال رسالة سريعة" : "Send Quick Message"}</h4>
              <div className="space-y-3.5">
                <div>
                  <input
                    type="text"
                    placeholder={lang === 'ar' ? "الاسم الكامل" : "Your Name"}
                    className="w-full text-xs p-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder={lang === 'ar' ? "البريد الإلكتروني للاتصال" : "Academic Email"}
                    className="w-full text-xs p-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-violet-500"
                  />
                </div>
                <div>
                  <textarea
                    rows={3}
                    placeholder={lang === 'ar' ? "نص الرسالة أو الاستفسار..." : "Message content..."}
                    className="w-full text-xs p-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-violet-500"
                  />
                </div>
                <button
                  type="submit"
                  onClick={() => alert(lang === 'ar' ? "شكراً لتواصلك! سنرد عليك خلال ساعات." : "Thank you! We will get in touch shortly.")}
                  className="w-full py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs transition-all cursor-pointer"
                >
                  {lang === 'ar' ? "إرسال الاستفسار" : "Submit Correspondence"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
