import React from 'react';
import { Search, Activity, Link as LinkIcon, Image, Sparkles } from 'lucide-react';
import ToolCard from '../components/ui/ToolCard';

const Home = () => {
  const tools = [
    {
      title: "Domain WHOIS Lookup",
      description: "Discover domain ownership details, registration and expiry dates, and registrar information instantly.",
      icon: Search,
      path: "/whois",
      colorClass: "bg-blue-500 text-blue-500",
    },
    {
      title: "Website Speed Test",
      description: "Analyze the load time and performance metrics of any website to optimize for better user experience.",
      icon: Activity,
      path: "/speed-test",
      colorClass: "bg-emerald-500 text-emerald-500",
    },
    {
      title: "Redirect Checker",
      description: "Trace the path of a URL to see the full redirect chain and ensure URLs successfully lead to the final destination.",
      icon: LinkIcon,
      path: "/redirect",
      colorClass: "bg-purple-500 text-purple-500",
    },
    {
      title: "Website Screenshot",
      description: "Generate a beautiful snapshot of any website or page directly from its URL without visiting it.",
      icon: Image,
      path: "/screenshot",
      colorClass: "bg-orange-500 text-orange-500",
    }
  ];

  return (
    <div className="animate-fade-in flex flex-col items-center">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-16 mt-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-border text-sm font-medium text-primary mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <Sparkles size={16} />
          <span>Professional Web Toolkit</span>
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 animate-slide-up text-balance" style={{ animationDelay: '0.2s' }}>
          Everything you need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">analyze websites</span>
        </h1>
        <p className="text-lg text-textMuted max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.3s' }}>
          Access powerful tools for domain lookups, speed testing, redirect chains, and real-time website screenshots all in one clean, unified dashboard.
        </p>
      </div>

      {/* Tools Grid */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
        {tools.map((tool, index) => (
          <ToolCard key={index} {...tool} />
        ))}
      </div>
      
      {/* Informational banner */}
      <div className="w-full mt-24 glass-card p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 rounded-3xl animate-slide-up" style={{ animationDelay: '0.5s' }}>
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-3">Built for Developers & SEO Experts</h2>
          <p className="text-textMuted">Stop using multiple clunky sites with ads. Get the clean, fast data you need instantly.</p>
        </div>
        <div className="flex flex-wrap gap-3">
           <span className="px-4 py-2 bg-surface rounded-lg border border-border text-sm font-medium">No Ads</span>
           <span className="px-4 py-2 bg-surface rounded-lg border border-border text-sm font-medium">Lighting Fast</span>
           <span className="px-4 py-2 bg-surface border-primary/30 border text-primary rounded-lg text-sm font-medium">100% Free</span>
        </div>
      </div>
    </div>
  );
};

export default Home;
