import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiMessageSquare, FiFileText, FiCamera, FiBookOpen, 
  FiArrowRight, FiCheckCircle, FiUsers, FiTrendingUp, FiClock 
} from 'react-icons/fi';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Accordion from '../components/ui/Accordion';

export const Landing = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  const features = [
    {
      icon: FiMessageSquare,
      title: 'AI Legal Chat Assistant',
      desc: 'Get instant, plain-English answers to legal queries referencing current civil, property, and criminal acts.',
      color: 'from-blue-500 to-indigo-500',
    },
    {
      icon: FiFileText,
      title: 'Smart Document Builder',
      desc: 'Draft error-free FIR drafts, RTI forms, legal notices, and consumer complaints in under 2 minutes.',
      color: 'from-teal-500 to-emerald-500',
    },
    {
      icon: FiCamera,
      title: 'OCR Document Scanner',
      desc: 'Scan complex legal contracts, identify critical terms, and extract clear, readable summaries instantly.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: FiBookOpen,
      title: 'Rights Library',
      desc: 'Browse citizen rights under cyber laws, family law, labour statutes, and traffic regulations.',
      color: 'from-amber-500 to-orange-500',
    },
  ];

  const steps = [
    { title: 'Describe Your Issue', desc: 'Chat with our intuitive legal AI or upload related contracts/documents.' },
    { title: 'Receive AI Action Plan', desc: 'Get structural checklists, summaries of applicable laws, and custom drafts.' },
    { title: 'Consult Verified Lawyers', desc: 'Book online appointments with verified legal practitioners for official filings.' },
  ];

  const stats = [
    { value: '98%', label: 'AI Accuracy', icon: FiCheckCircle },
    { value: '50k+', label: 'Documents Drafted', icon: FiFileText },
    { value: '250+', label: 'Verified Advocates', icon: FiUsers },
    { value: '15 Min', label: 'Average Response Time', icon: FiClock },
  ];

  const testimonials = [
    {
      name: 'Aishwarya Roy',
      role: 'Small Business Owner',
      text: 'NyayaAI helped me generate a Tenant Legal Notice in under 3 minutes. The document was extremely thorough and professional. A complete lifesaver!',
      rating: 5,
    },
    {
      name: 'Vikram Malhotra',
      role: 'IT Professional',
      text: 'The OCR document scanner broke down my 15-page rental contract into readable bullet points and flagged critical liability clauses. Incredible service.',
      rating: 5,
    },
  ];

  const faqs = [
    {
      title: 'Is NyayaAI a replacement for a professional lawyer?',
      content: 'No. NyayaAI is designed as an assistant to simplify legal jargon, generate standard drafts, and provide research. For complex legal disputes, formal representations, and courtroom appearances, we connect you with verified advocates on our platform.'
    },
    {
      title: 'What types of documents can the Smart Generator draft?',
      content: 'Our Smart Generator supports First Information Reports (FIR) outlines, Right to Information (RTI) templates, Consumer Court Complaints, Tenant Notices, Landlord agreements, and employment complaints.'
    },
    {
      title: 'Are my chats and documents secure?',
      content: 'Absolutely. We enforce state-of-the-art encryption standards. Your uploaded documents and personal chats are completely private and never sold to third-party entities.'
    }
  ];

  return (
    <div className="bg-mesh min-h-screen text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-20 lg:pt-36 lg:pb-32 overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 dark:bg-primary/20 dark:border-primary/30 text-xs font-semibold text-primary dark:text-blue-300 mb-6"
          >
            <FiTrendingUp className="h-3.5 w-3.5" />
            <span>AI-Powered Access to Justice</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl"
          >
            Democratizing Legal Aid for <span className="text-gradient">Every Citizen</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-slate-550 dark:text-slate-400 max-w-2xl leading-relaxed"
          >
            Translate complex legal codes into simple insights, generate verified complaint templates, scan legal files, and connect with nearby legal resources.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row gap-4 items-center justify-center w-full max-w-md"
          >
            <Link to="/signup" className="w-full sm:w-auto">
              <Button size="lg" className="w-full" icon={FiArrowRight} iconPosition="right">
                Get Free Consultation
              </Button>
            </Link>
            <Link to="/login" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full">
                Try AI Chat
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 h-[350px] w-[350px] sm:h-[600px] sm:w-[600px] bg-primary/10 rounded-full blur-[100px] pointer-events-none z-0" />
      </section>

      {/* 2. STATS SECTION */}
      <section className="py-12 border-y border-slate-200/60 dark:border-slate-800/60 bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="flex flex-col items-center text-center">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary mb-3">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white font-sans">{stat.value}</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">{stat.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FEATURES SECTION */}
      <section id="features" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">Empowering You With Intelligent Legal Tools</h2>
          <p className="text-slate-550 dark:text-slate-400 mt-4 text-sm sm:text-base">NyayaAI combines advanced artificial intelligence with statutory legal databases to provide citizens with comprehensive protection.</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div key={idx} variants={itemVariants}>
                <Card hoverEffect className="h-full flex flex-col justify-between">
                  <div>
                    <div className={`h-11 w-11 rounded-xl bg-gradient-to-tr ${feature.color} flex items-center justify-center text-white mb-5 shadow-sm`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-950 dark:text-white">{feature.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{feature.desc}</p>
                  </div>
                  <div className="pt-6">
                    <Link to="/login" className="inline-flex items-center text-xs font-semibold text-primary dark:text-blue-400 hover:gap-1.5 transition-all">
                      <span>Launch App</span>
                      <FiArrowRight className="ml-1 h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* 4. HOW IT WORKS SECTION */}
      <section id="how-it-works" className="py-20 bg-slate-100/50 dark:bg-slate-900/30 border-y border-slate-200/50 dark:border-slate-800/50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">Seamless Workflow to Justice</h2>
            <p className="text-slate-550 dark:text-slate-400 mt-4 text-sm">Follow three simple actions to find solutions for your legal situations.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
            {steps.map((step, idx) => (
              <div key={idx} className="relative flex flex-col items-center text-center px-4">
                <span className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-extrabold text-lg shadow-md mb-6 ring-4 ring-primary/10">
                  {idx + 1}
                </span>
                <h3 className="text-base font-bold text-slate-950 dark:text-white">{step.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed max-w-xs">{step.desc}</p>
                
                {idx < 2 && (
                  <span className="hidden lg:block absolute right-[-15%] top-6 w-[30%] h-[2px] border-t-2 border-dashed border-slate-250 dark:border-slate-800" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white">Loved by Citizens & Advocates</h2>
          <p className="text-slate-550 dark:text-slate-400 mt-4 text-sm">Hear from real people who resolved dispute roadblocks using our platform.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonials.map((t, idx) => (
            <Card key={idx} className="bg-white dark:bg-slate-800 flex flex-col justify-between">
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                "{t.text}"
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-primary/30 to-secondary/30 flex items-center justify-center font-bold text-primary text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-950 dark:text-white">{t.name}</h4>
                  <p className="text-[10px] text-slate-400 font-medium">{t.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 6. FAQS SECTION */}
      <section id="faqs" className="py-20 bg-slate-150/40 dark:bg-slate-900/10 border-t border-slate-200/50 dark:border-slate-800/50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-slate-950 dark:text-white">Frequently Asked Questions</h2>
            <p className="text-slate-550 dark:text-slate-400 mt-4 text-xs">Clear answers to common questions about NyayaAI operations.</p>
          </div>

          <Accordion items={faqs} />
        </div>
      </section>

      {/* 7. CALL TO ACTION SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="relative rounded-3xl bg-gradient-to-tr from-slate-900 via-slate-850 to-primary-dark p-8 sm:p-16 border border-slate-850 shadow-2xl overflow-hidden text-center text-white flex flex-col items-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.25),transparent_40%)] pointer-events-none" />
          
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight relative z-10">Start Simplifying Your Legal Needs Today</h2>
          <p className="text-slate-300 text-xs sm:text-sm mt-4 max-w-xl leading-relaxed relative z-10">
            Sign up for free and draft your first legal document or ask our AI assistant any queries. No credit card required.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 w-full max-w-md relative z-10">
            <input 
              placeholder="Enter your email address" 
              className="px-4 py-3 rounded-xl bg-white/10 text-white placeholder-slate-400 border border-white/10 focus:border-primary outline-none text-xs flex-grow font-sans"
            />
            <Link to="/signup" className="w-full sm:w-auto shrink-0">
              <Button variant="primary" className="w-full px-6 py-3 text-xs sm:text-sm font-bold">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Landing;
