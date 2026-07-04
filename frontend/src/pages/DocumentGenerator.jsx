import React, { useState, useEffect } from 'react';
import { useNotification } from '../context/NotificationContext';
import { docService } from '../services/api';
import { 
  FiFileText, FiDownload, FiSave, FiEdit, FiTrash, 
  FiChevronRight, FiCheck, FiFolderPlus 
} from 'react-icons/fi';
import Card, { CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Loader from '../components/ui/Loader';
import * as mockDb from '../utils/mockData';

export const DocumentGenerator = () => {
  const { showToast } = useNotification();
  const [selectedType, setSelectedType] = useState('FIR');
  const [loading, setLoading] = useState(false);
  const [recentDocs, setRecentDocs] = useState(mockDb.mockRecentDocuments);
  
  // Dynamic form state
  const [formData, setFormData] = useState({
    complainantName: 'Aarav Patel',
    complainantAddress: '12, Sion Circle, Sion West, Mumbai - 400022',
    respondentName: 'Rajesh Kumar',
    respondentAddress: 'Flat 402, Green Avenue, Ghatkopar, Mumbai - 400086',
    facts: 'The opposite party has refused to return the rental security deposit of Rs. 1,00,000 despite the lease agreement expiring on 31st May 2026 and possession being handed back in perfect condition.',
    relief: 'Refund of Rs. 1,00,000 security deposit with 12% interest per annum and Rs. 20,000 towards litigation costs.',
  });

  const [previewContent, setPreviewContent] = useState('');

  const docTemplates = [
    { id: 'FIR', title: 'Police FIR Outline', category: 'Criminal' },
    { id: 'RTI', title: 'RTI Request Draft', category: 'Public Sector' },
    { id: 'Consumer Complaint', title: 'Consumer Dispute Court Case', category: 'Consumer' },
    { id: 'Affidavit', title: 'Self Declaration Affidavit', category: 'General' },
    { id: 'Legal Notice', title: 'Pre-litigation Notice', category: 'Civil' },
    { id: 'Employment Complaint', title: 'Unlawful Termination Claim', category: 'Labour' },
  ];

  // Auto compile preview on selection or edit
  useEffect(() => {
    compileDocument();
  }, [selectedType, formData]);

  const compileDocument = () => {
    const header = `### IN THE COURT OF METROPOLITAN MAGISTRATE / CONSUMER FORUM
### AT MUMBAI, MAHARASHTRA

In the matter of:
**${formData.complainantName}**
Residing at: ${formData.complainantAddress}
*...COMPLAINANT / APPLICANT*

**VERSUS**

**${formData.respondentName}**
Residing at: ${formData.respondentAddress}
*...RESPONDENT / OPPOSITE PARTY*

--------------------------------------------------
### WRITTEN COMPLAINT UNDER THE PROVISIONS OF ${
      selectedType === 'FIR' ? 'SECTION 154 CrPC / 173 BNSS' :
      selectedType === 'RTI' ? 'SECTION 6(1) OF RIGHT TO INFORMATION ACT, 2005' :
      selectedType === 'Consumer Complaint' ? 'SECTION 35 OF CONSUMER PROTECTION ACT, 2019' :
      selectedType === 'Legal Notice' ? 'SECTION 80 OF CIVIL PROCEDURE CODE (CPC)' :
      'APPLICABLE STATUTORY LAWS'
    }

### STATEMENT OF FACTS:
1. The Complainant states that the dispute arose regarding ${selectedType}.
2. Facts supporting the claim:
   "${formData.facts}"
3. The Complainant has repeatedly reached out to the Respondent, but no remedy has been provided.

### RELIEFS SOUGHT:
The Complainant respectfully prays that this Hon'ble Forum/Authority be pleased to:
- Direct the Respondent to grant: ${formData.relief || 'Appropriate reliefs as the Court deems fit.'}
- Award damages and costs of litigation.

Signed,
**${formData.complainantName}**
(Complainant/Applicant)
`;
    setPreviewContent(header);
  };

  const handleInputChange = (field, val) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const handleGenerate = async (downloadType) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setLoading(false);
    showToast(`Compiled document. Downloading ${downloadType} copy...`, 'success');
  };

  const handleSave = () => {
    const newDoc = {
      id: 'doc_' + Date.now(),
      title: `${formData.complainantName} - ${selectedType} Draft`,
      type: selectedType,
      date: new Date().toISOString().split('T')[0],
      status: 'Saved',
    };
    setRecentDocs([newDoc, ...recentDocs]);
    showToast('Document draft saved to your account profile', 'success');
  };

  return (
    <div className="space-y-6 select-none">
      
      {/* Templates Selector Carousel Grid */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider pl-1">Choose Document Template</h3>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
          {docTemplates.map((temp) => (
            <button
              key={temp.id}
              onClick={() => setSelectedType(temp.id)}
              className={`p-3 text-left rounded-2xl border transition-all ${
                selectedType === temp.id
                  ? 'border-primary bg-primary/5 dark:bg-primary/10 shadow-lg shadow-primary/5'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-350 dark:hover:border-slate-700'
              }`}
            >
              <FiFileText className={`h-5 w-5 mb-2 ${selectedType === temp.id ? 'text-primary' : 'text-slate-400'}`} />
              <h4 className="text-xs font-bold truncate text-slate-900 dark:text-white">{temp.title}</h4>
              <span className="text-[9px] text-slate-450 dark:text-slate-500 font-semibold">{temp.category}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Side-by-Side Builder Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Form: 5 Cols */}
        <div className="lg:col-span-5 space-y-4">
          <Card>
            <CardHeader className="mb-4">
              <CardTitle className="text-base">Document Parameters</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">Complainant / Your Name</label>
                <input
                  value={formData.complainantName}
                  onChange={(e) => handleInputChange('complainantName', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">Complainant Address</label>
                <textarea
                  rows={2}
                  value={formData.complainantAddress}
                  onChange={(e) => handleInputChange('complainantAddress', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none focus:border-primary font-sans"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">Respondent / Opposite Party</label>
                <input
                  value={formData.respondentName}
                  onChange={(e) => handleInputChange('respondentName', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">Respondent Address</label>
                <textarea
                  rows={2}
                  value={formData.respondentAddress}
                  onChange={(e) => handleInputChange('respondentAddress', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none focus:border-primary font-sans"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">Details & Facts of Dispute</label>
                <textarea
                  rows={4}
                  value={formData.facts}
                  onChange={(e) => handleInputChange('facts', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none focus:border-primary font-sans"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">Relief & Damages Requested</label>
                <input
                  value={formData.relief}
                  onChange={(e) => handleInputChange('relief', e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none focus:border-primary"
                />
              </div>

              <div className="pt-4 flex gap-2">
                <Button 
                  onClick={handleSave} 
                  variant="outline" 
                  className="flex-1 text-xs font-semibold py-2.5"
                  icon={FiSave}
                >
                  Save Draft
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Preview Panel: 7 Cols */}
        <div className="lg:col-span-7 space-y-4">
          <Card className="flex flex-col h-full bg-slate-900 text-slate-100 p-0 border border-slate-850 shadow-2xl overflow-hidden min-h-[580px]">
            {/* Control Header Bar */}
            <div className="px-6 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-semibold text-slate-300">Live Paper Preview ({selectedType})</span>
              </div>
              <div className="flex gap-2">
                <Button 
                  onClick={() => handleGenerate('PDF')} 
                  variant="primary" 
                  size="sm" 
                  icon={FiDownload}
                  disabled={loading}
                >
                  {loading ? 'Compiling...' : 'PDF'}
                </Button>
                <Button 
                  onClick={() => handleGenerate('Word')} 
                  variant="secondary" 
                  size="sm" 
                  icon={FiDownload}
                  disabled={loading}
                >
                  {loading ? 'Compiling...' : 'DOCX'}
                </Button>
              </div>
            </div>

            {/* Document sheet representation (Linear style) */}
            <div className="flex-1 bg-slate-900 p-8 sm:p-12 overflow-y-auto font-mono text-xs leading-relaxed text-slate-300 select-text max-h-[500px]">
              {loading ? (
                <div className="h-full flex flex-col justify-center items-center py-24 gap-3 text-slate-500 select-none">
                  <Loader />
                  <p className="text-xxs font-semibold animate-pulse font-sans">Compiling legal draft layout...</p>
                </div>
              ) : (
                <div className="bg-slate-950 border border-slate-800 p-8 rounded shadow-2xl space-y-4 min-h-[400px]">
                  {previewContent.split('\n').map((line, idx) => {
                    if (line.startsWith('### ')) {
                      return <h4 key={idx} className="text-sm font-bold text-white uppercase text-center my-2 tracking-wide font-sans">{line.substring(4)}</h4>;
                    }
                    if (line.startsWith('**') && line.endsWith('**')) {
                      return <p key={idx} className="font-bold text-white my-1">{line.replace(/\*\*/g, '')}</p>;
                    }
                    return <p key={idx} className="my-1 whitespace-pre-wrap">{line}</p>;
                  })}
                </div>
              )}
            </div>
          </Card>
        </div>

      </div>

      {/* Recent Documents Table List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <FiFolderPlus className="h-4.5 w-4.5 text-primary" />
            Your Saved Legal Templates
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {recentDocs.map((doc) => (
              <div key={doc.id} className="py-3 flex items-center justify-between text-xs hover:bg-slate-50/50 dark:hover:bg-slate-850/10 px-2 rounded-xl transition-colors">
                <div className="flex items-center gap-3">
                  <FiFileText className="h-4 w-4 text-slate-400 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white">{doc.title}</h4>
                    <span className="text-[10px] text-slate-400">{doc.type} • Modified {doc.date}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost" onClick={() => { setSelectedType(doc.type); showToast('Loaded template to form', 'info'); }}>
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

    </div>
  );
};

export default DocumentGenerator;
