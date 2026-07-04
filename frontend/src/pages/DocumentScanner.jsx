import React, { useState } from 'react';
import { useNotification } from '../context/NotificationContext';
import { ocrService } from '../services/api';
import { 
  FiUploadCloud, FiCamera, FiCheck, FiDownload, 
  FiFileText, FiSave, FiRefreshCw, FiAlertCircle 
} from 'react-icons/fi';
import Card, { CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import Button from '../components/ui/Button';

export const DocumentScanner = () => {
  const { showToast } = useNotification();
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [scanning, setScanning] = useState(false);
  const [scannedText, setScannedText] = useState('');
  const [confidence, setConfidence] = useState(0);

  const mockFileSelect = () => {
    // Select a mock rental agreement file
    setFile({
      name: 'Residential_Rental_Agreement_Draft.pdf',
      size: '242 KB',
      type: 'application/pdf',
    });
    setScannedText('');
    setProgress(0);
  };

  const handleStartScan = async () => {
    if (!file) return;
    setScanning(true);
    setProgress(15);
    
    // Simulate upload/scan progress updates
    const intervals = [
      { pr: 45, ms: 500 },
      { pr: 80, ms: 1000 },
      { pr: 100, ms: 1500 }
    ];

    for (const step of intervals) {
      await new Promise(r => setTimeout(r, step.ms));
      setProgress(step.pr);
    }

    try {
      const result = await ocrService.scanDocument(file);
      setScannedText(result.text);
      setConfidence(result.confidence);
      showToast('Document OCR analysis completed', 'success');
    } catch (err) {
      showToast('OCR scan failed. Try again.', 'danger');
    } finally {
      setScanning(false);
    }
  };

  const handleDownloadText = () => {
    showToast('Downloading scanned text file...', 'success');
  };

  const handleSaveDoc = () => {
    showToast('Document text summary saved to profile account', 'success');
    setFile(null);
    setScannedText('');
  };

  const handleReset = () => {
    setFile(null);
    setScannedText('');
    setProgress(0);
  };

  return (
    <div className="space-y-6 select-none">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Upload Zone - 5 Cols */}
        <div className="lg:col-span-5 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Document Upload Zone</CardTitle>
            </CardHeader>
            <CardContent>
              {!file ? (
                <div 
                  onClick={mockFileSelect}
                  className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center bg-slate-50/50 dark:bg-slate-900/10 hover:border-primary dark:hover:border-primary transition-all cursor-pointer group py-16"
                >
                  <FiUploadCloud className="h-12 w-12 text-slate-400 dark:text-slate-500 mx-auto mb-4 group-hover:text-primary transition-colors group-hover:scale-105 duration-200" />
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">Drag & drop files here</h4>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 leading-normal max-w-xs mx-auto">
                    Supports JPG, PNG, PDF formats. Click to browse local files for mock scanner.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* File Selected Card */}
                  <div className="p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 flex items-center gap-3">
                    <FiFileText className="h-8 w-8 text-primary shrink-0" />
                    <div className="flex-grow min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">{file.name}</h4>
                      <p className="text-[10px] text-slate-400 font-medium">{file.size} • PDF Document</p>
                    </div>
                  </div>

                  {/* Progress Indicator */}
                  {progress > 0 && (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xxs text-slate-450 font-bold uppercase pl-0.5">
                        <span>{scanning ? 'Performing OCR scan...' : 'Scan Complete'}</span>
                        <span>{progress}%</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2">
                    {!scannedText && !scanning ? (
                      <Button 
                        onClick={handleStartScan}
                        className="w-full text-xs font-bold py-2.5"
                        icon={FiCamera}
                      >
                        Start OCR Scanning
                      </Button>
                    ) : (
                      <Button 
                        onClick={handleReset}
                        variant="outline"
                        className="w-full text-xs font-bold py-2.5"
                        disabled={scanning}
                        icon={FiRefreshCw}
                      >
                        Reset File
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Legal Document Tips Card */}
          <Card className="bg-slate-50 dark:bg-slate-900/10 border-slate-200/50 dark:border-slate-850">
            <CardHeader className="p-0 mb-3 flex flex-row items-center gap-2 text-primary">
              <FiAlertCircle className="h-4.5 w-4.5 shrink-0" />
              <CardTitle className="text-xs">Contract Scan Instructions</CardTitle>
            </CardHeader>
            <CardContent className="p-0 leading-relaxed text-[11px] text-slate-500 dark:text-slate-400 space-y-2">
              <p>For clean results, ensure uploaded scans are well-lit, non-blurred, and contain standard typography.</p>
              <p>The OCR assistant extracts contract dates, party information, liabilities, and rental fees automatically.</p>
            </CardContent>
          </Card>
        </div>

        {/* Right Side: Scan Results Panel - 7 Cols */}
        <div className="lg:col-span-7 space-y-4">
          <Card className="flex flex-col h-full bg-slate-900 text-slate-100 p-0 border border-slate-850 shadow-2xl overflow-hidden min-h-[500px]">
            {/* Control Header Bar */}
            <div className="px-6 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${scannedText ? 'bg-green-500' : 'bg-slate-650'}`} />
                <span className="text-xs font-semibold text-slate-300">Scanned OCR Output</span>
              </div>
              {scannedText && (
                <div className="flex items-center gap-1 text-[10px] text-green-400 font-bold bg-green-950/40 border border-green-900/35 px-2 py-0.5 rounded">
                  <FiCheck className="h-3 w-3" />
                  <span>{confidence}% Confidence</span>
                </div>
              )}
            </div>

            {/* Results Editable Textarea */}
            <div className="flex-1 bg-slate-900 p-4 overflow-y-auto max-h-[420px]">
              {scannedText ? (
                <textarea
                  value={scannedText}
                  onChange={(e) => setScannedText(e.target.value)}
                  className="w-full h-[360px] bg-slate-950 border border-slate-800 p-6 rounded shadow-2xl text-xs font-mono text-slate-300 leading-relaxed outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 select-text"
                />
              ) : (
                <div className="h-full flex flex-col justify-center items-center py-28 gap-2 text-slate-500 text-center px-4">
                  <FiFileText className="h-8 w-8 mb-2 text-slate-700" />
                  <p className="text-xs font-bold text-slate-400">Scanned text will display here</p>
                  <p className="text-[10px] text-slate-550 max-w-xs">Upload a residential contract or lease in the left zone and initiate the scanner.</p>
                </div>
              )}
            </div>

            {/* Action Bar */}
            {scannedText && (
              <div className="px-6 py-3 border-t border-slate-800 bg-slate-950 flex justify-end gap-2">
                <Button 
                  onClick={handleDownloadText} 
                  variant="outline" 
                  size="sm" 
                  icon={FiDownload}
                >
                  Download TXT
                </Button>
                <Button 
                  onClick={handleSaveDoc} 
                  variant="primary" 
                  size="sm" 
                  icon={FiSave}
                >
                  Save Text
                </Button>
              </div>
            )}
          </Card>
        </div>

      </div>

    </div>
  );
};

export default DocumentScanner;
