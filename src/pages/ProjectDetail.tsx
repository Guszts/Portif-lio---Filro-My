import React, { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { Button } from '../components/Button';

export function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find(p => p.slug === slug);

  useEffect(() => {
    // Prevent scrolling on the background body while previewing
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  return (
    <div className="fixed inset-0 z-[9999] bg-bg-main flex flex-col">
      {/* Top Bar Previewer */}
      <div className="h-16 md:h-[72px] bg-bg-dark text-text-light flex items-center justify-between px-5 md:px-8 border-b border-border-strong flex-shrink-0">
        <div className="flex items-center">
          <Link 
            to="/portfolio" 
            className="flex items-center gap-2 text-[rgba(255,255,255,0.7)] hover:text-white transition-colors text-[14px] md:text-[15px] font-semibold"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6"/>
            </svg>
            Voltar ao Portfólio
          </Link>
        </div>
        
        <div className="hidden md:flex flex-col items-center justify-center flex-1">
          <span className="font-heading font-bold text-[16px] text-white tracking-wide">
            {project.title}
          </span>
          <a 
            href={project.url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-[13px] text-[rgba(255,255,255,0.6)] hover:text-accent-warm transition-colors"
          >
            {project.urlDisplay ? project.urlDisplay : project.url} ↗
          </a>
        </div>

        <div className="flex items-center justify-end">
          <Button 
            href={project.url} 
            variant="primary" 
            className="!h-10 !px-4 md:!px-6 !text-[13px] md:!text-[14px] !bg-primary hover:!bg-primary-dark"
          >
            Abrir original
          </Button>
        </div>
      </div>
      
      {/* Container for the iframe */}
      <div className="flex-1 w-full bg-[#f0f0f0] relative">
        <iframe 
          src={project.url}
          className="w-full h-full border-none"
          title={`Visualização de ${project.title}`}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        />
      </div>
    </div>
  );
}
