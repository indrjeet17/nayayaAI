import React from 'react';
import { Link } from 'react-router-dom';
import { FiGithub, FiTwitter, FiLinkedin, FiMail } from 'react-icons/fi';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="h-8 w-8 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-base shadow-md">
                Δ
              </span>
              <span className="text-lg font-bold tracking-tight text-white font-sans">
                Nyaya<span className="text-primary-dark">AI</span>
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              Democratizing justice by providing instant, AI-powered legal guidance, automated drafts, and lawyer consultations for citizens nationwide.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2 bg-slate-800 hover:bg-slate-700 hover:text-white rounded-lg transition-colors text-slate-400">
                <FiTwitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-slate-700 hover:text-white rounded-lg transition-colors text-slate-400">
                <FiGithub className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-slate-700 hover:text-white rounded-lg transition-colors text-slate-400">
                <FiLinkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Platform</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/login" className="hover:text-white transition-colors">AI Legal Chat</Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">Smart Document Generator</Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">Document OCR Scanner</Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">Consultations Directory</Link>
              </li>
            </ul>
          </div>

          {/* Legal Resources */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Legal Guides</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/login" className="hover:text-white transition-colors">Women's Property Rights</Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">RTI Drafting Guidelines</Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">Cyber Safety Code</Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">Consumer Protection Act</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Contact Support</h4>
            <p className="text-xs leading-relaxed text-slate-400">
              Have questions or need technical support? Send us an email or reach out.
            </p>
            <div className="flex items-center gap-2 text-xs">
              <FiMail className="h-4 w-4 text-primary" />
              <a href="mailto:support@nyaya.ai" className="hover:text-white transition-colors">
                support@nyaya.ai
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} NyayaAI. Developed for national-level legal tech hackathon. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
