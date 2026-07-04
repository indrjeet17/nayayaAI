import React, { useState } from 'react';
import { useNotification } from '../context/NotificationContext';
import { 
  FiFilePlus, FiCheckSquare, FiAlertCircle, FiArrowLeft, 
  FiArrowRight, FiExternalLink, FiCompass, FiBriefcase 
} from 'react-icons/fi';
import Card, { CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Timeline from '../components/ui/Timeline';

export const ComplaintAssistant = () => {
  const { showToast } = useNotification();
  const [currentStep, setCurrentStep] = useState(1);
  const [complaintType, setComplaintType] = useState('cyber'); // 'cyber' | 'consumer' | 'tenancy'

  const steps = [
    { id: 1, label: 'Select Type' },
    { id: 2, label: 'Answer Details' },
    { id: 3, label: 'Review checklist' },
    { id: 4, label: 'Submit Guide' },
  ];

  // Checklist depending on type
  const checklists = {
    cyber: [
      'Copy of fraudulent transaction bank email/SMS alert.',
      'Bank statement details showing the debited amount.',
      'Screenshots of the phishing email, chat history, or link clicked.',
      'Identity proofs (Aadhaar, Passport, or PAN Card).'
    ],
    consumer: [
      'Invoices or receipts proving purchase of the defective product.',
      'Warranty certificate or service log files.',
      'Written correspondence copies with customer service.',
      'Relief estimate breakdown values.'
    ],
    tenancy: [
      'Registered Lease / Rental Agreement contract.',
      'Monthly rent transaction receipts / banking proof.',
      'Notice sent to landlord (with post receipt).',
      'Proof of security deposit payment.'
    ],
  };

  // Timeline events depending on type
  const timelines = {
    cyber: [
      { title: 'Golden Hour Report (Within 2 Hours)', description: 'Immediately call 1930 to freeze the transaction and lock the bank account.', date: 'Day 1', status: 'completed' },
      { title: 'Portal Filing', description: 'Submit detailed complaint logs with attachments on cybercrime.gov.in.', date: 'Day 1-2', status: 'current' },
      { title: 'Police Station Handover', description: 'Visit the local cyber cell with printouts of the portal complaint.', date: 'Day 2-3', status: 'upcoming' },
    ],
    consumer: [
      { title: 'Send Demand Notice', description: 'Formally request product replacement or refund from the seller giving 15 days.', date: 'Day 1', status: 'completed' },
      { title: 'Online e-Daakhil Filing', description: 'Upload case statements and invoices to the e-Daakhil portal.', date: 'Day 16', status: 'current' },
      { title: 'First Hearing', description: 'Appear before the District Commission (online or offline) for admissibility checks.', date: 'Within 30 Days', status: 'upcoming' },
    ],
    tenancy: [
      { title: 'Issue Demand Notice', description: 'Advise landord of breach of lease via a formal legal notice (give 15 days).', date: 'Day 1', status: 'completed' },
      { title: 'Mediation Try', description: 'Attempt mediation through local society or mediators.', date: 'Day 16', status: 'current' },
      { title: 'Civil Suit Filing', description: 'File suit under Specific Relief Act in the competent civil court.', date: 'Day 30', status: 'upcoming' },
    ],
  };

  const aiSuggestions = {
    cyber: 'Important: Banking fraud reports filed within 3 working days yield zero customer liability as per RBI mandates.',
    consumer: 'Tip: You are eligible to claim additional compensation for mental harassment and litigation expenses.',
    tenancy: 'Tip: Ensure the rental agreement has valid stamp duty registered to render it admissible in court hearings.',
  };

  const portalUrls = {
    cyber: 'https://cybercrime.gov.in',
    consumer: 'https://edaakhil.nic.in',
    tenancy: 'https://bhulekh.mahabhumi.gov.in',
  };

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleExternalLink = () => {
    showToast('Redirecting to National Portal...', 'info');
  };

  return (
    <div className="space-y-6 select-none max-w-4xl mx-auto">
      
      {/* Step Progress Bar Header */}
      <Card className="p-4">
        <div className="flex items-center justify-between">
          {steps.map((st) => (
            <div key={st.id} className="flex flex-col items-center flex-1 relative">
              {/* connector line */}
              {st.id > 1 && (
                <span className={`absolute left-[-50%] right-[50%] top-4 h-[2px] z-0 ${
                  currentStep >= st.id ? 'bg-primary' : 'bg-slate-100 dark:bg-slate-800'
                }`} />
              )}
              {/* bubble */}
              <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs z-10 transition-all ${
                currentStep === st.id 
                  ? 'bg-primary text-white ring-4 ring-primary/10' 
                  : currentStep > st.id 
                    ? 'bg-primary text-white' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
              }`}>
                {st.id}
              </div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mt-2">{st.label}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Step Contents */}
      <div className="min-h-[350px]">
        {currentStep === 1 && (
          <Card className="space-y-4">
            <CardHeader className="p-0 mb-4">
              <CardTitle className="text-base">Step 1: Choose Your Complaint Category</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4 p-0">
              <button
                type="button"
                onClick={() => setComplaintType('cyber')}
                className={`p-5 flex flex-col items-center text-center rounded-2xl border transition-all focus:outline-none ${
                  complaintType === 'cyber'
                    ? 'border-primary bg-primary/5 dark:bg-primary/10 shadow-lg shadow-primary/5'
                    : 'border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 hover:border-slate-350'
                }`}
              >
                <FiCompass className={`h-7 w-7 mb-2 ${complaintType === 'cyber' ? 'text-primary' : 'text-slate-400'}`} />
                <span className="text-xs font-bold text-slate-900 dark:text-white">Cyber Financial Fraud</span>
                <span className="text-[10px] text-slate-400 mt-1">Phishing links, credit card fraud, online identity theft</span>
              </button>

              <button
                type="button"
                onClick={() => setComplaintType('consumer')}
                className={`p-5 flex flex-col items-center text-center rounded-2xl border transition-all focus:outline-none ${
                  complaintType === 'consumer'
                    ? 'border-primary bg-primary/5 dark:bg-primary/10 shadow-lg shadow-primary/5'
                    : 'border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 hover:border-slate-350'
                }`}
              >
                <FiCheckSquare className={`h-7 w-7 mb-2 ${complaintType === 'consumer' ? 'text-primary' : 'text-slate-400'}`} />
                <span className="text-xs font-bold text-slate-900 dark:text-white">Consumer Court Dispute</span>
                <span className="text-[10px] text-slate-400 mt-1">Defective products, online refunds, deficient services</span>
              </button>

              <button
                type="button"
                onClick={() => setComplaintType('tenancy')}
                className={`p-5 flex flex-col items-center text-center rounded-2xl border transition-all focus:outline-none ${
                  complaintType === 'tenancy'
                    ? 'border-primary bg-primary/5 dark:bg-primary/10 shadow-lg shadow-primary/5'
                    : 'border-slate-200 dark:border-slate-850 bg-white dark:bg-slate-900 hover:border-slate-350'
                }`}
              >
                <FiBriefcase className={`h-7 w-7 mb-2 ${complaintType === 'tenancy' ? 'text-primary' : 'text-slate-400'}`} />
                <span className="text-xs font-bold text-slate-900 dark:text-white">Landlord-Tenant Issue</span>
                <span className="text-[10px] text-slate-400 mt-1">Security deposit refund disputes, eviction, lease breaches</span>
              </button>
            </CardContent>
          </Card>
        )}

        {currentStep === 2 && (
          <Card className="space-y-4">
            <CardHeader className="p-0 mb-4">
              <CardTitle className="text-base">Step 2: Case Details Assessment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 p-0">
              <div className="p-4 bg-primary/5 dark:bg-primary/10 rounded-2xl border border-primary/20 flex gap-3 text-xs">
                <FiAlertCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <p className="leading-relaxed text-slate-550 dark:text-slate-400">
                  <strong>AI Suggestion:</strong> {aiSuggestions[complaintType]}
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">What date did the incident occur?</label>
                  <input
                    type="date"
                    className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">Total disputed amount (INR value)</label>
                  <input
                    placeholder="e.g. 50,000"
                    type="number"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase mb-1">Briefly summarize the incident details</label>
                  <textarea
                    rows={3}
                    placeholder="Detail the timeline, dates, names, and transactions"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 text-xs text-slate-900 dark:text-white outline-none focus:border-primary font-sans"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {currentStep === 3 && (
          <Card className="space-y-4">
            <CardHeader className="p-0 mb-4">
              <CardTitle className="text-base">Step 3: Document Checklist & Case Timeline</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 p-0 items-start">
              {/* Checklist */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider pl-0.5">Required Attachments</h4>
                <div className="space-y-2">
                  {checklists[complaintType].map((item, idx) => (
                    <div key={idx} className="flex gap-2.5 items-start text-xs p-3 bg-slate-50 dark:bg-slate-850/40 rounded-xl border border-slate-100 dark:border-slate-800">
                      <input 
                        type="checkbox" 
                        className="h-4 w-4 rounded border-slate-350 text-primary focus:ring-primary mt-0.5 cursor-pointer" 
                      />
                      <span className="text-slate-650 dark:text-slate-300 leading-relaxed font-sans">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider pl-0.5">Legal Filing Roadmap</h4>
                <Timeline items={timelines[complaintType]} />
              </div>
            </CardContent>
          </Card>
        )}

        {currentStep === 4 && (
          <Card className="text-center p-8 space-y-4">
            <CardHeader className="p-0 mb-2 flex justify-center flex-col items-center">
              <span className="h-12 w-12 rounded-2xl bg-green-50/80 dark:bg-green-950/20 text-green-500 flex items-center justify-center mb-3">
                <FiCheckSquare className="h-6 w-6" />
              </span>
              <CardTitle className="text-base">Ready for Portal Submission</CardTitle>
            </CardHeader>
            <CardContent className="p-0 max-w-md mx-auto space-y-4">
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                Your complaint parameters have been verified. Click below to submit this case to the official government regulatory portal.
              </p>

              <div className="p-3.5 bg-slate-50 dark:bg-slate-850 border border-slate-150 dark:border-slate-800 rounded-2xl font-mono text-[10px] text-slate-400 leading-normal select-text">
                Category: {complaintType.toUpperCase()}<br />
                State: MAHARASHTRA<br />
                Status: CHECKLIST VALIDATED
              </div>

              <a 
                href={portalUrls[complaintType]} 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={handleExternalLink}
                className="w-full"
              >
                <Button 
                  className="w-full text-xs font-semibold py-3 flex justify-center items-center gap-1.5"
                  icon={FiExternalLink}
                  iconPosition="right"
                >
                  Go to Government Submission Portal
                </Button>
              </a>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Wizard controls */}
      <Card className="p-4 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
        <Button
          variant="outline"
          onClick={handlePrev}
          disabled={currentStep === 1}
          icon={FiArrowLeft}
          className="text-xs font-semibold py-2"
        >
          Previous
        </Button>
        <span className="text-xxs text-slate-400 font-bold uppercase tracking-wider">
          Step {currentStep} of 4
        </span>
        {currentStep < 4 ? (
          <Button
            variant="primary"
            onClick={handleNext}
            icon={FiArrowRight}
            iconPosition="right"
            className="text-xs font-semibold py-2"
          >
            Next Step
          </Button>
        ) : (
          <Button
            variant="success"
            onClick={() => { setCurrentStep(1); showToast('Reset wizard steps', 'info'); }}
            icon={FiCompass}
            className="text-xs font-semibold py-2"
          >
            Restart
          </Button>
        )}
      </Card>

    </div>
  );
};

export default ComplaintAssistant;
