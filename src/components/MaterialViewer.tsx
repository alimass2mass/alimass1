import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { translations } from '../translations';
import { StudyMaterial } from '../types';
import { 
  Download, CheckSquare, BookOpen, Brain, Zap, Key, HelpCircle, ArrowLeft, 
  Layers, Printer, Palette, Sliders, Sparkles, Layout, Type, Check, RefreshCw, Eye, Award 
} from 'lucide-react';

interface CanvaTheme {
  id: string;
  nameAr: string;
  nameEn: string;
  bgClass: string;
  headerBg: string;
  cardClass: string;
  titleColor: string;
  paragraphColor: string;
  accentBadge: string;
  pattern: 'circle' | 'gold-border' | 'dots' | 'tech-grid' | 'grunge-bracket';
  borderClass: string;
}

const CANVA_THEMES: CanvaTheme[] = [
  {
    id: 'lavender_pastel',
    nameAr: "قالب لافندر ورخامي رقيق",
    nameEn: "Soft Pastel Lavender & Cream",
    bgClass: "bg-gradient-to-tr from-slate-50 via-purple-50 to-pink-50 text-slate-800 border-purple-200",
    headerBg: "bg-gradient-to-r from-purple-400 to-pink-400 text-white",
    cardClass: "bg-white/90 backdrop-blur-md shadow-md border border-purple-100",
    titleColor: "text-purple-950 font-serif",
    paragraphColor: "text-purple-900/90",
    accentBadge: "bg-purple-100/80 text-purple-700 border border-purple-200 text-[10px]",
    pattern: 'circle',
    borderClass: "border-purple-200/60"
  },
  {
    id: 'royal_gold',
    nameAr: "الذهبي الأكاديمي الملكي الفاخر",
    nameEn: "Royal Gold & Dark Navy",
    bgClass: "bg-gradient-to-br from-neutral-900 via-slate-900 to-slate-950 text-neutral-100 border-amber-600/30",
    headerBg: "bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 text-amber-50",
    cardClass: "bg-neutral-950/80 border border-amber-600/30 shadow-xl shadow-black/45",
    titleColor: "text-amber-400 font-serif",
    paragraphColor: "text-neutral-200",
    accentBadge: "bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px]",
    pattern: 'gold-border',
    borderClass: "border-amber-500/30"
  },
  {
    id: 'coral_mint',
    nameAr: "قالب مرجاني ونعناعي مبهج",
    nameEn: "Cheerful Coral & Mint",
    bgClass: "bg-gradient-to-tr from-teal-50 via-emerald-50 to-orange-50 text-zinc-800 border-emerald-200",
    headerBg: "bg-gradient-to-r from-emerald-500 to-teal-600 text-white",
    cardClass: "bg-white/90 border border-emerald-100 shadow-sm",
    titleColor: "text-teal-900 font-sans font-black",
    paragraphColor: "text-zinc-700",
    accentBadge: "bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px]",
    pattern: 'dots',
    borderClass: "border-emerald-200"
  },
  {
    id: 'basrah_tech',
    nameAr: "العلوم والنيون الأزرق المشع",
    nameEn: "Basrah Tech - Cyber Blue",
    bgClass: "bg-gradient-to-br from-indigo-950 via-slate-950 to-blue-950 text-cyan-50 border-cyan-500/20",
    headerBg: "bg-gradient-to-r from-cyan-600 to-indigo-600 text-white",
    cardClass: "bg-slate-900/90 border border-cyan-500/30 shadow-lg shadow-cyan-500/5",
    titleColor: "text-cyan-400 font-mono",
    paragraphColor: "text-slate-300",
    accentBadge: "bg-cyan-500/10 text-cyan-300 border border-cyan-400/30 text-[10px]",
    pattern: 'tech-grid',
    borderClass: "border-cyan-500/20"
  },
  {
    id: 'stationery_ivory',
    nameAr: "الكلاسيكي المرموق لمخطوطات ابن خلدون",
    nameEn: "Prestigious Ivory Manuscript",
    bgClass: "bg-gradient-to-b from-[#fdfbf7] to-[#f5f1e6] text-amber-950 border-[#e6dcbe]",
    headerBg: "bg-[#8c2d19] text-[#fbf8f3]",
    cardClass: "bg-[#faf6eb] border border-dashed border-[#dcd0a1] shadow-inner",
    titleColor: "text-[#5e1914] font-serif font-black",
    paragraphColor: "text-[#3e2e21]",
    accentBadge: "bg-[#ebdca8]/35 text-[#8c2d19] border border-[#d4be6b] text-[10px]",
    pattern: 'grunge-bracket',
    borderClass: "border-[#dcd0a1]"
  }
];

interface MaterialViewerProps {
  lang: 'en' | 'ar';
  material: StudyMaterial;
  onBack: () => void;
}

export const MaterialViewer: React.FC<MaterialViewerProps> = ({ lang, material, onBack }) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'explanation' | 'points' | 'questions' | 'cards' | 'keywords' | 'notes' | 'sheets'>('summary');
  const [revealedQuestions, setRevealedQuestions] = useState<{ [index: number]: boolean }>({});
  const [flippedCards, setFlippedCards] = useState<{ [index: number]: boolean }>({});

  // Canva Customize States
  const [canvaMode, setCanvaMode] = useState<boolean>(true);
  const [selectedCanvaTheme, setSelectedCanvaTheme] = useState<string>('lavender_pastel');
  const [customTitle, setCustomTitle] = useState<string>('');
  const [customSubtitle, setCustomSubtitle] = useState<string>('');
  const [authorTag, setAuthorTag] = useState<string>(lang === 'ar' ? 'تصميم: م. علي سيف الدين' : 'Designed by: Eng. Ali Saif');
  const [cardLayout, setCardLayout] = useState<'slide' | 'sheet' | 'minimal'>('sheet');
  const [fontSizeClass, setFontSizeClass] = useState<'text-xs' | 'text-sm' | 'text-base'>('text-sm');
  const [isPdfLoading, setIsPdfLoading] = useState<boolean>(false);

  const getLocalized = (key: string) => {
    return translations[key]?.[lang] || key;
  };

  const isRtl = lang === 'ar';

  const toggleQuestion = (idx: number) => {
    setRevealedQuestions(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const toggleCard = (idx: number) => {
    setFlippedCards(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  // Professional PDF Export using high-fidelity html2canvas to support Arabic perfectly
  const handleDownloadPdf = async () => {
    const element = document.getElementById('canva-pdf-print-template');
    if (!element) return;

    setIsPdfLoading(true);

    const originalGetComputedStyle = window.getComputedStyle;

    const oklchToRgb = (l: number, c: number, h: number): [number, number, number] => {
      const hRad = (isNaN(h) ? 0 : h * Math.PI) / 180;
      const L = isNaN(l) ? 0 : l;
      const chroma = isNaN(c) ? 0 : c;
      const compA = chroma * Math.cos(hRad);
      const compB = chroma * Math.sin(hRad);
      
      const l_ = L + 0.3963377774 * compA + 0.2158037573 * compB;
      const m_ = L - 0.1055613458 * compA - 0.0638541728 * compB;
      const s_ = L - 0.0894841775 * compA - 1.2914855480 * compB;
      
      const l3 = Math.pow(Math.max(0, l_), 3);
      const m3 = Math.pow(Math.max(0, m_), 3);
      const s3 = Math.pow(Math.max(0, s_), 3);
      
      const rL = +4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3;
      const gL = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3;
      const bL = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.7076147010 * s3;
      
      const f = (x: number) => {
        return x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055;
      };
      
      const resR = Math.round(Math.min(255, Math.max(0, f(rL) * 255)));
      const resG = Math.round(Math.min(255, Math.max(0, f(gL) * 255)));
      const resB = Math.round(Math.min(255, Math.max(0, f(bL) * 255)));
      
      return [resR, resG, resB];
    };

    const replaceOklchWithRgb = (str: string): string => {
      if (!str || typeof str !== 'string') return str;
      if (!str.includes('oklch')) return str;
      
      return str.replace(/oklch\(([^)]+)\)/g, (match, p1) => {
        try {
          const parts = p1.trim().split(/[\s/]+/);
          const l = parseFloat(parts[0]);
          const c = parseFloat(parts[1]);
          const h = parseFloat(parts[2]);
          const alpha = parts[3] !== undefined ? parseFloat(parts[3]) : 1;
          
          const rgb = oklchToRgb(l, c, h);
          if (alpha < 1) {
            return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha})`;
          } else {
            return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
          }
        } catch (e) {
          return 'rgb(240, 240, 240)';
        }
      });
    };

    // Intercept computed styles to substitute oklch with rgb
    window.getComputedStyle = function (elt, pseudoElt) {
      const actualStyle = originalGetComputedStyle(elt, pseudoElt);
      return new Proxy(actualStyle, {
        get(target, prop) {
          if (prop === 'getPropertyValue') {
            return function(propertyName: string) {
              const val = target.getPropertyValue(propertyName);
              return replaceOklchWithRgb(val);
            };
          }
          
          const value = Reflect.get(target, prop);
          if (typeof value === 'string' && value.includes('oklch')) {
            return replaceOklchWithRgb(value);
          }
          if (typeof value === 'function') {
            return value.bind(target);
          }
          return value;
        }
      });
    };

    try {
      // Temporarily prepare offscreen container in viewport for html2canvas
      element.style.position = 'fixed';
      element.style.left = '50%';
      element.style.top = '50%';
      element.style.transform = 'translate(-50%, -50%)';
      element.style.zIndex = '99999';
      element.style.display = 'block';

      // Let the browser paint the printable canvas DOM structure
      await new Promise((resolve) => setTimeout(resolve, 300));

      const canvas = await html2canvas(element, {
        scale: 2, // 2x density for ultra-sharp high-definition printing
        useCORS: true,
        allowTaint: true,
        backgroundColor: currentTheme.id === 'royal_gold' ? '#0a0a0a' : currentTheme.id === 'basrah_tech' ? '#020617' : currentTheme.id === 'stationery_ivory' ? '#fbf8f3' : '#ffffff',
        logging: false,
      });

      // Restore off-screen hiding states
      element.style.position = 'absolute';
      element.style.left = '-9999px';
      element.style.transform = 'none';
      element.style.display = 'none';

      const imgData = canvas.toDataURL('image/png', 0.95);

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;

      // Scaled height fitting to A4 width (210mm)
      const scaledHeight = (canvasHeight * pdfWidth) / canvasWidth;

      let heightLeft = scaledHeight;
      let yOffset = 0;

      // Draw canvas page block-by-block
      pdf.addImage(imgData, 'PNG', 0, yOffset, pdfWidth, scaledHeight, undefined, 'FAST');
      heightLeft -= pdfHeight;

      while (heightLeft > 0) {
        yOffset -= pdfHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, yOffset, pdfWidth, scaledHeight, undefined, 'FAST');
        heightLeft -= pdfHeight;
      }

      pdf.save(`StudyMind_Canva_${(customTitle || material.title).replace(/\s+/g, '_')}.pdf`);
    } catch (err) {
      console.error("Canva PDF Compilation Error:", err);
    } finally {
      window.getComputedStyle = originalGetComputedStyle;
      setIsPdfLoading(false);
    }
  };

  const currentTheme = CANVA_THEMES.find(t => t.id === selectedCanvaTheme) || CANVA_THEMES[0];
  const finalTitle = customTitle || material.title;
  const finalSubtitle = customSubtitle || material.category;

  const renderCanvaHeader = () => {
    return (
      <div className={`p-6 rounded-t-2xl relative overflow-hidden flex flex-col justify-between min-h-[140px] border-b ${currentTheme.headerBg} ${currentTheme.borderClass}`} id="canva-decorated-header">
        {/* Abstract design elements depending on pattern */}
        {currentTheme.pattern === 'circle' && (
          <>
            <div className="absolute top-[-20px] right-[-20px] w-28 h-28 bg-white/20 rounded-full filter blur-lg pointer-events-none" />
            <div className="absolute bottom-[-30px] left-[10%] w-20 h-20 bg-pink-100/30 rounded-full filter blur-md pointer-events-none" />
          </>
        )}
        {currentTheme.pattern === 'dots' && (
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:14px_14px] pointer-events-none" />
        )}
        {currentTheme.pattern === 'tech-grid' && (
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.25)_1px,transparent_1px)] [background-size:18px_18px] pointer-events-none" />
        )}
        {currentTheme.pattern === 'gold-border' && (
          <div className="absolute inset-2 border-2 border-amber-400/30 pointer-events-none" />
        )}
        {currentTheme.pattern === 'grunge-bracket' && (
          <div className="absolute inset-3 border border-dashed border-[#8c2d19]/25 pointer-events-none" />
        )}

        <div className="flex items-center justify-between mb-2">
          <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${currentTheme.accentBadge}`}>
            ✏️ {finalSubtitle}
          </span>
          <span className="text-[10px] font-mono opacity-80">
            {material.educationLevel.toUpperCase()} LEVEL
          </span>
        </div>

        <div>
          <h1 className="text-lg md:text-xl font-black tracking-tight leading-tight text-white drop-shadow-sm">
            {finalTitle}
          </h1>
          <p className="text-[10px] font-semibold opacity-90 mt-1">
            StudyMind Canva Premium • {material.fileName || "Summary Deck"}
          </p>
        </div>
      </div>
    );
  };

  const renderCanvaFooter = () => {
    return (
      <div className={`p-4 rounded-b-2xl border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] bg-slate-900/15 ${currentTheme.borderClass} opacity-95`} id="canva-decorated-footer">
        <span className="font-bold flex items-center gap-1">
          <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          <span className={currentTheme.id === 'royal_gold' || currentTheme.id === 'basrah_tech' ? 'text-amber-400' : 'text-slate-600'}>{authorTag}</span>
        </span>
        <div className="flex items-center gap-2 font-black">
          <span className="px-2 py-0.5 rounded bg-violet-600/15 text-violet-400 border border-violet-500/20 text-[9px]">Basrah Engineers Union</span>
          <span className={currentTheme.id === 'royal_gold' || currentTheme.id === 'basrah_tech' ? 'text-slate-400' : 'text-slate-500'}>StudyMind Core Framework</span>
        </div>
      </div>
    );
  };

  return (
    <div className={`space-y-6 ${isRtl ? 'rtl text-right' : 'ltr text-left'}`} id="viewer-container">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-700/60 pb-6" id="viewer-action-header">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
          id="back-materials-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'ar' ? "العودة للوحة الرئيسية" : "Back to Courseware"}</span>
        </button>

        <div className="flex items-center gap-2.5 w-full sm:w-auto" id="viewer-header-buttons">
          <button
            onClick={handleDownloadPdf}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition-colors shadow shadow-emerald-500/10 cursor-pointer w-full sm:w-auto"
            id="download-pdf-btn"
          >
            <Download className="w-4.5 h-4.5" />
            <span>{getLocalized("downloadPdf")}</span>
          </button>
        </div>
      </div>

      {/* Main Metadata Banner */}
      <div className="p-6 rounded-2xl border border-slate-700/60 bg-slate-800/40 backdrop-blur-md relative overflow-hidden" id="viewer-meta-banner">
        <div className="absolute top-0 right-0 w-24 h-24 bg-violet-600/5 rounded-full filter blur-xl" />
        <div className="flex items-center gap-3 mb-2" id="viewer-banner-tag">
          <span className="px-2.5 py-1 bg-violet-500/10 border border-violet-500/20 rounded-md text-[10px] font-bold text-violet-400 uppercase tracking-wider">
            {material.category}
          </span>
          <span className="px-2.5 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-md text-[10px] font-bold text-indigo-400">
            {material.educationLevel.toUpperCase()}
          </span>
        </div>
        <h2 className="text-xl md:text-2xl font-extrabold text-white leading-tight" id="viewer-material-title">
          {material.title}
        </h2>
        {material.fileName && (
          <p className="text-xs text-slate-400 mt-1" id="viewer-file-name">
            📁 {lang === 'ar' ? "ملف المصدر: " : "Source file: "} <span className="font-mono text-[11px] text-slate-300">{material.fileName}</span>
          </p>
        )}
      </div>

      {/* Canva Academic Template Designer Panel */}
      <div className="p-5 rounded-2xl border border-violet-500/30 bg-gradient-to-r from-slate-950 to-indigo-950/80 shadow-xl shadow-violet-500/5 relative overflow-hidden" id="canva-design-studio">
        <div className="absolute top-0 right-0 w-32 h-32 bg-violet-600/10 rounded-full filter blur-2xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-gradient-to-tr from-violet-600 to-indigo-600 text-white rounded-xl shadow-md">
              <Palette className="w-5 h-5 animate-spin" style={{ animationDuration: '12s' }} />
            </div>
            <div>
              <h3 className="text-xs font-black text-slate-100 flex items-center gap-1.5 leading-none">
                {lang === 'ar' ? "🎨 استوديو تنسيق قوالب كانفا (Canva)" : "🎨 Canva Summary Presentation Studio"}
                <span className="px-1.5 py-0.5 bg-violet-500/20 text-violet-300 text-[9px] font-bold rounded uppercase tracking-wider">PRO</span>
              </h3>
              <p className="text-[10px] text-slate-400 mt-1">
                {lang === 'ar' ? "حوّل ملخصاتك الأكاديمية وجلساتك إلى تصاميم دراسية فائقة الجمال وجاهزة للطباعة والشرائح فوراً بطابع كانفا" : "Transform summaries into stunning visual study material sheets and visual decks instantly."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="text-xs font-bold text-slate-300">
              {lang === 'ar' ? "تفعيل نمط تنسيق كانفا:" : "Enable Canva Aesthetic Design:"}
            </span>
            <button
              onClick={() => setCanvaMode(!canvaMode)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                canvaMode ? 'bg-violet-600' : 'bg-slate-800 border border-slate-700'
              }`}
              id="canva-mode-toggle"
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  canvaMode ? (isRtl ? 'translate-x-[4px]' : 'translate-x-[22px]') : (isRtl ? 'translate-x-[22px]' : 'translate-x-[4px]')
                }`}
              />
            </button>
          </div>
        </div>

        {canvaMode && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5" id="canva-studio-controls">
            {/* Theme / Palette Selection */}
            <div className="md:col-span-4 space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Sliders className="w-3.5 h-3.5 text-violet-400" />
                {lang === 'ar' ? "اختر قالب كانفا ولون الصفحة:" : "Select Canva Color Palette:"}
              </label>
              <div className="flex flex-col gap-1.5 max-h-[160px] overflow-y-auto pr-1">
                {CANVA_THEMES.map((theme) => {
                  const isSelected = selectedCanvaTheme === theme.id;
                  return (
                    <button
                      key={theme.id}
                      onClick={() => setSelectedCanvaTheme(theme.id)}
                      className={`w-full p-2 rounded-xl border flex items-center justify-between text-right transition-all text-[11px] cursor-pointer ${
                        isSelected 
                          ? 'border-violet-500 bg-violet-500/10 text-white font-bold' 
                          : 'border-slate-800/80 bg-slate-900/50 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                      id={`canva-theme-btn-${theme.id}`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundImage: theme.id === 'stationery_ivory' ? 'linear-gradient(to right, #8c2d19 50%, #faf6eb 50%)' : theme.id === 'basrah_tech' ? 'linear-gradient(to right, #06b6d4 50%, #1e1b4b 50%)' : theme.id === 'royal_gold' ? 'linear-gradient(to right, #d97706 50%, #0a0a0a 50%)' : theme.id === 'coral_mint' ? 'linear-gradient(to right, #10b981 50%, #fef2f2 50%)' : 'linear-gradient(to right, #c084fc 50%, #faf5ff 50%)' }} />
                        <span>{lang === 'ar' ? theme.nameAr : theme.nameEn}</span>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-violet-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Content Inputs */}
            <div className="md:col-span-5 space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Type className="w-3.5 h-3.5 text-violet-400" />
                {lang === 'ar' ? "تخصيص نصوص التصميم والشعار المطبوع:" : "Customize Banner Texts & Labels:"}
              </label>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <span className="text-[9px] text-zinc-500 block">{lang === 'ar' ? "عنوان مخصص للقالب" : "Custom Template Title"}</span>
                  <input
                    type="text"
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    placeholder={material.title}
                    className="w-full px-3 py-1.5 bg-slate-900/80 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-600 focus:outline-none focus:border-violet-500"
                    id="canva-custom-title-input"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] text-zinc-500 block">{lang === 'ar' ? "عنوان فرعي مخصص" : "Custom Template Subtitle"}</span>
                  <input
                    type="text"
                    value={customSubtitle}
                    onChange={(e) => setCustomSubtitle(e.target.value)}
                    placeholder={material.category}
                    className="w-full px-3 py-1.5 bg-slate-900/80 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-600 focus:outline-none focus:border-violet-500"
                    id="canva-custom-sub-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <span className="text-[9px] text-zinc-500 block">{lang === 'ar' ? "توقيع المصمم والأستاذ" : "Author / signature badge"}</span>
                  <input
                    type="text"
                    value={authorTag}
                    onChange={(e) => setAuthorTag(e.target.value)}
                    className="w-full px-3 py-1.5 bg-slate-900/80 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-violet-500"
                    placeholder="م. علي سيف الدين"
                    id="canva-custom-author-input"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] text-zinc-500 block">{lang === 'ar' ? "حجم الخط الأكاديمي" : "Font Sizing Theme"}</span>
                  <div className="flex bg-slate-900/80 p-0.5 rounded-lg border border-slate-800 shrink-0">
                    {[
                      { id: 'text-xs', label: lang === 'ar' ? "صغير" : "Small" },
                      { id: 'text-sm', label: lang === 'ar' ? "مثالي" : "Normal" },
                      { id: 'text-base', label: lang === 'ar' ? "كبير" : "Large" }
                    ].map((sz) => (
                      <button
                        key={sz.id}
                        type="button"
                        onClick={() => setFontSizeClass(sz.id as any)}
                        className={`flex-1 text-[9px] py-1 font-bold rounded-md transition-all cursor-pointer ${
                          fontSizeClass === sz.id 
                            ? 'bg-violet-600 text-white' 
                            : 'text-slate-400 hover:text-white'
                        }`}
                        id={`font-size-btn-${sz.id}`}
                      >
                        {sz.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Layout Options */}
            <div className="md:col-span-3 space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Layout className="w-3.5 h-3.5 text-violet-400" />
                {lang === 'ar' ? "هيكل وتخطيط الورقة:" : "Sheet & Template Layout:"}
              </label>
              <div className="grid grid-cols-1 gap-1.5">
                {[
                  { id: 'sheet', label: lang === 'ar' ? "📄 ورقة دراسية ملونة" : "📄 Multi-Column Sheet" },
                  { id: 'slide', label: lang === 'ar' ? "🖥️ شريحة عرض تقديمية" : "🖥️ Canva Presentation Slide" },
                  { id: 'minimal', label: lang === 'ar' ? "🏷️ بطاقة ملخص مدمجة" : "🏷️ Minimal Study Card" }
                ].map((ly) => (
                  <button
                    key={ly.id}
                    onClick={() => setCardLayout(ly.id as any)}
                    className={`p-2 rounded-xl text-right text-[11px] font-bold border transition-all cursor-pointer flex items-center justify-between ${
                      cardLayout === ly.id
                        ? 'border-violet-500 bg-violet-500/10 text-white'
                        : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                    id={`layout-btn-${ly.id}`}
                  >
                    <span>{ly.label}</span>
                    {cardLayout === ly.id && <Sparkles className="w-3.5 h-3.5 text-violet-400 animate-pulse" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Structured Tab Layout Nav */}
      <div className="border-b border-slate-700/40 overflow-x-auto flex scrollbar-thin" id="viewer-tabs-nav">
        {[
          { id: 'summary', label: getLocalized("summaryTab"), icon: BookOpen },
          { id: 'explanation', label: getLocalized("explanationTab"), icon: Brain },
          { id: 'points', label: getLocalized("keyPointsTab"), icon: CheckSquare },
          { id: 'questions', label: getLocalized("questionsTab"), icon: HelpCircle },
          { id: 'cards', label: getLocalized("flashcardsTab"), icon: Layers },
          { id: 'keywords', label: getLocalized("keywordsTab"), icon: Key },
          { id: 'notes', label: getLocalized("notesTab"), icon: Printer },
          { id: 'sheets', label: getLocalized("revisionTab"), icon: Zap }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-3 shrink-0 text-xs font-semibold border-b-2 transition-all cursor-pointer ${
                isActive
                  ? 'border-violet-500 text-violet-400 bg-violet-500/5'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tabs Contents & Canva Graphic Canvas */}
      <div 
        className={`transition-all duration-300 rounded-3xl overflow-hidden shadow-2xl ${
          canvaMode 
            ? `${currentTheme.bgClass} border-2 ${currentTheme.borderClass}` 
            : 'bg-slate-800/20 border border-slate-700/40 backdrop-blur-sm'
        }`}
        id="viewer-tabs-content"
      >
        {canvaMode && renderCanvaHeader()}

        <div className={`p-6 md:p-8 min-h-[350px] transition-all duration-200 ${fontSizeClass}`}>
          {/* Professional Summary Tab */}
          {activeTab === 'summary' && (
            <div className="space-y-4 max-w-none" id="tab-summary">
              <h3 className={`text-lg font-black border-b pb-2 flex items-center gap-2 ${canvaMode ? `${currentTheme.titleColor} ${currentTheme.borderClass}` : 'text-white border-slate-700/40'}`}>
                📝 {lang === 'ar' ? "ملخص كانفا الأكاديمي المنسق" : "Executive Canva Summary Sheet"}
              </h3>
              <p className={`whitespace-pre-line leading-relaxed ${canvaMode ? currentTheme.paragraphColor : 'text-slate-300'}`} id="summary-text">
                {material.summary}
              </p>
            </div>
          )}

          {/* Explain like a Teacher Tab */}
          {activeTab === 'explanation' && (
            <div className="space-y-5" id="tab-explanation">
              <div className={`p-4 rounded-2xl border flex items-start gap-3 transition-colors ${
                canvaMode 
                  ? `${currentTheme.cardClass} ${currentTheme.borderClass}` 
                  : 'bg-violet-500/10 border-violet-500/20'
              }`} id="explanation-notice">
                <Brain className={`w-5 h-5 shrink-0 mt-0.5 ${canvaMode ? 'text-violet-500' : 'text-violet-400'}`} />
                <div>
                  <h4 className={`text-xs font-black ${canvaMode ? currentTheme.titleColor : 'text-white'}`}>
                    {lang === 'ar' ? "مفهوم الشرح العبقري المتكامل" : "Sought-After Expert Pedagogy Model"}
                  </h4>
                  <p className={`text-[10px] mt-0.5 ${canvaMode ? 'opacity-80 text-slate-700' : 'text-slate-400'}`}>
                    {lang === 'ar'
                      ? "تم تبسيط وصياغة المنهج بأسلوب كانفا لسهولة المذاكرة والفهم التفاعلي."
                      : "Styled with high-impact visual design guidelines to facilitate easy instruction and fast learning."}
                  </p>
                </div>
              </div>
              
              <div className={`p-5 rounded-2xl border ${
                canvaMode 
                  ? `${currentTheme.cardClass} ${currentTheme.borderClass}` 
                  : 'bg-slate-800/30 border-slate-750'
              }`} id="explanation-content">
                <p className={`whitespace-pre-line leading-relaxed ${canvaMode ? currentTheme.paragraphColor : 'text-slate-300'}`}>
                  {material.explanation}
                </p>
              </div>
            </div>
          )}

          {/* Key Points Takeaways */}
          {activeTab === 'points' && (
            <div className="space-y-4" id="tab-points">
              <h3 className={`text-lg font-black border-b pb-2 ${canvaMode ? `${currentTheme.titleColor} ${currentTheme.borderClass}` : 'text-white border-slate-700/40'}`}>
                📌 {lang === 'ar' ? "المفاهيم والنقاط الجوهرية" : "Crucial Canva Fact Sheets"}
              </h3>
              
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="points-list">
                {material.keyPoints.map((pt, i) => (
                  <li 
                    key={i} 
                    className={`flex items-start gap-3.5 p-4 rounded-2xl border transition-all ${
                      canvaMode 
                        ? `${currentTheme.cardClass} ${currentTheme.borderClass} hover:translate-y-[-2px] shadow-sm` 
                        : 'border-slate-700/30 bg-slate-800/30'
                    }`} 
                    id={`point-li-${i}`}
                  >
                    <span className={`flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-black shrink-0 ${
                      canvaMode 
                        ? `${currentTheme.accentBadge} shadow-inner` 
                        : 'bg-violet-600/25 border border-violet-500/45 text-violet-300'
                    }`}>
                      {i + 1}
                    </span>
                    <span className={`text-[12px] leading-relaxed font-semibold ${canvaMode ? currentTheme.paragraphColor : 'text-slate-300'}`}>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Exam Board Q&As */}
          {activeTab === 'questions' && (
            <div className="space-y-4" id="tab-questions">
              <h3 className={`text-lg font-black border-b pb-2 ${canvaMode ? `${currentTheme.titleColor} ${currentTheme.borderClass}` : 'text-white border-slate-700/40'}`}>
                🎯 {lang === 'ar' ? "الأسئلة الامتحانية الفاخرة وإجاباتها" : "Canva High-Yield Practice Exam Board"}
              </h3>
              
              <div className="space-y-4" id="questions-list">
                {material.examQuestions.map((eq, i) => (
                  <div 
                    key={i} 
                    className={`rounded-2xl border overflow-hidden transition-all shadow-sm ${
                      canvaMode 
                        ? `${currentTheme.cardClass} ${currentTheme.borderClass}` 
                        : 'border-slate-755 bg-slate-800/30'
                    }`} 
                    id={`question-block-${i}`}
                  >
                    <div className={`p-4 flex items-start sm:items-center justify-between gap-4 border-b ${
                      canvaMode 
                        ? `${currentTheme.borderClass} bg-black/5` 
                        : 'bg-slate-800/50 border-slate-750'
                    }`}>
                      <span className={`text-xs font-black uppercase shrink-0 ${canvaMode ? currentTheme.titleColor : 'text-violet-400'}`}>Q{i + 1}</span>
                      <p className={`text-xs font-black flex-1 ${canvaMode ? currentTheme.titleColor : 'text-white'}`}>{eq.question}</p>
                      <button
                        onClick={() => toggleQuestion(i)}
                        className={`px-3 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer shadow-sm ${
                          canvaMode
                            ? `${currentTheme.accentBadge} hover:opacity-85`
                            : 'bg-violet-500/10 hover:bg-violet-500/20 text-violet-400 hover:text-white'
                        }`}
                        id={`reveal-q-btn-${i}`}
                      >
                        {revealedQuestions[i] ? (lang === 'ar' ? "إخفاء الجواب" : "Hide Solution") : (lang === 'ar' ? "عرض الجواب" : "Show Solution")}
                      </button>
                    </div>
                    
                    {revealedQuestions[i] && (
                      <div className={`p-4 space-y-2 border-t bg-black/5 ${canvaMode ? currentTheme.borderClass : 'border-slate-800'}`}>
                        <div className="text-[11px] font-black text-emerald-500 flex items-center gap-1">✔️ {lang === 'ar' ? "الإجابة النموذجية الأكاديمية:" : "Model Answer Solutions:"}</div>
                        <p className={`text-[12px] leading-relaxed font-semibold whitespace-pre-line ${canvaMode ? currentTheme.paragraphColor : 'text-slate-300'}`}>{eq.answer}</p>
                        {eq.explanation && (
                          <div className={`mt-3 p-3 rounded-xl border text-[11px] italic font-medium ${
                            canvaMode 
                              ? `${currentTheme.borderClass} bg-yellow-400/5` 
                              : 'bg-slate-800/60 border-slate-750 text-slate-400'
                          }`}>
                            💡 <span className="font-bold">{lang === 'ar' ? "توضيح وحل تفصيلي: " : "Reasoning: "}</span>
                            {eq.explanation}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Flip-capable interactive Flashcards */}
          {activeTab === 'cards' && (
            <div className="space-y-4" id="tab-flashcards">
              <h3 className={`text-lg font-black border-b pb-2 ${canvaMode ? `${currentTheme.titleColor} ${currentTheme.borderClass}` : 'text-white border-slate-700/40'}`}>
                🎴 {lang === 'ar' ? "بطاقات الاستذكار الفعال المصممة بأسلوب كانفا" : "Active Recall Canva Study Cards"}
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6" id="flashcards-grid">
                {material.flashcards.map((card, i) => {
                  const isFlipped = flippedCards[i];
                  return (
                    <div
                      key={i}
                      onClick={() => toggleCard(i)}
                      className="h-48 cursor-pointer group"
                      style={{ perspective: '1000px' }}
                      id={`flashcard-${i}`}
                    >
                      <div
                        className={`relative w-full h-full text-center transition-transform duration-500`}
                        style={{
                          transformStyle: 'preserve-3d',
                          transform: isFlipped ? 'rotateY(180deg)' : 'none'
                        }}
                      >
                        {/* Front Side */}
                        <div
                          className={`absolute w-full h-full border rounded-2xl p-5 flex flex-col justify-between items-center backface-hidden shadow-sm transition-all ${
                            canvaMode 
                              ? `${currentTheme.cardClass} ${currentTheme.borderClass} group-hover:border-violet-400` 
                              : 'bg-slate-800/50 border-slate-700'
                          }`}
                          style={{ backfaceVisibility: 'hidden' }}
                        >
                          <span className={`text-[8px] font-black uppercase tracking-widest ${canvaMode ? 'opacity-80' : 'text-slate-400'}`}>{lang === 'ar' ? "مصطلح أكاديمي" : "Academic term"}</span>
                          <p className={`text-xs font-black leading-normal flex-1 flex items-center ${canvaMode ? currentTheme.titleColor : 'text-white'}`}>{card.front}</p>
                          <span className="text-[9px] text-violet-500 font-bold group-hover:scale-105 transition-transform flex items-center gap-1">🔄 {lang === 'ar' ? "انقر للقلب" : "Click to flip"}</span>
                        </div>

                        {/* Back Side */}
                        <div
                          className={`absolute w-full h-full border rounded-2xl p-5 flex flex-col justify-between items-center transition-all ${
                            canvaMode 
                              ? `${currentTheme.cardClass} border-violet-500 bg-violet-600/5` 
                              : 'bg-slate-900 border-violet-500'
                          }`}
                          style={{
                            backfaceVisibility: 'hidden',
                            transform: 'rotateY(180deg)'
                          }}
                        >
                          <span className="text-[8px] font-black text-rose-500 uppercase tracking-widest">{lang === 'ar' ? "الجواب والتعريف" : "Answer Definition"}</span>
                          <p className={`text-[11px] leading-relaxed font-bold flex-1 overflow-y-auto flex items-center px-1 py-1 scrollbar-none ${canvaMode ? currentTheme.paragraphColor : 'text-slate-300'}`}>{card.back}</p>
                          <span className="text-[9px] text-zinc-400 font-semibold">🔄</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Keywords High-visibility */}
          {activeTab === 'keywords' && (
            <div className="space-y-4" id="tab-keywords">
              <h3 className={`text-lg font-black border-b pb-2 ${canvaMode ? `${currentTheme.titleColor} ${currentTheme.borderClass}` : 'text-white border-slate-700/40'}`}>
                🔑 {lang === 'ar' ? "الكلمات المفتاحية ومحددات الفهم" : "Substantive Academic Canva Keywords"}
              </h3>
              
              <div className="flex flex-wrap gap-3.5" id="keywords-badges">
                {material.keywords.map((kw, i) => (
                  <div
                    key={i}
                    className={`px-4 py-2 rounded-2xl border flex items-center gap-2 transition-all hover:scale-105 ${
                      canvaMode 
                        ? `${currentTheme.cardClass} ${currentTheme.borderClass}` 
                        : 'bg-slate-800 border-slate-700 hover:border-violet-500'
                    }`}
                    id={`keyword-tag-${i}`}
                  >
                    <Key className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span className={`font-mono text-[11px] font-bold ${canvaMode ? currentTheme.titleColor : 'text-slate-200'}`}>{kw}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Structured study notes */}
          {activeTab === 'notes' && (
            <div className="space-y-4" id="tab-study-notes">
              <h3 className={`text-lg font-black border-b pb-2 ${canvaMode ? `${currentTheme.titleColor} ${currentTheme.borderClass}` : 'text-white border-slate-700/40'}`}>
                ⚡ {lang === 'ar' ? "الملاحظات الديجيتال المنسقة" : "High-Resolution Study Slides Notes"}
              </h3>
              <p className={`whitespace-pre-line leading-relaxed font-semibold ${canvaMode ? currentTheme.paragraphColor : 'text-slate-300'}`}>
                {material.studyNotes}
              </p>
            </div>
          )}

          {/* Smart Revision Sheets */}
          {activeTab === 'sheets' && (
            <div className="space-y-4" id="tab-revision">
              <h3 className={`text-lg font-black border-b pb-2 ${canvaMode ? `${currentTheme.titleColor} ${currentTheme.borderClass}` : 'text-white border-slate-700/40'}`}>
                🛠️ {lang === 'ar' ? "ورقة المراجعة والمفكرة السريعة" : "One-Sheet Cheat Sheet Summary Card"}
              </h3>
              <p className={`whitespace-pre-line leading-relaxed font-semibold ${canvaMode ? currentTheme.paragraphColor : 'text-slate-300'}`}>
                {material.revisionSheets}
              </p>
            </div>
          )}
        </div>

        {canvaMode && renderCanvaFooter()}
      </div>

      {/* Loading Overlay */}
      {isPdfLoading && (
        <div className="fixed inset-0 z-[100000] bg-slate-950/85 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-fade-in" id="pdf-loading-overlay">
          <div className="p-5 bg-gradient-to-tr from-violet-600 via-purple-600 to-pink-500 text-white rounded-3xl shadow-2xl shadow-violet-500/20 mb-4 animate-bounce">
            <Palette className="w-10 h-10 animate-spin" style={{ animationDuration: '3s' }} />
          </div>
          <h2 className="text-lg font-black text-white leading-tight">
            {lang === 'ar' ? "🎨 استوديو كانفا المتميز يقوم بالتنسيق..." : "🎨 Canva Presentation Studio Designing..."}
          </h2>
          <p className="text-xs text-slate-400 mt-2 max-w-xs leading-relaxed">
            {lang === 'ar'
              ? "نصنع لك ملخصاً أكاديمياً منسقاً بدقة فائقة وبخطوط واضحة جداً تدعم العربية بنسبة 100%!"
              : "Compiling a beautifully formatted, high-yield academic handout with pixel-perfect font alignments!"}
          </p>
          <div className="mt-4 w-32 h-1 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-violet-500 w-2/3 rounded-full animate-pulse" />
          </div>
        </div>
      )}

      {/* Hidden / Offscreen Canva PDF Compilation Template */}
      <div 
        id="canva-pdf-print-template" 
        className={`hidden text-slate-800 ${currentTheme.bgClass} border-4 ${currentTheme.borderClass}`}
        style={{ 
          width: '800px', 
          display: 'none', 
          position: 'absolute', 
          left: '-9999px', 
          top: '0px' 
        }}
      >
        {/* Cover Page Header Banner */}
        <div className={`p-8 relative overflow-hidden flex flex-col justify-between min-h-[180px] border-b ${currentTheme.headerBg} ${currentTheme.borderClass}`}>
          {currentTheme.pattern === 'circle' && (
            <>
              <div className="absolute top-[-20px] right-[-20px] w-36 h-36 bg-white/20 rounded-full filter blur-xl pointer-events-none" />
              <div className="absolute bottom-[-30px] left-[15%] w-24 h-24 bg-pink-100/30 rounded-full filter blur-md pointer-events-none" />
            </>
          )}
          {currentTheme.pattern === 'dots' && (
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1.5px,transparent_1.5px)] [background-size:14px_14px] pointer-events-none" />
          )}
          {currentTheme.pattern === 'tech-grid' && (
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.25)_1px,transparent_1px)] [background-size:18px_18px] pointer-events-none" />
          )}
          {currentTheme.pattern === 'gold-border' && (
            <div className="absolute inset-2 border-2 border-amber-400/30 pointer-events-none" />
          )}
          {currentTheme.pattern === 'grunge-bracket' && (
            <div className="absolute inset-4 border border-dashed border-[#8c2d19]/25 pointer-events-none" />
          )}

          <div className="flex items-center justify-between mb-4">
            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${currentTheme.accentBadge}`}>
              ✏️ {finalSubtitle}
            </span>
            <span className="text-[11px] font-mono opacity-85 uppercase tracking-wide">
              {material.educationLevel} LEVEL
            </span>
          </div>

          <div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight leading-tight text-white drop-shadow-md">
              {finalTitle}
            </h1>
            <p className="text-[12px] font-bold opacity-90 mt-2">
              StudyMind Canva Premium • Academic Print Pack • {material.fileName || "Summary Edition"}
            </p>
          </div>
        </div>

        {/* Compile All Sections Vertically inside print template */}
        <div className="p-8 space-y-8 text-sm">
          {/* Section 1: Summary */}
          <div className="space-y-3">
            <h3 className={`text-base font-black border-b pb-2 flex items-center gap-2 ${currentTheme.titleColor} ${currentTheme.borderClass}`}>
              📝 {lang === 'ar' ? "الملخص الأكاديمي المنسق" : "Executive Summary"}
            </h3>
            <p className={`whitespace-pre-line leading-relaxed text-xs font-semibold ${currentTheme.paragraphColor}`}>
              {material.summary}
            </p>
          </div>

          {/* Section 2: Teacher Explanation */}
          {material.explanation && (
            <div className="space-y-3">
              <h3 className={`text-base font-black border-b pb-2 flex items-center gap-2 ${currentTheme.titleColor} ${currentTheme.borderClass}`}>
                🧠 {lang === 'ar' ? "نموذج الشرح التفاعلي والشامل" : "Interactive Pedagogical Explanation"}
              </h3>
              <div className={`p-5 rounded-2xl border ${currentTheme.cardClass} ${currentTheme.borderClass}`}>
                <p className={`whitespace-pre-line leading-relaxed text-xs font-semibold ${currentTheme.paragraphColor}`}>
                  {material.explanation}
                </p>
              </div>
            </div>
          )}

          {/* Section 3: Key Points */}
          {material.keyPoints && material.keyPoints.length > 0 && (
            <div className="space-y-4">
              <h3 className={`text-base font-black border-b pb-2 flex items-center gap-2 ${currentTheme.titleColor} ${currentTheme.borderClass}`}>
                📌 {lang === 'ar' ? "النقاط والمفاهيم الجوهرية" : "Crucial Fact Sheets"}
              </h3>
              <ul className="grid grid-cols-2 gap-4">
                {material.keyPoints.map((pt, i) => (
                  <li 
                    key={i} 
                    className={`flex items-start gap-3 p-4 rounded-xl border ${currentTheme.cardClass} ${currentTheme.borderClass}`}
                  >
                    <span className={`flex items-center justify-center w-5.5 h-5.5 rounded-full text-[10px] font-black shrink-0 ${currentTheme.accentBadge}`}>
                      {i + 1}
                    </span>
                    <span className={`text-[11px] leading-relaxed font-bold ${currentTheme.paragraphColor}`}>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Section 4: Practice Exam Board */}
          {material.examQuestions && material.examQuestions.length > 0 && (
            <div className="space-y-4">
              <h3 className={`text-base font-black border-b pb-2 flex items-center gap-2 ${currentTheme.titleColor} ${currentTheme.borderClass}`}>
                🎯 {lang === 'ar' ? "الأسئلة الامتحانية المتوقعة والحلول النموذجية" : "Practice Exam Board"}
              </h3>
              <div className="space-y-3">
                {material.examQuestions.map((eq, i) => (
                  <div 
                    key={i} 
                    className={`rounded-xl border p-4 ${currentTheme.cardClass} ${currentTheme.borderClass}`}
                  >
                    <div className="flex items-center justify-between gap-4 mb-2 border-b pb-2" style={{ borderColor: 'inherit' }}>
                      <span className={`text-xs font-black ${currentTheme.titleColor}`}>Q{i + 1}</span>
                      <p className={`text-xs font-black flex-1 ${currentTheme.titleColor}`}>{eq.question}</p>
                    </div>
                    <div className="space-y-2 mt-2">
                      <div className="text-[10px] font-black text-emerald-600 flex items-center gap-1">✔️ {lang === 'ar' ? "الإجابة النموذجية:" : "Model Answer Solutions:"}</div>
                      <p className={`text-xs leading-relaxed font-semibold whitespace-pre-line ${currentTheme.paragraphColor}`}>{eq.answer}</p>
                      {eq.explanation && (
                        <div className={`mt-2 p-2 rounded bg-yellow-400/5 text-[10px] italic font-medium`}>
                          💡 <span className="font-bold">{lang === 'ar' ? "شرح وتوضيح: " : "Reasoning: "}</span>
                          {eq.explanation}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section 5: Keywords */}
          {material.keywords && material.keywords.length > 0 && (
            <div className="space-y-3">
              <h3 className={`text-base font-black border-b pb-2 flex items-center gap-2 ${currentTheme.titleColor} ${currentTheme.borderClass}`}>
                🔑 {lang === 'ar' ? "الكلمات المفتاحية ومحددات الفهم" : "Academic Vocabulary Keywords"}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {material.keywords.map((kw, i) => (
                  <div 
                    key={i} 
                    className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 ${currentTheme.cardClass} ${currentTheme.borderClass}`}
                  >
                    <Key className="w-3 h-3 text-amber-500 shrink-0" />
                    <span className={`font-mono text-[10px] font-bold ${currentTheme.titleColor}`}>{kw}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section 6: Study Notes */}
          {material.studyNotes && (
            <div className="space-y-3">
              <h3 className={`text-base font-black border-b pb-2 flex items-center gap-2 ${currentTheme.titleColor} ${currentTheme.borderClass}`}>
                ⚡ {lang === 'ar' ? "الملاحظات الديجيتال المنسقة" : "Syllabus Study Notes"}
              </h3>
              <p className={`whitespace-pre-line leading-relaxed font-semibold text-xs ${currentTheme.paragraphColor}`}>
                {material.studyNotes}
              </p>
            </div>
          )}

          {/* Section 7: Revision Sheet */}
          {material.revisionSheets && (
            <div className="space-y-3">
              <h3 className={`text-base font-black border-b pb-2 flex items-center gap-2 ${currentTheme.titleColor} ${currentTheme.borderClass}`}>
                🛠️ {lang === 'ar' ? "ورقة المراجعة والمفكرة السريعة" : "One-Sheet Cheat Sheet Summary"}
              </h3>
              <p className={`whitespace-pre-line leading-relaxed font-semibold text-xs ${currentTheme.paragraphColor}`}>
                {material.revisionSheets}
              </p>
            </div>
          )}
        </div>

        {/* Footer Signature Block */}
        <div className={`p-6 border-t flex flex-row items-center justify-between text-[10px] bg-slate-900/10 ${currentTheme.borderClass} opacity-95`}>
          <span className="font-bold flex items-center gap-1 text-slate-700">
            <Award className="w-4 h-4 text-amber-500 shrink-0" />
            <span>{authorTag}</span>
          </span>
          <div className="flex items-center gap-2 font-black text-slate-600">
            <span className="px-2 py-0.5 rounded bg-violet-600/15 text-violet-600 border border-violet-500/10 text-[9px]">Basrah Engineers Union</span>
            <span>StudyMind Core Framework</span>
          </div>
        </div>
      </div>
    </div>
  );
};
