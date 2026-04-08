import React, { useState } from 'react';
import { Activity, Zap, Clock, Maximize, Gauge } from 'lucide-react';
import BaseToolLayout from '../components/ui/BaseToolLayout';
import { fetchSpeedTest } from '../services/api';

const SpeedTest = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const handleAnalyze = async (url) => {
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const result = await fetchSpeedTest(url);
      setData(result);
    } catch (err) {
      setError(err.message || 'Failed to analyze website speed.');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-emerald-500 border-emerald-500/50';
    if (score >= 50) return 'text-orange-500 border-orange-500/50';
    return 'text-red-500 border-red-500/50';
  };

  return (
    <BaseToolLayout
      title="Website Speed Test"
      subtitle="Analyze loading times and core web vitals to ensure perfect performance."
      icon={Activity}
      placeholder="e.g., https://example.com"
      onSubmit={handleAnalyze}
      isLoading={loading}
      error={error}
    >
      {data && (
        <div className="glass-card p-6 md:p-8 animate-slide-up">
          {/* Main Score Area */}
          <div className="flex flex-col items-center justify-center mb-10 pb-8 border-b border-border/50">
            <div className={`w-32 h-32 rounded-full border-4 flex flex-col items-center justify-center font-bold mb-4 shadow-[0_0_30px_rgba(0,0,0,0.1)] shadow-current ${getScoreColor(data.performanceScore)}`}>
               <span className="text-4xl">{data.performanceScore}</span>
            </div>
            <h3 className="text-xl font-bold text-textMain">Performance Score</h3>
            <p className="text-textMuted text-sm mt-1">{data.url}</p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <MetricCard icon={Zap} label="First Contentful Paint" value={data.fcp} />
             <MetricCard icon={Maximize} label="Largest Contentful Paint" value={data.lcp} />
             <MetricCard icon={Gauge} label="Speed Index" value={data.speedIndex} />
             <MetricCard icon={Clock} label="Cumulative Layout Shift" value={data.cls} />
          </div>
        </div>
      )}
    </BaseToolLayout>
  );
};

const MetricCard = ({ icon: Icon, label, value }) => (
  <div className="bg-surface/50 border border-border rounded-xl p-5 flex items-center justify-between">
    <div className="flex items-center gap-3">
      <div className="p-2 bg-background rounded-lg border border-border/50 text-textMuted">
        <Icon size={18} />
      </div>
      <h4 className="text-sm font-medium text-textMuted">{label}</h4>
    </div>
    <span className="text-lg font-semibold text-textMain">{value}</span>
  </div>
);

export default SpeedTest;
