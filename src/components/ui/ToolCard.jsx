import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const ToolCard = ({ title, description, icon: Icon, path, colorClass }) => {
  return (
    <Link to={path} className="group block h-full">
      <div className="glass-card h-full p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 border border-border/50 hover:border-border overflow-hidden relative">
        
        {/* Background gradient blob purely for aesthetics */}
        <div className={`absolute -right-12 -top-12 w-32 h-32 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity ${colorClass}`}></div>

        <div className="flex flex-col h-full z-10 relative">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-sm ${colorClass} bg-opacity-10 text-opacity-90`}>
            <Icon size={24} className="opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
          </div>
          
          <h3 className="text-xl font-bold mb-2 text-textMain group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-textMuted text-sm leading-relaxed mb-6 flex-grow">
            {description}
          </p>
          
          <div className="mt-auto flex items-center text-sm font-semibold text-primary group-hover:text-primaryHover">
            Try Tool 
            <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ToolCard;
