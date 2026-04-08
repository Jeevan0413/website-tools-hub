import React, { useState } from 'react';
import { Image, ExternalLink } from 'lucide-react';
import BaseToolLayout from '../components/ui/BaseToolLayout';

const ScreenshotPreview = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  const [targetUrl, setTargetUrl] = useState('');

  const handleAnalyze = async (url) => {
    setLoading(true);
    setError(null);
    setImageUrl(null);
    
    // Format the URL
    const formattedUrl = url.startsWith('http') ? url : `https://${url}`;
    setTargetUrl(formattedUrl);

    try {
      // Using microlink API for screenshot generation (Free public tier)
      // Usually works well without CORS since it's an image src
      const apiUrl = `https://api.microlink.io/?url=${encodeURIComponent(formattedUrl)}&screenshot=true&filter=screenshot.url`;
      
      const response = await fetch(apiUrl);
      if (!response.ok) throw new Error('Failed to capture screenshot');
      
      const data = await response.json();
      if (data.status === 'success' && data.data.screenshot) {
        setImageUrl(data.data.screenshot.url);
      } else {
        throw new Error('Screenshot not available');
      }
    } catch (err) {
      // Fallback or Display error
      setError(err.message || 'Could not generate a screenshot for this URL.');
    } finally {
      // Small artificial delay to show loading state nicely
      setTimeout(() => setLoading(false), 500);
    }
  };

  return (
    <BaseToolLayout
      title="Website Screenshot"
      subtitle="Instantly generate high-quality screenshots of any webpage."
      icon={Image}
      placeholder="e.g., https://example.com"
      onSubmit={handleAnalyze}
      isLoading={loading}
      error={error}
    >
      {imageUrl && (
        <div className="glass-card p-4 animate-slide-up relative bg-surface/50 border border-border/80">
          <div className="flex items-center justify-between mb-4 px-2">
            <h3 className="font-medium text-textMain truncate mr-4">{targetUrl}</h3>
            <a 
              href={imageUrl} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-2 text-sm text-primary hover:text-primaryHover transition-colors"
            >
              Open Full
              <ExternalLink size={16} />
            </a>
          </div>
          
          <div className="rounded-xl overflow-hidden shadow-2xl border border-border">
            {/* Added loading placeholder behind the image */}
            <div className="aspect-video bg-background animate-pulse flex items-center justify-center absolute inset-0 -z-10 mt-14 rounded-xl"></div>
            <img 
              src={imageUrl} 
              alt={`Screenshot of ${targetUrl}`} 
              className="w-full h-auto object-cover rounded-xl"
              onLoad={(e) => { e.target.previousSibling.style.display = 'none'; }}
            />
          </div>
        </div>
      )}
    </BaseToolLayout>
  );
};

export default ScreenshotPreview;
