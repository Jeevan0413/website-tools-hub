import React, { useState } from 'react';
import { Link as LinkIcon, ArrowRight, CheckCircle, AlertTriangle } from 'lucide-react';
import BaseToolLayout from '../components/ui/BaseToolLayout';
import { fetchRedirectChain } from '../services/api';

const RedirectChecker = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const handleAnalyze = async (url) => {
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const result = await fetchRedirectChain(url);
      setData(result);
    } catch (err) {
      setError(err.message || 'Failed to check redirects.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    if (status >= 200 && status < 300) return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30';
    if (status >= 300 && status < 400) return 'text-orange-500 bg-orange-500/10 border-orange-500/30';
    return 'text-red-500 bg-red-500/10 border-red-500/30';
  };

  return (
    <BaseToolLayout
      title="Redirect Checker"
      subtitle="Ensure your URLs lead to the correct destination and uncover hidden redirect hops."
      icon={LinkIcon}
      placeholder="e.g., http://example.com"
      onSubmit={handleAnalyze}
      isLoading={loading}
      error={error}
    >
      {data && (
        <div className="glass-card p-6 py-8 md:p-10 animate-slide-up">
           <div className="flex items-center justify-between mb-8 pb-6 border-b border-border/50">
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-textMain to-textMuted bg-clip-text text-transparent">Redirect Chain</h3>
                <p className="text-textMuted text-sm mt-1">{data.chain.length} hops detected</p>
              </div>
           </div>

           <div className="space-y-4">
             {data.chain.map((hop, index) => (
                <div key={index} className="flex gap-4">
                  {/* Timeline segment */}
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-sm font-bold z-10 ${getStatusColor(hop.status)}`}>
                       {hop.status}
                    </div>
                    {index < data.chain.length - 1 && (
                      <div className="w-0.5 h-16 bg-border/80 my-1"></div>
                    )}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 bg-surface/40 border border-border/50 rounded-xl p-4 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-1">
                       {hop.status >= 300 && hop.status < 400 ? <ArrowRight size={16} className="text-textMuted" /> : 
                        hop.status >= 200 && hop.status < 300 ? <CheckCircle size={16} className="text-emerald-500" /> : 
                        <AlertTriangle size={16} className="text-red-500" />}
                       <span className="text-textMuted text-xs font-medium uppercase tracking-wider">
                         {hop.status === 200 ? 'Final Destination' : `Hop ${index + 1}`}
                       </span>
                    </div>
                    <p className="text-textMain font-mono font-medium truncate" title={hop.url}>
                      {hop.url}
                    </p>
                  </div>
                </div>
             ))}
           </div>
        </div>
      )}
    </BaseToolLayout>
  );
};

export default RedirectChecker;
