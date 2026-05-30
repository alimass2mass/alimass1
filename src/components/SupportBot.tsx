import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, Smartphone, HelpCircle, FileText, Sparkles, Zap } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

interface SupportBotProps {
  lang: 'en' | 'ar';
}

export function SupportBot({ lang }: SupportBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const isRtl = lang === 'ar';

  // Preset answers mapping
  const presets = {
    upload: {
      btnText: lang === 'ar' ? "📤 مشكلة رفع أو قراءة الملف" : "📤 File Upload & Reading Issue",
      answer: lang === 'ar' 
        ? "أهلاً بك! يرجى التأكد مما يلي لحل مشاكل الرفع:\n\n" +
          "1. الصيغ المدعومة حالياً هي: مستندات Word (.docx)، عروض PowerPoint (.pptx)، ملفات PDFs (.pdf)، ملفات نصوص (.txt) وصور المحاضرات.\n" +
          "2. لقد قمنا بتطوير وزيادة سعة الرفع القصوى لتكون **180 ميجابايت** بدل 12 ميجابايت لمساندة الملفات والمحاضرات الضخمة بكفاءة!\n" +
          "3. إذا فشل القارئ في سحب النص، تأكد أن الملف غير تالف ومكتوب بأسلوب مقروء."
        : "Hello! Please check the following to resolve file upload issues:\n\n" +
          "1. Supported formats are: Word (.docx), PowerPoint (.pptx), PDFs (.pdf), text files (.txt), and lecture images.\n" +
          "2. We have successfully upgraded the maximum file limit to a massive **180MB** (up from 12MB) to process large curriculum lectures!\n" +
          "3. If text extraction fails, make sure the file is not corrupted or password protected.",
    },
    limit: {
      btnText: lang === 'ar' ? "💸 وصلت للحد الأقصى للملخصات" : "💸 Reached Free Summary Limit",
      answer: lang === 'ar' 
        ? "المستعملون في الباقة المجانية يمتلكون 3 جلسات تلخيص وتوليد ذكية.\n\n" +
          "يمكنك ترقية حسابك وتفعيل ميزة الرفع اللانهائي والوصول الكامل لجميع الميزات في ثوانٍ دقيقة!\n" +
          "ببساطة اضغط على الرابط في الأسفل للتواصل مباشرة مع المهندس علي سيف الدين لتفعيل باقة Platinum المميزة فوراً عبر واتساب."
        : "Free users have a quota of 3 AI summarization and generator sessions.\n\n" +
          "You can upgrade your account to the premium Platinum tier to unlock unlimited generation and massive file handling instantly.\n" +
          "Click the green 'Chat with Support on WhatsApp' button below to get activated directly via WhatsApp support.",
    },
    slow: {
      btnText: lang === 'ar' ? "⏳ معالجة المستند يستغرق وقتاً" : "⏳ Generations are slow",
      answer: lang === 'ar'
        ? "أهلاً بك! ملفات المحاضرات الكبيرة وعروض PPTX الضخمة تتطلب وقتاً أطول ليقوم الذكاء الاصطناعي وهيكل OfficeParser الرائد بقراءتها وتحليل محتواها.\n\n" +
          "يرجى إبقاء واجهة المتصفح مفتوحة لبضع ثوانٍ ريثما يعمل النظام وسيظهر ملخصك الفاخر فور انتهائه بنجاح!"
        : "Hello! Processing highly dense textbooks or massive PowerPoint files takes slightly longer for our advanced pipeline and OfficeParser engine to compile and analyze.\n\n" +
          "Please leave the browser tab active; the smart system will deliver your beautifully structured summary cards shortly!",
    },
    admin: {
      btnText: lang === 'ar' ? "💬 تواصل مع م. علي سيف الدين" : "💬 Message Eng. Ali Saif",
      answer: lang === 'ar'
        ? "يسعدنا جداً مساعدتك يدوياً! يمكنك التواصل الفوري مع المهندس علي سيف الدين حيدر النوفل عبر رقم الواتساب المباشر:\n" +
          "📞 **07806053200**\n\n" +
          "مستعدون دائماً لتلقي استفساراتكم وحل أي خلل تقني فوراً لتستمتع بالمنصة!"
        : "We are glad to help you personally! You can contact Eng. Ali saif Al DIN HAIDER Al-nawfal directly on WhatsApp support:\n" +
          "📞 **+9647806053200**\n\n" +
          "He is ready to assist you and activate your premium account right away!",
    }
  };

  // Initial greeting
  useEffect(() => {
    const greetingText = lang === 'ar' 
      ? "أهلاً بك في نظام الدعم التلقائي الفوري لـ StudyMind AI! 🤖✨\nأنا هنا لمساعدتك فوراً وبدون انتظار في حل كافة المشاكل التقنية وتوجيهك خطوة بخطوة. اختر أحد الاستفسارات الشائعة بالأسفل أو اكتب مشكلتك وسيتم إجابتك تلقائياً وبسرعة!"
      : "Welcome to StudyMind AI Instant Support Bot! 🤖✨\nI am here to resolve your technical questions instantly. Choose an issue below or type your concern, and I will troubleshoot it for you immediately without any AI delay!";
    
    setMessages([
      {
        id: 'greet',
        sender: 'bot',
        text: greetingText,
        timestamp: new Date()
      }
    ]);
  }, [lang]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    // Simulated reply timing
    setTimeout(() => {
      let botText = "";
      const query = textToSend.toLowerCase();

      // Rule-based diagnostic search
      if (
        query.includes("رفع") || query.includes("قراءة") || query.includes("ملف") || 
        query.includes("صيغة") || query.includes("سعة") || query.includes("حجم") || 
        query.includes("upload") || query.includes("file") || query.includes("size") || 
        query.includes("limit") || query.includes("pptx") || query.includes("docx")
      ) {
        botText = presets.upload.answer;
      } else if (
        query.includes("اشتراك") || query.includes("ترقية") || query.includes("دفع") || 
        query.includes("باقة") || query.includes("سعر") || query.includes("مميز") || 
        query.includes("تفعيل") || query.includes("upgrade") || query.includes("premium") || 
        query.includes("subscribe") || query.includes("pricing") || query.includes("subscription")
      ) {
        botText = presets.limit.answer;
      } else if (
        query.includes("بطيء") || query.includes("بطء") || query.includes("وقت") || 
        query.includes("تأخر") || query.includes("slow") || query.includes("delay") || 
        query.includes("loading") || query.includes("generation")
      ) {
        botText = presets.slow.answer;
      } else if (
        query.includes("علي") || query.includes("سيف") || query.includes("مهندس") || 
        query.includes("علي سيف") || query.includes("دعم") || query.includes("تواصل") || 
        query.includes("رقم") || query.includes("واتس") || query.includes("whatsapp") || 
        query.includes("contact") || query.includes("engineer") || query.includes("saif")
      ) {
        botText = presets.admin.answer;
      } else {
        // Fallback
        botText = lang === 'ar'
          ? "فهمت مشكلتك! لحل هذا بأفضل طريقة:\n\n" +
            "1. نوصي بالتأكد من اتصالك بالإنترنت وتحديث الصفحة.\n" +
            "2. إذا كنت بحاجة للمساعدة في باقة الاشتراك أو معالجة معينة، يمكنك الضغط على 'تواصل مع الدعم الفني' للدردشة الفورية مع المهندس علي سيف الدين عبر الواتساب وإرسال الملف له مباشرة لحله!"
          : "Understood! To resolve this issue:\n\n" +
            "1. We recommend checking your internet connection and refreshing the page.\n" +
            "2. If this is related to your account license or a specific document parse error, please click the support button at the bottom to send a direct WhatsApp message to Eng. Ali Saif for dynamic support!";
      }

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: botText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 850);
  };

  const handleWhatsAppClick = () => {
    const phoneNumber = "9647806053200";
    const text = lang === 'ar' 
      ? "مرحباً مهندس علي، أواجه مشكلة/استفسار في منصة StudyMind AI وأحتاج لمساعدتكم الفنية وتفعيل الحساب."
      : "Hello Eng. Ali, I have an issue/inquiry regarding StudyMind AI platform and would appreciate your technical assistance.";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <>
      {/* Floating Toggle Icon */}
      <div 
        className="fixed bottom-6 left-6 z-50 flex flex-col items-center"
        id="support-bot-container"
      >
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative group p-4 bg-gradient-to-tr from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-full shadow-lg shadow-violet-500/20 hover:shadow-violet-500/40 transition-all transform hover:scale-110 active:scale-95 duration-200 border border-violet-400/20 cursor-pointer"
          aria-label="Troubleshoot Support Bot"
          id="support-bot-floating-btn"
        >
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border border-slate-900"></span>
          </span>
          {isOpen ? <X className="h-6 w-6" /> : <Bot className="h-6 w-6" />}
        </button>
        
        {/* Helper tooltip */}
        {!isOpen && (
          <div className="absolute bottom-16 left-0 bg-slate-900/90 text-[11px] font-bold text-slate-200 border border-slate-700/80 px-2.5 py-1 rounded-lg shadow-xl shadow-black/40 pointer-events-none whitespace-nowrap animate-pulse">
            {lang === 'ar' ? "🤖 المساعد الفوري الفني" : "🤖 Technical Support Bot"}
          </div>
        )}
      </div>

      {/* Support Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className={`fixed bottom-24 left-6 z-50 w-[370px] max-w-[calc(100vw-2rem)] h-[540px] max-h-[calc(100vh-8rem)] rounded-2xl bg-slate-950/95 border border-slate-800/80 shadow-2xl shadow-black/80 flex flex-col overflow-hidden backdrop-blur-md`}
            id="support-bot-window"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-slate-900 to-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-violet-600/25 border border-violet-500/30 flex items-center justify-center text-violet-400">
                  <Bot className="h-5 w-5 animate-pulse" />
                </div>
                <div className="text-right">
                  <h4 className="text-[13px] font-black text-slate-100 flex items-center gap-1.5 leading-tight">
                    {lang === 'ar' ? "المعلّم الفوري والمساعد الذكي" : "StudyMind Support Bot"}
                    <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                  </h4>
                  <p className="text-[10px] text-zinc-500">
                    {lang === 'ar' ? "حلول فورية لمشاكل الرفع والترقية" : "Instant diagnoses & upgrades"}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-slate-800/80 rounded-lg text-zinc-400 hover:text-white transition-all cursor-pointer"
                id="support-bot-close-btn"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed whitespace-pre-wrap ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-br-none'
                        : 'bg-slate-900/90 text-slate-200 border border-slate-800/80 rounded-bl-none'
                    }`}
                  >
                    {msg.sender === 'bot' && (
                      <div className="flex items-center gap-1 text-[10px] text-violet-400 font-bold mb-1">
                        <Zap className="h-3 w-3" />
                        {lang === 'ar' ? "مساعد الدعم التلقائي" : "StudyMind Assistant"}
                      </div>
                    )}
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-900/90 text-slate-400 border border-slate-800/80 rounded-2xl rounded-bl-none p-3 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Resolvers Panel */}
            <div className="px-4 py-2 border-t border-slate-900 bg-slate-950 flex flex-col gap-1.5">
              <span className="text-[9px] text-zinc-500 uppercase tracking-widest font-black block">
                {lang === 'ar' ? "⚡ حلول سريعة ومجربة" : "⚡ QUICK DIAGNOSTIC ACTION"}
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {Object.entries(presets).map(([key, item]) => (
                  <button
                    key={key}
                    onClick={() => handleSendMessage(item.btnText)}
                    className="p-2 text-zinc-300 hover:text-white hover:bg-slate-900 border border-slate-900 hover:border-violet-500/20 rounded-xl text-[11px] font-bold text-right transition-all cursor-pointer whitespace-nowrap overflow-hidden text-ellipsis"
                    id={`preset-btn-${key}`}
                  >
                    {item.btnText}
                  </button>
                ))}
              </div>
            </div>

            {/* Footer Form */}
            <div className="p-3 border-t border-slate-900 bg-slate-900/50 flex flex-col gap-2">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!inputValue.trim()) return;
                  handleSendMessage(inputValue);
                  setInputValue('');
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={lang === 'ar' ? "اكتب سؤالك هنا للتشخيص التلقائي..." : "Search technical answers here..."}
                  className="flex-1 px-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-violet-500 transition-all placeholder-zinc-600"
                  id="bot-input-field"
                />
                <button
                  type="submit"
                  className="p-2 bg-violet-600 hover:bg-violet-500 text-white rounded-xl transition-all cursor-pointer active:scale-95 flex items-center justify-center aspect-square"
                  id="bot-send-btn"
                >
                  <Send className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`} />
                </button>
              </form>

              {/* Contact direct Admin Button */}
              <button
                onClick={handleWhatsAppClick}
                className="w-full py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/10"
                id="bot-whatsapp-btn"
              >
                <Smartphone className="h-4 w-4" />
                {lang === 'ar' ? "مراسلة م. علي سيف الدين مباشرة" : "Chat with Eng. Ali Saif directly"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
