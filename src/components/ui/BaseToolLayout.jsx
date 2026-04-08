import React, { useState } from 'react';
import { Search, Loader2, AlertCircle } from 'lucide-react';

const BaseToolLayout = ({ 
  title, 
  subtitle, 
  icon: Icon, 
  placeholder, 
  onSubmit, 
  isLoading, 
  error, 
  children 
}) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSubmit(inputValue.trim());
    }
  };

  return (
    <div className="animate-fade-in max-w-4xl mx-auto w-full">
      {/* Header */}
      <div className="mb-10 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-6 shadow-inner">
          <Icon size={32} />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">{title}</h1>
        <p className="text-textMuted text-lg max-w-2xl mx-auto">{subtitle}</p>
      </div>

      {/* Input Section */}
      <div className="glass-card p-6 md:p-8 mb-8 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-md h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        
        <form onSubmit={handleSubmit} className="relative">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-textMuted" />
              </div>
              <input
                type="text"
                className="input-field pl-12 h-14 text-lg"
                placeholder={placeholder}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <button 
              type="submit" 
              className="primary-btn h-14 min-w-[140px] flex items-center justify-center text-lg shadow-primary/20 shadow-lg"
              disabled={isLoading || !inputValue.trim()}
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin mr-2 h-5 w-5" />
                  Analyzing
                </>
              ) : (
                'Analyze'
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-8 p-4 bg-red-500/10 border border-red-500/50 rounded-xl flex items-start gap-3 animate-slide-up text-red-200">
          <AlertCircle className="shrink-0 mt-0.5" size={20} />
          <div>
            <h4 className="font-medium text-red-400">Error</h4>
            <p className="text-sm mt-1">{error}</p>
          </div>
        </div>
      )}

      {/* Result Container */}
      <div className={`transition-all duration-500 ${children ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
        {!isLoading && !error && children}
        
        {/* Skeleton UI when loading */}
        {isLoading && !children && (
          <div className="glass-card p-8 min-h-[300px] flex items-center justify-center">
            <div className="flex flex-col items-center text-textMuted">
              <Loader2 className="animate-spin h-10 w-10 text-primary mb-4" />
              <p>Gathering data...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BaseToolLayout;
