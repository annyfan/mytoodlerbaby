
import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, BookOpen, Wand2, RefreshCcw } from 'lucide-react';
import { PAGES, BOOK_TITLE, SUBTITLE, LANGUAGES_HEADER } from './constants';
import { generateIllustration } from './services/geminiService';
import LanguageCard from './components/LanguageCard';

const App: React.FC = () => {
  const [pageIndex, setPageIndex] = useState<number>(-1); // -1 is the cover
  const [images, setImages] = useState<Record<number, string>>({});
  const [loading, setLoading] = useState<boolean>(false);

  const currentPage = pageIndex >= 0 ? PAGES[pageIndex] : null;

  const handleGenerate = async () => {
    if (!currentPage) return;
    setLoading(true);
    const imgUrl = await generateIllustration(currentPage.prompt);
    if (imgUrl) {
      setImages(prev => ({ ...prev, [pageIndex]: imgUrl }));
    }
    setLoading(false);
  };

  // Auto-generate if missing when browsing (optional, but good for UX)
  useEffect(() => {
    if (pageIndex >= 0 && !images[pageIndex] && !loading) {
       // We can auto-generate or wait for user click. 
       // For a "premium" feel, let's auto-generate the first view.
       handleGenerate();
    }
  }, [pageIndex]);

  const goToNext = () => {
    if (pageIndex < PAGES.length - 1) setPageIndex(pageIndex + 1);
  };

  const goToPrev = () => {
    if (pageIndex > -1) setPageIndex(pageIndex - 1);
  };

  const renderCover = () => (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center p-8 space-y-6">
      <div className="w-48 h-48 bg-yellow-100 rounded-full flex items-center justify-center shadow-inner">
        <BookOpen size={80} className="text-yellow-600" />
      </div>
      <div>
        <h1 className="text-5xl font-black text-amber-900 mb-2">{BOOK_TITLE}</h1>
        <p className="text-lg text-amber-800 font-medium">{SUBTITLE}</p>
        <p className="text-sm text-amber-700/60 mt-4 tracking-[0.2em] font-bold">{LANGUAGES_HEADER}</p>
      </div>
      <button 
        onClick={() => setPageIndex(0)}
        className="mt-8 px-10 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-full text-2xl font-bold shadow-lg transform transition active:scale-95 flex items-center gap-3"
      >
        Start Reading <ChevronRight size={32} />
      </button>
      <div className="mt-12 max-w-md text-sm text-amber-800/50 bg-amber-50 p-4 rounded-xl italic">
        "Designed for toddler families in Quebec to bridge the gap between home and daycare."
      </div>
    </div>
  );

  const renderPage = () => {
    if (!currentPage) return null;

    return (
      <div className="flex flex-col lg:flex-row gap-8 items-start animate-in fade-in duration-500">
        {/* Illustration Section */}
        <div className="w-full lg:w-1/2 space-y-4">
          <div className="relative aspect-[4/3] bg-white rounded-3xl overflow-hidden shadow-xl border-4 border-white">
            {images[pageIndex] ? (
              <img 
                src={images[pageIndex]} 
                alt={currentPage.english} 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gray-50 text-gray-400 p-8 text-center">
                {loading ? (
                  <div className="space-y-4 flex flex-col items-center">
                    <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="font-medium">Creating your toddler's illustration...</p>
                  </div>
                ) : (
                  <>
                    <Wand2 size={48} className="mb-4 opacity-20" />
                    <p>No illustration yet.</p>
                  </>
                )}
              </div>
            )}
            
            {/* Action overlay for generating/refreshing */}
            {!loading && (
              <button 
                onClick={handleGenerate}
                className="absolute bottom-4 right-4 p-2 bg-white/80 backdrop-blur hover:bg-white rounded-full shadow-md text-orange-600 transition-transform active:scale-90"
                title="Regenerate Image"
              >
                <RefreshCcw size={20} />
              </button>
            )}
          </div>
          
          <div className="flex justify-between items-center px-2">
             <span className="text-sm font-bold text-amber-800/40 uppercase tracking-widest">{currentPage.partTitle}</span>
             <span className="text-sm font-bold text-amber-800/40">PAGE {currentPage.pageNumber} / {PAGES.length}</span>
          </div>
        </div>

        {/* Text Section */}
        <div className="w-full lg:w-1/2 space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <LanguageCard 
              label="中文" 
              text={currentPage.chinese} 
              subtext={currentPage.pinyin} 
              voice="Kore"
              bgColor="bg-red-50"
              textColor="text-red-900"
            />
            <LanguageCard 
              label="Français" 
              text={currentPage.french} 
              voice="Puck"
              bgColor="bg-blue-50"
              textColor="text-blue-900"
            />
            <LanguageCard 
              label="English" 
              text={currentPage.english} 
              voice="Zephyr"
              bgColor="bg-green-50"
              textColor="text-green-900"
            />
          </div>

          {/* Navigation Controls */}
          <div className="pt-6 flex items-center justify-between">
            <button 
              onClick={goToPrev}
              disabled={pageIndex === -1}
              className="p-4 bg-white hover:bg-amber-50 disabled:opacity-30 rounded-2xl shadow-sm text-amber-900 transition active:scale-90 flex items-center gap-2 font-bold"
            >
              <ChevronLeft size={24} /> Prev
            </button>
            
            {pageIndex === -1 ? null : (
              <button 
                onClick={() => setPageIndex(-1)}
                className="p-4 bg-amber-100 hover:bg-amber-200 rounded-2xl shadow-sm text-amber-900 transition active:scale-90 font-bold"
              >
                Cover
              </button>
            )}

            <button 
              onClick={goToNext}
              disabled={pageIndex === PAGES.length - 1}
              className="p-4 bg-orange-500 hover:bg-orange-600 disabled:opacity-30 rounded-2xl shadow-md text-white transition active:scale-90 flex items-center gap-2 font-bold"
            >
              Next <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#fdf6e3] text-amber-950 flex flex-col">
      {/* Header Bar */}
      <header className="p-4 border-b border-amber-100 bg-white/50 backdrop-blur-sm sticky top-0 z-10 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-orange-500 p-2 rounded-lg">
            <BookOpen size={24} className="text-white" />
          </div>
          <div>
            <h2 className="font-black text-xl leading-none">Mon Petit CPE</h2>
            <p className="text-[10px] uppercase tracking-tighter font-bold text-amber-800/60">Multilingual Daycare Companion</p>
          </div>
        </div>
        <div className="text-xs font-bold text-amber-800/40 bg-amber-50 px-3 py-1 rounded-full">
          GARDERIE READY 🇨🇦
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full p-4 md:p-8">
        {pageIndex === -1 ? renderCover() : renderPage()}
      </main>

      <footer className="p-6 text-center text-xs text-amber-800/40 border-t border-amber-100 mt-auto">
        &copy; 2024 Mon Petit CPE &bull; Helping little learners thrive in Quebec &bull; Powered by Gemini AI
      </footer>
    </div>
  );
};

export default App;
