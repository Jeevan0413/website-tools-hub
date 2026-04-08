import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface via-background to-background">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {children}
      </main>
      <footer className="w-full text-center py-6 text-sm text-textMuted border-t border-border/50 bg-background/50 backdrop-blur-sm">
        <p>© {new Date().getFullYear()} Website Tools Hub. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;
