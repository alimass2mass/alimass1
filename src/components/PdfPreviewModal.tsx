import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Download, FileText, Loader2 } from 'lucide-react';

interface PdfPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  base64Data: string | null;
  fileName: string | null;
  lang: 'ar' | 'en';
}

const modalTranslations = {
  title: {
    en: "PDF Document Preview",
    ar: "معاينة مستند PDF"
  },
  openNewTab: {
    en: "Open in Full Screen",
    ar: "عرض بملء الشاشة"
  },
  download: {
    en: "Download PDF",
    ar: "تنزيل الملف"
  },
  close: {
    en: "Close Preview",
    ar: "إغلاق المعاينة"
  },
  fallbackMessage: {
    en: "If the PDF is not displaying, use the button below to preview or download it directly.",
    ar: "إذا لم يظهر مستند الـ PDF تلقائياً، يمكنك فتحه في نافذة مخصصة أو تنزيله مباشرة."
  },
  preparing: {
    en: "Preparing document viewer...",
    ar: "جاري تهيئة قارئ المستندات..."
  },
  sizeWarning: {
    en: "Large PDFs may take a moment to render in your browser.",
    ar: "قد تستغرق الملفات الكبيرة بضع ثوانٍ ليتم عرضها بالكامل."
  }
};

export const PdfPreviewModal: React.FC<PdfPreviewModalProps> = ({
  isOpen,
  onClose,
  base64Data,
  fileName,
  lang
}) => {
  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  const t = (key: keyof typeof modalTranslations) => {
    return modalTranslations[key][lang] || modalTranslations[key]['en'];
  };

  const isRtl = lang === 'ar';

  useEffect(() => {
    if (!isOpen || !base64Data) {
      setObjectUrl(null);
      setIsReady(false);
      return;
    }

    setIsReady(false);
    let url: string | null = null;
    try {
      // Decode Base64 string into raw binary data
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/pdf' });
      
      // Create a localized URL representation 
      url = URL.createObjectURL(blob);
      setObjectUrl(url);
      
      // Artificial delay for smooth transition loading state
      const timer = setTimeout(() => {
        setIsReady(true);
      }, 500);

      return () => {
        clearTimeout(timer);
        if (url) {
          URL.revokeObjectURL(url);
        }
      };
    } catch (e) {
      console.error("Error creating Object URL for PDF:", e);
      setIsReady(true);
    }
  }, [isOpen, base64Data]);

  const handleDownload = () => {
    if (!objectUrl) return;
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = fileName || "study_material.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOpenExternal = () => {
    if (!objectUrl) return;
    window.open(objectUrl, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6" id="pdf-preview-root">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/85 backdrop-blur-md cursor-pointer"
            id="pdf-preview-backdrop"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative w-full max-w-5xl h-[85vh] sm:h-[88vh] md:h-[90vh] bg-slate-900 border border-slate-800/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-10"
            id="pdf-preview-card"
          >
            {/* Header */}
            <div 
              className={`p-4 border-b border-slate-800 bg-slate-900/90 flex items-center justify-between gap-4 select-none ${
                isRtl ? 'flex-row-reverse' : ''
              }`}
              id="pdf-preview-header"
            >
              <div className={`flex items-center gap-2.5 min-w-0 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
                <div className="p-2 bg-rose-500/10 text-rose-400 rounded-lg shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-extrabold text-white truncate max-w-[280px] sm:max-w-md md:max-w-lg lg:max-w-xl">
                    {fileName || t('title')}
                  </h3>
                  <p className="text-[10px] text-slate-400 font-medium">
                    {t('title')}
                  </p>
                </div>
              </div>

              {/* Close & Action Buttons */}
              <div className={`flex items-center gap-1.5 shrink-0 ${isRtl ? 'flex-row-reverse' : ''}`}>
                {objectUrl && (
                  <>
                    <button
                      onClick={handleOpenExternal}
                      title={t('openNewTab')}
                      className="p-2 text-slate-400 hover:text-white hover:bg-slate-800/80 rounded-xl transition-all cursor-pointer flex items-center justify-center"
                      id="pdf-preview-open-btn"
                    >
                      <ExternalLink className="w-4.5 h-4.5" />
                    </button>
                    <button
                      onClick={handleDownload}
                      title={t('download')}
                      className="p-2 text-slate-400 hover:text-white hover:bg-slate-800/80 rounded-xl transition-all cursor-pointer flex items-center justify-center"
                      id="pdf-preview-download-btn"
                    >
                      <Download className="w-4.5 h-4.5" />
                    </button>
                  </>
                )}
                
                <div className="w-[1px] h-6 bg-slate-800 mx-1 shrink-0" />
                
                <button
                  onClick={onClose}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-800/80 rounded-xl transition-all cursor-pointer flex items-center justify-center"
                  id="pdf-preview-close-btn"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 bg-slate-950 p-2 sm:p-4 flex flex-col relative" id="pdf-preview-content">
              {!isReady || !objectUrl ? (
                // Loading Spinner / Beautiful waiting screen
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/90 z-20 space-y-4">
                  <div className="relative flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full border-2 border-violet-500/10 border-t-violet-500 animate-spin" />
                    <Loader2 className="w-6 h-6 text-violet-400 animate-pulse absolute" />
                  </div>
                  <div className="text-center space-y-1">
                    <p className="text-xs font-bold text-slate-300">
                      {t('preparing')}
                    </p>
                    <p className="text-[10px] text-slate-500 max-w-xs px-4 mx-auto leading-relaxed">
                      {t('sizeWarning')}
                    </p>
                  </div>
                </div>
              ) : null}

              {/* PDF Renderer Iframe */}
              {objectUrl ? (
                <div className="flex-1 w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-850/60 relative">
                  <iframe
                    src={`${objectUrl}#toolbar=1&navpanes=0`}
                    className="w-full h-full border-none rounded-xl"
                    title={fileName || "PDF Viewer"}
                    id="pdf-iframe-element"
                  />
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-3">
                  <div className="text-4xl">⚠️</div>
                  <p className="text-xs font-bold text-slate-400 max-w-sm">
                    {lang === 'ar' ? 'فشل إعداد رابط الملف للمعاينة.' : 'Failed to instantiate preview link parameters.'}
                  </p>
                </div>
              )}

              {/* Informational Footer Line */}
              <div className="pt-2 text-center">
                <p className="text-[10px] text-slate-500">
                  {t('fallbackMessage')}
                </p>
                <div className="mt-2 flex items-center justify-center gap-3">
                  <button
                    onClick={handleOpenExternal}
                    className="text-[11px] font-bold text-violet-400 hover:text-violet-300 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{t('openNewTab')}</span>
                  </button>
                  <span className="text-slate-800 text-[10px]">•</span>
                  <button
                    onClick={handleDownload}
                    className="text-[11px] font-bold text-rose-400 hover:text-rose-300 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t('download')}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
