import React, { useState, useEffect, useRef } from 'react';
import { Play, Search, CheckCircle2, Clock, Loader2, Server, Globe, ShieldAlert, AlertTriangle, ArrowRight, ShieldCheck, Box } from 'lucide-react';
import { ScanStatus, ScanStep, Vulnerability, Technology, Severity } from '../types';
import { performScan } from '../services/mockApi';
import { VulnerabilityCard } from './VulnerabilityCard';

const STEPS: ScanStep[] = [
  { id: 'init', label: 'Initializing connection', status: 'pending' },
  { id: 'fingerprint', label: 'Fingerprinting technologies', status: 'pending' },
  { id: 'cve-match', label: 'Matching against CVE database', status: 'pending' },
  { id: 'analyze', label: 'Analyzing exploitability', status: 'pending' },
  { id: 'finalize', label: 'Generating report', status: 'pending' },
];

// Helper Component for Tech Icons with Fallback
const TechIcon = ({ tech }: { tech: Technology }) => {
  const [imgError, setImgError] = useState(false);

  // If we have a URL and haven't errored
  if (tech.icon?.startsWith('http') && !imgError) {
    return (
      <img 
        src={tech.icon} 
        alt={tech.name} 
        className="w-7 h-7 object-contain opacity-90 dark:opacity-100"
        onError={() => setImgError(true)} 
      />
    );
  }

  // Fallback based on category
  const lowerCat = tech.category.toLowerCase();
  if (lowerCat.includes('framework') || lowerCat.includes('library')) return <Box size={24} />;
  if (lowerCat.includes('server') || lowerCat.includes('cloud')) return <Server size={24} />;
  return <Globe size={24} />;
};

export const Scanner: React.FC = () => {
  const [targetUrl, setTargetUrl] = useState('');
  const [status, setStatus] = useState<ScanStatus>(ScanStatus.IDLE);
  const [steps, setSteps] = useState<ScanStep[]>(STEPS);
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([]);
  const [technologies, setTechnologies] = useState<Technology[]>([]);
  const [activeTab, setActiveTab] = useState<'vulns' | 'techs'>('vulns');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleStartScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetUrl) return;

    let urlToScan = targetUrl;
    if (!urlToScan.startsWith('http')) {
        urlToScan = 'https://' + urlToScan;
        setTargetUrl(urlToScan);
    }

    setStatus(ScanStatus.SCANNING);
    setErrorMessage(null);
    setVulnerabilities([]);
    setTechnologies([]);
    setSteps(STEPS.map(s => ({ ...s, status: 'pending' })));

    try {
      const result = await performScan(urlToScan, (stepId) => {
         setSteps(prev => {
            const index = prev.findIndex(s => s.id === stepId);
            const newSteps = [...prev];
            for(let i=0; i<index; i++) {
                newSteps[i].status = 'completed';
            }
            if (index >= 0) newSteps[index].status = 'processing';
            return newSteps;
         });
      });

      setSteps(prev => prev.map(s => ({ ...s, status: 'completed' })));
      setVulnerabilities(result.vulnerabilities);
      setTechnologies(result.technologies);
      setStatus(ScanStatus.COMPLETE);
    } catch (error: any) {
      console.error(error);
      setErrorMessage(error.message || "Failed to connect. Please check the URL.");
      setStatus(ScanStatus.ERROR);
      setSteps(prev => prev.map(s => s.status === 'processing' ? { ...s, status: 'error' } : s));
    }
  };

  useEffect(() => {
    if (status === ScanStatus.COMPLETE && scrollRef.current) {
        scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [status]);

  const stats = {
     critical: vulnerabilities.filter(v => v.severity === Severity.CRITICAL).length,
     high: vulnerabilities.filter(v => v.severity === Severity.HIGH).length,
     medium: vulnerabilities.filter(v => v.severity === Severity.MEDIUM).length,
     low: vulnerabilities.filter(v => v.severity === Severity.LOW).length,
  };

  const getRiskScore = () => {
    // Simple mock calculation
    const base = 100;
    const penalty = (stats.critical * 25) + (stats.high * 15) + (stats.medium * 5) + (stats.low * 1);
    return Math.max(0, base - penalty);
  };

  return (
    <div className="space-y-8 pb-10">
      
      {/* Hero Section */}
      <div className="text-center space-y-4 py-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">
          Secure your infrastructure <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">
            before it's too late.
          </span>
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
          Enter a domain to run a comprehensive vulnerability assessment using our advanced CVE matching engine.
        </p>
      </div>

      {/* Input Card */}
      <div className="bg-white dark:bg-slate-800 p-2 rounded-2xl shadow-xl shadow-indigo-100 dark:shadow-none border border-gray-100 dark:border-slate-700 max-w-3xl mx-auto transform transition-all hover:scale-[1.01]">
        <form onSubmit={handleStartScan} className="flex flex-col sm:flex-row gap-2">
          <div className="flex-1 relative">
             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
               <Globe className="text-gray-400 dark:text-gray-500" size={22} />
             </div>
             <input
               type="text"
               placeholder="e.g. https://example-startup.com"
               className="block w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-slate-900 border border-transparent rounded-xl focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-gray-900 dark:text-white text-lg placeholder:text-gray-400 dark:placeholder:text-gray-600"
               value={targetUrl}
               onChange={(e) => setTargetUrl(e.target.value)}
               disabled={status === ScanStatus.SCANNING}
               required
             />
          </div>
          <button
            type="submit"
            disabled={status === ScanStatus.SCANNING || !targetUrl}
            className={`px-8 py-4 rounded-xl font-bold text-white text-lg flex items-center gap-2 shadow-lg transition-all min-w-[180px] justify-center
              ${status === ScanStatus.SCANNING 
                 ? 'bg-gray-800 dark:bg-gray-700 cursor-not-allowed opacity-80' 
                 : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:shadow-indigo-500/30 hover:-translate-y-0.5'}`}
          >
            {status === ScanStatus.SCANNING ? (
               <>
                 <Loader2 className="animate-spin" size={22} /> Scanning...
               </>
            ) : (
               <>
                 <Play size={22} fill="currentColor" /> Scan Now
               </>
            )}
          </button>
        </form>
      </div>

      {status === ScanStatus.SCANNING && (
        <div className="max-w-3xl mx-auto mt-4 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400 animate-pulse bg-gray-100/50 dark:bg-slate-800/50 inline-block px-4 py-1 rounded-full border border-gray-100 dark:border-slate-700">
               <ShieldCheck size={14} className="inline mr-1 -mt-0.5" /> 
               External scans utilize public proxy relays. Some enterprise firewalls may block this request.
            </p>
        </div>
      )}

      {/* Error State */}
      {status === ScanStatus.ERROR && (
          <div className="max-w-3xl mx-auto bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 p-6 rounded-2xl flex items-center gap-4 shadow-sm animate-in fade-in slide-in-from-bottom-2">
              <div className="bg-red-100 dark:bg-red-900/30 p-3 rounded-full text-red-600 dark:text-red-400">
                <ShieldAlert size={32} />
              </div>
              <div>
                  <h3 className="text-lg font-bold text-red-900 dark:text-red-300">Scan Terminated</h3>
                  <p className="text-red-700 dark:text-red-400 mt-1">{errorMessage}</p>
              </div>
              <button onClick={() => setStatus(ScanStatus.IDLE)} className="ml-auto text-sm font-semibold text-red-700 dark:text-red-400 hover:underline">
                  Try Again
              </button>
          </div>
      )}

      {/* Progress & Results Container */}
      {(status !== ScanStatus.IDLE && status !== ScanStatus.ERROR) && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
            
            {/* Left Column: Progress Timeline */}
            <div className="lg:col-span-4 space-y-6">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 sticky top-24 transition-colors">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                        <Clock className="text-indigo-600 dark:text-indigo-400" size={20} /> Execution Log
                    </h2>
                    <div className="relative pl-2">
                        {/* Timeline Line */}
                        <div className="absolute left-[15px] top-2 bottom-4 w-0.5 bg-gray-100 dark:bg-slate-700"></div>
                        
                        <div className="space-y-6 relative">
                        {steps.map((step, index) => (
                            <div key={step.id} className="flex items-start gap-4 relative">
                                <div className={`z-10 w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300
                                    ${step.status === 'completed' ? 'bg-green-500 border-green-500 text-white shadow-lg shadow-green-200 dark:shadow-none' : 
                                    step.status === 'processing' ? 'bg-white dark:bg-slate-800 border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 shadow-lg shadow-indigo-100 dark:shadow-none scale-110' :
                                    step.status === 'error' ? 'bg-red-100 dark:bg-red-900/20 border-red-500 text-red-600 dark:text-red-400' :
                                    'bg-gray-50 dark:bg-slate-900 border-gray-200 dark:border-slate-700 text-gray-300 dark:text-slate-600'}`}>
                                    {step.status === 'completed' ? <CheckCircle2 size={16} strokeWidth={3} /> :
                                    step.status === 'processing' ? <Loader2 size={16} className="animate-spin" /> :
                                    step.status === 'error' ? <ShieldAlert size={16} /> :
                                    <span className="text-xs font-bold">{index + 1}</span>}
                                </div>
                                <div className="pt-1">
                                    <p className={`font-semibold text-sm ${step.status === 'pending' ? 'text-gray-400 dark:text-gray-500' : 'text-gray-900 dark:text-gray-200'}`}>
                                        {step.label}
                                    </p>
                                    {step.status === 'processing' && (
                                        <p className="text-xs text-indigo-600 dark:text-indigo-400 animate-pulse font-medium mt-1">Processing...</p>
                                    )}
                                    {step.status === 'completed' && (
                                        <p className="text-xs text-green-600 dark:text-green-400 font-medium mt-1">Done</p>
                                    )}
                                </div>
                            </div>
                        ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Column: Results */}
            <div className="lg:col-span-8 space-y-6" ref={scrollRef}>
                {status === ScanStatus.COMPLETE ? (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        
                        {/* Summary Scorecard */}
                        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 p-6 md:p-8 relative overflow-hidden transition-colors">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-50 to-transparent dark:from-indigo-900/20 rounded-bl-[100px] pointer-events-none"></div>
                            
                            <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Security Assessment Complete</h2>
                                    <p className="text-gray-500 dark:text-gray-400 mb-6">Found <strong className="text-gray-900 dark:text-white">{vulnerabilities.length} vulnerabilities</strong> across <strong className="text-gray-900 dark:text-white">{technologies.length} technologies</strong>.</p>
                                    
                                    <div className="flex gap-4">
                                        <div className="flex flex-col items-center p-3 bg-red-50 dark:bg-red-900/20 rounded-xl min-w-[80px]">
                                            <span className="text-red-700 dark:text-red-400 font-bold text-2xl">{stats.critical}</span>
                                            <span className="text-red-600 dark:text-red-400 text-xs uppercase font-bold tracking-wider">Critical</span>
                                        </div>
                                        <div className="flex flex-col items-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-xl min-w-[80px]">
                                            <span className="text-orange-700 dark:text-orange-400 font-bold text-2xl">{stats.high}</span>
                                            <span className="text-orange-600 dark:text-orange-400 text-xs uppercase font-bold tracking-wider">High</span>
                                        </div>
                                        <div className="flex flex-col items-center p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl min-w-[80px]">
                                            <span className="text-amber-700 dark:text-amber-400 font-bold text-2xl">{stats.medium}</span>
                                            <span className="text-amber-600 dark:text-amber-400 text-xs uppercase font-bold tracking-wider">Med</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="relative">
                                    <div className="w-32 h-32 rounded-full border-8 border-gray-100 dark:border-slate-700 flex items-center justify-center relative">
                                        <div 
                                            className={`absolute inset-0 rounded-full border-8 border-transparent transition-all duration-1000 ${getRiskScore() > 80 ? 'border-t-green-500 border-r-green-500' : getRiskScore() > 60 ? 'border-t-yellow-500 border-r-yellow-500' : 'border-t-red-500 border-r-red-500'}`}
                                            style={{ transform: 'rotate(-45deg)' }}
                                        ></div>
                                        <div className="text-center">
                                            <span className="block text-3xl font-black text-gray-900 dark:text-white">{getRiskScore()}</span>
                                            <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Score</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tabs */}
                        <div className="flex p-1 bg-gray-200/50 dark:bg-slate-700/50 rounded-xl">
                            <button
                                onClick={() => setActiveTab('vulns')}
                                className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-bold transition-all shadow-sm
                                    ${activeTab === 'vulns' ? 'bg-white dark:bg-slate-600 text-indigo-600 dark:text-white shadow-md' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200/50 dark:hover:bg-slate-600/50 shadow-none'}`}
                            >
                                Vulnerabilities ({vulnerabilities.length})
                            </button>
                            <button
                                onClick={() => setActiveTab('techs')}
                                className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-bold transition-all shadow-sm
                                    ${activeTab === 'techs' ? 'bg-white dark:bg-slate-600 text-indigo-600 dark:text-white shadow-md' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200/50 dark:hover:bg-slate-600/50 shadow-none'}`}
                            >
                                Technology Stack ({technologies.length})
                            </button>
                        </div>

                        {/* Content Area */}
                        <div className="min-h-[400px]">
                            {activeTab === 'vulns' ? (
                                <div className="space-y-4">
                                    {vulnerabilities.length === 0 ? (
                                        <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl p-12 text-center">
                                            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                                                <ShieldCheck size={32} />
                                            </div>
                                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No Threats Detected</h3>
                                            <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                                                Based on public-facing headers and HTML analysis, no common CVEs matched against the detected technologies.
                                            </p>
                                        </div>
                                    ) : (
                                        vulnerabilities.map(vuln => (
                                            <VulnerabilityCard key={vuln.id} vulnerability={vuln} />
                                        ))
                                    )}
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {technologies.length === 0 ? (
                                        <div className="col-span-2 text-center py-12 text-gray-500 dark:text-gray-400 bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700">
                                            <Box size={40} className="mx-auto mb-3 opacity-50" />
                                            <p>No technologies could be fingerprint.</p>
                                        </div>
                                    ) : technologies.map((tech, idx) => (
                                        <div key={idx} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all flex items-start gap-4 group">
                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 border border-indigo-100 dark:border-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform overflow-hidden">
                                                <TechIcon tech={tech} />
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-start">
                                                    <h4 className="font-bold text-gray-900 dark:text-white text-lg">{tech.name}</h4>
                                                    <span className="text-xs font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded border border-green-100 dark:border-green-900/30">{tech.confidence}%</span>
                                                </div>
                                                <div className="text-sm text-gray-500 dark:text-gray-400 mb-2 font-medium">{tech.category}</div>
                                                <div className="inline-block px-2 py-0.5 bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 text-xs rounded font-mono border border-gray-200 dark:border-slate-600">
                                                    v{tech.version || 'Unknown'}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    /* Placeholder State while scanning */
                    <div className="bg-white/50 dark:bg-slate-800/50 border border-gray-200/60 dark:border-slate-700/60 border-dashed rounded-2xl h-[400px] flex items-center justify-center text-gray-400 dark:text-slate-600">
                        <div className="text-center">
                            <Search size={48} className="mx-auto mb-4 opacity-20" />
                            <p>Results will appear here...</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
      )}
    </div>
  );
};