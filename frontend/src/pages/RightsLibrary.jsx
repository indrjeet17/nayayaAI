import React, { useState } from 'react';
import { useNotification } from '../context/NotificationContext';
import { 
  FiSearch, FiBookOpen, FiBookmark, FiShare2, 
  FiArrowRight, FiInfo, FiTwitter, FiMessageCircle, FiMail 
} from 'react-icons/fi';
import Card, { CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import * as mockDb from '../utils/mockData';

export const RightsLibrary = () => {
  const { showToast } = useNotification();
  const [articles, setArticles] = useState(mockDb.mockArticles);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  
  // Modal State
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [shareArticle, setShareArticle] = useState(null);

  const categories = [
    'All',
    'Family Law',
    'Consumer Rights',
    'Cyber Laws',
    'Property Law',
    'Labour Law',
  ];

  const handleToggleBookmark = (id) => {
    setArticles((prev) =>
      prev.map((a) => {
        if (a.id === id) {
          const newState = !a.bookmarked;
          showToast(
            newState ? 'Article bookmarked to account' : 'Article bookmark removed',
            'success'
          );
          return { ...a, bookmarked: newState };
        }
        return a;
      })
    );
  };

  const handleShare = (article, platform) => {
    showToast(`Shared "${article.title}" via ${platform}`, 'success');
    setShareArticle(null);
  };

  const filteredArticles = articles.filter((a) => {
    const matchesSearch = 
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.summary.toLowerCase().includes(search.toLowerCase());
      
    const matchesCategory = 
      activeCategory === 'All' || 
      a.category.toLowerCase() === activeCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 select-none">
      
      {/* Search and Categories Header */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search Bar */}
        <div className="relative w-full md:max-w-md">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search rights, acts, amendments... (e.g. Property rights)"
            className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white outline-none focus:border-primary transition-colors"
          />
        </div>

        {/* Categories Pills Carousel */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1.5 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors border ${
                activeCategory === cat
                  ? 'bg-primary border-primary text-white'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 hover:border-slate-350 dark:hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Articles */}
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((art) => (
            <Card key={art.id} hoverEffect className="flex flex-col justify-between h-full bg-white dark:bg-slate-900 border-slate-200/60 dark:border-slate-800/60">
              <div>
                {/* Category tag & bookmark */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-0.5 rounded-md bg-primary/10 text-primary dark:bg-primary/20 dark:text-blue-300 text-[10px] font-bold">
                    {art.category}
                  </span>
                  <button
                    onClick={() => handleToggleBookmark(art.id)}
                    className={`p-1.5 rounded-lg border transition-colors ${
                      art.bookmarked
                        ? 'bg-amber-500/10 border-amber-500/20 text-amber-500'
                        : 'border-slate-100 dark:border-slate-800 text-slate-450 hover:bg-slate-50 dark:hover:bg-slate-850'
                    }`}
                  >
                    <FiBookmark className="h-4 w-4" />
                  </button>
                </div>

                <h3 className="text-base font-bold text-slate-950 dark:text-white leading-snug">
                  {art.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                  {art.summary}
                </p>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                <button
                  onClick={() => setSelectedArticle(art)}
                  className="inline-flex items-center text-xs font-bold text-primary hover:gap-1.5 transition-all"
                >
                  <span>Read Article</span>
                  <FiArrowRight className="ml-1 h-4 w-4" />
                </button>
                <button
                  onClick={() => setShareArticle(art)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-850 transition-colors"
                  title="Share"
                >
                  <FiShare2 className="h-4 w-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border border-dashed border-slate-200 dark:border-slate-850 rounded-3xl bg-slate-50/20 dark:bg-slate-900/10 max-w-lg mx-auto">
          <FiBookOpen className="h-10 w-10 text-slate-400 mx-auto mb-3 animate-pulse" />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-200">No articles found</h3>
          <p className="text-xs text-slate-500 mt-1">Try refining your search terms or selecting another category.</p>
        </div>
      )}

      {/* Article Read More Modal */}
      <Modal
        isOpen={!!selectedArticle}
        onClose={() => setSelectedArticle(null)}
        title={selectedArticle?.title}
        size="lg"
      >
        {selectedArticle && (
          <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-primary/10 text-primary dark:bg-primary/20 dark:text-blue-300 text-[10px] font-bold">
                {selectedArticle.category}
              </span>
              <span className="text-xxs text-slate-400 font-medium">Statutory Guide</span>
            </div>
            
            <div className="p-4 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 rounded-2xl flex gap-3 text-slate-500">
              <FiInfo className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <p className="text-xxs leading-relaxed font-sans">
                <strong>Executive Summary:</strong> {selectedArticle.summary}
              </p>
            </div>

            <p className="whitespace-pre-line leading-relaxed font-sans text-slate-700 dark:text-slate-350">
              {selectedArticle.content}
            </p>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-750 flex items-center justify-between">
              <button
                onClick={() => handleToggleBookmark(selectedArticle.id)}
                className="flex items-center gap-1.5 text-xs text-slate-550 dark:text-slate-450 hover:text-primary transition-colors font-medium"
              >
                <FiBookmark className="h-4 w-4" />
                <span>{selectedArticle.bookmarked ? 'Remove Bookmark' : 'Bookmark Article'}</span>
              </button>
              <Button size="sm" onClick={() => setSelectedArticle(null)}>
                Close Guide
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Share Social Links Drawer-Modal */}
      <Modal
        isOpen={!!shareArticle}
        onClose={() => setShareArticle(null)}
        title="Share Article Link"
        size="sm"
      >
        {shareArticle && (
          <div className="space-y-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Share "{shareArticle.title}" with friends or family:</p>
            
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => handleShare(shareArticle, 'Twitter')}
                className="flex flex-col items-center justify-center p-3 rounded-2xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-300 text-xxs font-bold transition-all focus:outline-none"
              >
                <FiTwitter className="h-5 w-5 text-blue-400 mb-1" />
                <span>Twitter</span>
              </button>

              <button
                onClick={() => handleShare(shareArticle, 'WhatsApp')}
                className="flex flex-col items-center justify-center p-3 rounded-2xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-300 text-xxs font-bold transition-all focus:outline-none"
              >
                <FiMessageCircle className="h-5 w-5 text-green-500 mb-1" />
                <span>WhatsApp</span>
              </button>

              <button
                onClick={() => handleShare(shareArticle, 'Email')}
                className="flex flex-col items-center justify-center p-3 rounded-2xl border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-300 text-xxs font-bold transition-all focus:outline-none"
              >
                <FiMail className="h-5 w-5 text-primary mb-1" />
                <span>Email Link</span>
              </button>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};

export default RightsLibrary;
