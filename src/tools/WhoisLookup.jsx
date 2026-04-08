import React, { useState } from 'react';
import { Search, Globe, Calendar, Server, Shield } from 'lucide-react';
import BaseToolLayout from '../components/ui/BaseToolLayout';
import { fetchWhoisInfo } from '../services/api';

const WhoisLookup = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const handleAnalyze = async (domain) => {
    setLoading(true);
    setError(null);
    setData(null);
    
    try {
      const result = await fetchWhoisInfo(domain);
      setData(result);
    } catch (err) {
      setError(err.message || 'Failed to fetch WHOIS information.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <BaseToolLayout
      title="WHOIS Lookup"
      subtitle="Discover ownership details, registration dates, and registrar information for any domain."
      icon={Search}
      placeholder="e.g., example.com"
      onSubmit={handleAnalyze}
      isLoading={loading}
      error={error}
    >
      {data && (
        <div className="glass-card p-6 md:p-8 animate-slide-up">
          <div className="flex items-center gap-4 mb-8 pb-6 border-b border-border/50">
            <div className="bg-primary/20 p-3 rounded-xl">
              <Globe className="text-primary w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{data.domainName}</h2>
              <p className="text-textMuted text-sm">Domain Information</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-6">
               <InfoItem icon={Shield} label="Registrar" value={data.registrar} />
               <InfoItem icon={Calendar} label="Registered On" value={data.registrationDate} />
               <InfoItem icon={Calendar} label="Expires On" value={data.expirationDate} />
            </div>
            <div className="space-y-6">
               <InfoItem 
                 icon={Server} 
                 label="Name Servers" 
                 value={data.nameServers.join('\n')} 
                 isMultiline 
               />
               <InfoItem icon={Shield} label="Status" value={data.status} />
            </div>
          </div>
        </div>
      )}
    </BaseToolLayout>
  );
};

const InfoItem = ({ icon: Icon, label, value, isMultiline }) => (
  <div className="flex gap-4">
    <div className="mt-1">
      <Icon className="w-5 h-5 text-textMuted" />
    </div>
    <div>
      <h4 className="text-sm font-medium text-textMuted mb-1">{label}</h4>
      {isMultiline ? (
        <pre className="text-textMain font-mono text-sm whitespace-pre-line">{value}</pre>
      ) : (
        <p className="text-textMain font-medium">{value}</p>
      )}
    </div>
  </div>
);

export default WhoisLookup;
