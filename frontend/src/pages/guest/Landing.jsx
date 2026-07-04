import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMessageSquare, FiFileText, FiCamera, FiBookOpen, 
  FiArrowRight, FiCheckCircle, FiUsers, FiClock, FiMapPin, 
  FiSearch, FiLock, FiX, FiHelpCircle, FiSend, FiUserPlus, FiLogIn 
} from 'react-icons/fi';
import Button from '../../components/ui/Button';
import Card, { CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Accordion from '../../components/ui/Accordion';
import * as mockDb from '../../utils/mockData';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import { FiSun, FiMoon } from 'react-icons/fi';

export const GuestLanding = () => {
  const { showToast } = useNotification();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  // State for AI assistant floating chat
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'ai', text: 'Hello! I am your NyayaAI helper. Ask me any basic legal question for free!' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [freeQuestionsCount, setFreeQuestionsCount] = useState(0);

  // State for Document Generator
  const [docType, setDocType] = useState('rti'); // 'rti' | 'rent'
  const [docDetails, setDocDetails] = useState({ name: '', details: '' });
  const [hasGeneratedFreeDoc, setHasGeneratedFreeDoc] = useState(false);
  const [premiumModalOpen, setPremiumModalOpen] = useState(false);

  // State for Nearby services
  const [nearbyFilter, setNearbyFilter] = useState('all');
  const [nearbySearch, setNearbySearch] = useState('');

  // Floating AI send handler
  const handleSendMessage = () => {
    if (!inputVal.trim()) return;

    if (freeQuestionsCount >= 3) {
      setPremiumModalOpen(true);
      showToast('Free questions limit reached! Please register.', 'danger');
      return;
    }

    const userMsg = { sender: 'user', text: inputVal };
    setChatMessages(prev => [...prev, userMsg]);
    setInputVal('');
    setFreeQuestionsCount(prev => prev + 1);

    // Simulate AI response
    setTimeout(() => {
      let aiText = "As a guest, I can share that under general legal frameworks, you have specific rights. To get details linked to actual IPC or Civil codes, please sign up for a full account.";
      if (inputVal.toLowerCase().includes('tenant') || inputVal.toLowerCase().includes('rent')) {
        aiText = "For tenancy issues: Rent Control Acts outline that eviction requires written notice. To generate a tenant notice, check out our generator below.";
      } else if (inputVal.toLowerCase().includes('fir') || inputVal.toLowerCase().includes('police')) {
        aiText = "Under Section 154 of CrPC, police are required to record a FIR for cognizable offenses. If refused, write to the Superintendent of Police.";
      }
      setChatMessages(prev => [...prev, { sender: 'ai', text: aiText }]);
    }, 1000);
  };

  // Generate free doc handler
  const handleGenerateFreeDoc = (e) => {
    e.preventDefault();
    if (!docDetails.name.trim() || !docDetails.details.trim()) {
      showToast('Please fill out all fields first', 'warning');
      return;
    }

    if (hasGeneratedFreeDoc) {
      setPremiumModalOpen(true);
      showToast('You have already generated your 1 free draft. Register for unlimited access!', 'info');
      return;
    }

    setHasGeneratedFreeDoc(true);
    showToast('Document draft generated successfully!', 'success');
  };

  const handleNavClick = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredServices = mockDb.mockNearbyServices.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(nearbySearch.toLowerCase()) || 
                          s.address.toLowerCase().includes(nearbySearch.toLowerCase());
    const matchesType = nearbyFilter === 'all' || s.type === nearbyFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col font-sans select-none transition-colors duration-300">
      
      {/* Top Header / Navbar */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/75 dark:bg-slate-900/75 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <span className="h-9 w-9 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-lg shadow-md shadow-primary/20">
                Δ
              </span>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white font-sans">
                Nyaya<span className="text-gradient">AI</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
              <button onClick={() => handleNavClick('doc-gen')} className="text-slate-650 dark:text-slate-350 hover:text-primary dark:hover:text-white transition-colors">Free Generator</button>
              <button onClick={() => handleNavClick('rights')} className="text-slate-650 dark:text-slate-350 hover:text-primary dark:hover:text-white transition-colors">Rights</button>
              <button onClick={() => handleNavClick('nearby')} className="text-slate-650 dark:text-slate-350 hover:text-primary dark:hover:text-white transition-colors">Nearby Aid</button>
              <button onClick={() => handleNavClick('faqs')} className="text-slate-650 dark:text-slate-350 hover:text-primary dark:hover:text-white transition-colors">FAQs</button>
            </nav>

            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-all focus:outline-none"
              >
                {theme === 'dark' ? <FiSun className="h-5 w-5" /> : <FiMoon className="h-5 w-5" />}
              </button>
              <Link to="/login" className="px-4 py-2 text-xs font-bold rounded-xl text-slate-600 dark:text-slate-350 hover:text-slate-900 dark:hover:text-white transition-colors flex items-center gap-1.5">
                <FiLogIn className="h-4 w-4" /> Sign In
              </Link>
              <Link to="/signup" className="px-4 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-primary to-secondary text-white hover:opacity-95 shadow-md shadow-primary/15 transition-all flex items-center gap-1.5">
                <FiUserPlus className="h-4 w-4" /> Get Premium
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-28 pb-16 px-4 max-w-6xl mx-auto text-center space-y-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-primary/10 text-primary border border-primary/20 select-none uppercase tracking-wider">
          Free Guest Access
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white font-sans max-w-3xl mx-auto leading-tight">
          Democratizing Justice Through <span className="text-gradient">Legal AI</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-550 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
          Simplify legal jargon, search citizen rights databases, find nearby legal clinics, or draft a complaint form instantly.
        </p>
        <div className="flex items-center justify-center gap-4 pt-4">
          <Button onClick={() => handleNavClick('doc-gen')} icon={FiFileText}>
            Draft 1 Free Document
          </Button>
          <button onClick={() => setChatOpen(true)} className="px-4.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-xs font-bold transition-all flex items-center gap-2">
            <FiMessageSquare className="h-4 w-4 text-primary animate-pulse" /> Ask Legal AI
          </button>
        </div>
      </section>

      {/* Floating Premium Callout Banner */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-3 px-4 text-center text-xs font-bold shadow-md">
        🎁 Guest Mode Active: You get 1 Free Document Draft + 3 Free AI Chat Questions. 
        <Link to="/signup" className="underline ml-1.5 hover:text-white/80">Upgrade to Unlimited Premium Features & Advocate Consultations →</Link>
      </div>

      {/* One Free Document Generator Section */}
      <section id="doc-gen" className="py-16 px-4 max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Free Document Generator</h2>
          <p className="text-xs text-slate-400">Fill details below to draft your first regulatory form or notification letter.</p>
        </div>

        <Card className="p-6 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800">
          <div className="flex border-b border-slate-100 dark:border-slate-800 pb-3 mb-6 gap-4">
            <button 
              onClick={() => { setDocType('rti'); setDocDetails({ name: '', details: '' }); }}
              className={`pb-2.5 text-xs font-bold transition-all border-b-2 px-2 ${docType === 'rti' ? 'border-primary text-primary' : 'border-transparent text-slate-400'}`}
            >
              Right To Information (RTI)
            </button>
            <button 
              onClick={() => { setDocType('rent'); setDocDetails({ name: '', details: '' }); }}
              className={`pb-2.5 text-xs font-bold transition-all border-b-2 px-2 ${docType === 'rent' ? 'border-primary text-primary' : 'border-transparent text-slate-400'}`}
            >
              Tenancy Default Notice
            </button>
          </div>

          <form onSubmit={handleGenerateFreeDoc} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-450 mb-1.5">Your Full Name</label>
              <input 
                type="text" 
                value={docDetails.name}
                onChange={(e) => setDocDetails({ ...docDetails, name: e.target.value })}
                placeholder="Aarav Patel"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs focus:border-primary outline-none text-slate-850 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-450 mb-1.5">
                {docType === 'rti' ? 'Details of Information Requested (e.g. municipal fund allocation)' : 'Details of Tenancy Dispute (e.g. non-payment of rent for 2 months)'}
              </label>
              <textarea 
                value={docDetails.details}
                onChange={(e) => setDocDetails({ ...docDetails, details: e.target.value })}
                rows={3}
                placeholder="Please write background details..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs focus:border-primary outline-none text-slate-850 dark:text-slate-100"
              />
            </div>

            <Button type="submit" className="w-full text-xs py-2.5" disabled={hasGeneratedFreeDoc && !premiumModalOpen}>
              {hasGeneratedFreeDoc ? '✓ Draft Created (Preview Available)' : 'Generate My Free Draft'}
            </Button>
          </form>

          {hasGeneratedFreeDoc && (
            <div className="mt-6 p-4 rounded-xl border border-dashed border-teal-200 dark:border-teal-900 bg-teal-50/20 dark:bg-teal-950/10 space-y-4">
              <h4 className="text-xs font-bold text-teal-700 dark:text-teal-400 flex items-center gap-1.5">
                <FiCheckCircle className="h-4 w-4" /> AI Generated Draft Outline
              </h4>
              <div className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed space-y-2 select-text font-serif bg-white dark:bg-slate-950 p-4 border rounded-lg">
                <p><strong>TO:</strong> Public Information Officer / Landlord Representative</p>
                <p><strong>FROM:</strong> {docDetails.name}</p>
                <p><strong>SUBJECT:</strong> Formally requested notice concerning {docDetails.details}</p>
                <p>Pursuant to statutory guidelines, please record this request. General dispute acts state that the receiving party should provide a formal reply within 30 days...</p>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-[10px] text-slate-450 font-bold">PDF export and legal advocate reviews require a premium account.</span>
                <button 
                  onClick={() => setPremiumModalOpen(true)}
                  className="px-3 py-1.5 bg-primary text-white text-[10px] font-bold rounded-lg hover:opacity-95 transition-all flex items-center gap-1.5"
                >
                  <FiLock className="h-3 w-3" /> Save Draft / Export
                </button>
              </div>
            </div>
          )}
        </Card>
      </section>

      {/* Rights Library Browse Section */}
      <section id="rights" className="py-16 px-4 bg-white dark:bg-slate-900 border-y border-slate-200/50 dark:border-slate-800">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Citizen Rights Library</h2>
            <p className="text-xs text-slate-400">Search and learn your legal rights regarding digital, family, labour, and consumer laws.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {mockDb.mockArticles.slice(0, 3).map((article) => (
              <Card key={article.id} className="p-5 flex flex-col justify-between bg-slate-50 dark:bg-slate-950 border">
                <div className="space-y-3">
                  <span className="px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">{article.category}</span>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-850 dark:text-white">{article.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal line-clamp-3">{article.summary}</p>
                </div>
                <div className="pt-4 border-t border-slate-200/50 dark:border-slate-800/80 mt-4 flex justify-between items-center">
                  <span className="text-[10px] text-slate-400">Section 66E IPC, etc.</span>
                  <button onClick={() => setPremiumModalOpen(true)} className="text-xxs font-bold text-primary hover:underline flex items-center gap-0.5">
                    Read full article <FiLock className="h-3 w-3 inline" />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Legal Services locator */}
      <section id="nearby" className="py-16 px-4 max-w-5xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Locate Nearby Legal Aid</h2>
          <p className="text-xs text-slate-400">Find courts, police stations, and legal aid clinics closest to you.</p>
        </div>

        {/* Filter & Search */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
            <input
              value={nearbySearch}
              onChange={(e) => setNearbySearch(e.target.value)}
              placeholder="Enter PIN, address, or location..."
              className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white outline-none focus:border-primary"
            />
          </div>

          <div className="flex gap-1.5 overflow-x-auto w-full md:w-auto pb-1.5 md:pb-0">
            {['all', 'police', 'court', 'center'].map((type) => (
              <button
                key={type}
                onClick={() => setNearbyFilter(type)}
                className={`px-3 py-1.5 rounded-full text-xxs font-bold uppercase transition-all border ${
                  nearbyFilter === type
                    ? 'bg-primary border-primary text-white'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500'
                }`}
              >
                {type === 'all' ? 'All Services' : type === 'police' ? 'Police Stations' : type === 'court' ? 'Courts' : 'Legal Aid'}
              </button>
            ))}
          </div>
        </div>

        {/* Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredServices.slice(0, 4).map((service) => (
            <Card key={service.id} className="p-4 flex gap-4 bg-white dark:bg-slate-900 border">
              <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <FiMapPin className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex justify-between items-start">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-850 dark:text-white truncate">{service.name}</h4>
                  <span className="text-[10px] text-primary font-bold">{service.distance}</span>
                </div>
                <p className="text-xxs text-slate-550 dark:text-slate-400 truncate">{service.address}</p>
                <p className="text-[10px] text-slate-400">{service.phone}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section id="faqs" className="py-16 px-4 bg-white dark:bg-slate-900 border-t border-slate-200/50 dark:border-slate-800">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Frequently Asked Questions</h2>
            <p className="text-xs text-slate-400">Everything you need to know about the platform.</p>
          </div>

          <Accordion
            items={[
              { title: 'What is NyayaAI?', content: 'NyayaAI is an artificial intelligence legal assistant built to demystify complex judicial processes, generate legal document drafts, and translate legalese to help regular citizens.' },
              { title: 'Can I consult a real lawyer on NyayaAI?', content: 'Yes, premium registered users have access to our verified advocates directory. You can share your AI-generated drafts directly with advocates for formal filing and courtroom representation.' },
              { title: 'Is the free draft legally binding?', content: 'Free drafts represent standard document formats. They require registration and custom adjustments/verification by a legal advocate before serving as official documents.' }
            ]}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-8 bg-slate-950 text-slate-450 border-t border-slate-900 text-center text-xs">
        <div className="max-w-7xl mx-auto px-4 space-y-4">
          <div className="flex items-center justify-center gap-2">
            <span className="h-6 w-6 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-xs">Δ</span>
            <span className="font-bold text-white">NyayaAI</span>
          </div>
          <p>© 2026 NyayaAI. Built for citizen empowerment. All rights reserved.</p>
        </div>
      </footer>

      {/* Floating AI Assistant Bubble & Chat Drawer */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="h-14 w-14 rounded-full bg-gradient-to-tr from-primary to-secondary text-white flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all ring-4 ring-primary/20"
        >
          {chatOpen ? <FiX className="h-6 w-6 animate-spin-once" /> : <FiMessageSquare className="h-6 w-6" />}
        </button>

        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              className="absolute right-0 bottom-16 w-80 sm:w-96 h-[450px] rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Chat Header */}
              <div className="bg-gradient-to-r from-primary to-secondary text-white p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-7 w-7 rounded-lg bg-white/20 flex items-center justify-center text-white font-bold text-sm">Δ</span>
                  <div>
                    <h4 className="text-xs font-bold">NyayaAI Assistant</h4>
                    <span className="text-[9px] opacity-75">Free Legal Support AI</span>
                  </div>
                </div>
                <button onClick={() => setChatOpen(false)} className="text-white hover:opacity-75">
                  <FiX className="h-4 w-4" />
                </button>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3 scrollbar-thin">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[75%] p-3 rounded-2xl text-xs font-medium leading-relaxed font-sans ${
                      msg.sender === 'user' 
                        ? 'bg-primary text-white rounded-br-none' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-none'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              <div className="p-3 border-t border-slate-150 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900 flex gap-2">
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask a legal question..."
                  className="flex-grow px-3 py-2.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs focus:border-primary outline-none"
                />
                <button 
                  onClick={handleSendMessage}
                  className="h-9 w-9 rounded-xl bg-primary hover:opacity-95 text-white flex items-center justify-center shrink-0 transition-opacity"
                >
                  <FiSend className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Premium Registration Modal Prompt */}
      <AnimatePresence>
        {premiumModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div onClick={() => setPremiumModalOpen(false)} className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs" />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-sm w-full p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl text-center space-y-4"
            >
              <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
                <FiLock className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-850 dark:text-white">Unlock Premium Access</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                Save drafts, export to PDF, access lawyer consultation portals, and query our legal AI assistant without limitations.
              </p>
              <div className="pt-2 flex flex-col gap-2">
                <Link 
                  to="/signup" 
                  onClick={() => setPremiumModalOpen(false)}
                  className="w-full py-2.5 bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold rounded-xl shadow-lg shadow-primary/15 block"
                >
                  Create Free Account
                </Link>
                <button 
                  onClick={() => setPremiumModalOpen(false)}
                  className="w-full py-2 text-xs font-bold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300"
                >
                  Close & Continue Browsing
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default GuestLanding;
