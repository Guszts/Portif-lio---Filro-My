import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from './Button';

interface PortfolioCardProps {
  key?: React.Key;
  title: string;
  segment: string;
  description: string;
  url: string;
  urlDisplay?: string;
  detailUrl?: string; // e.g. /portfolio/clinica
  tag?: string;
  index?: number;
  featured?: boolean;
}

export function PortfolioCard({ title, segment, description, url, urlDisplay, detailUrl, tag, index = 0, featured = false }: PortfolioCardProps) {
  
  // Create a placeholder visual to represent the project.
  // We use CSS composition instead of external images to ensure we have a clean look.
  const visualColorMap: Record<string, string> = {
    'Saúde': 'bg-primary-soft',
    'Alimentação': 'bg-[#FFF3E0]',
    'Serviços locais': 'bg-[#E3EDF3]',
    'Moda': 'bg-[#F5F5F5]',
    'Gastronomia': 'bg-[#FCF5EB]',
    'Pedidos': 'bg-[#FEEFEA]'
  };
  
  const bgColor = visualColorMap[segment] || 'bg-bg-soft';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.1, 0.4), ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col bg-bg-card border border-border-soft rounded-[32px] p-[22px] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover hover:border-border-strong w-full h-full"
    >
      {/* Mockup area */}
      <div 
        className={`w-full aspect-[16/10] rounded-[22px] overflow-hidden relative mb-[18px] ${bgColor} flex items-center justify-center p-6`}
      >
        <div className="w-full h-full bg-white rounded-lg shadow-sm border border-black/5 overflow-hidden flex flex-col transform transition-transform duration-500 group-hover:scale-[1.025]">
          <div className="h-6 bg-black/5 border-b border-black/5 flex items-center px-3 gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
            <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
            <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
          </div>
          <div className="flex-1 p-3 flex flex-col gap-3">
             <div className="h-4 w-1/3 bg-black/10 rounded-full" />
             <div className="h-2 w-full bg-black/5 rounded-full" />
             <div className="h-2 w-4/5 bg-black/5 rounded-full" />
             <div className="h-2 w-5/6 bg-black/5 rounded-full" />
          </div>
        </div>
      </div>

      <div className="flex flex-col flex-grow">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="px-3 py-1 bg-primary-soft text-primary-dark text-[13px] font-bold rounded-full">
            {segment}
          </span>
          {tag && (
            <span className="px-3 py-1 border border-border-soft text-text-muted text-[13px] font-medium rounded-full">
              {tag}
            </span>
          )}
        </div>
        
        <h3 className="text-[22px] md:text-[26px] font-heading font-extrabold text-text-main mb-3 leading-tight">
          {title}
        </h3>
        
        <p className="text-[15px] md:text-[16px] text-text-secondary leading-relaxed mb-6 flex-grow">
          {description}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mt-auto">
          {detailUrl ? (
            <>
              <Button href={url} variant="primary" className="w-full sm:w-auto px-6 h-11 text-[14px]">
                Link externo
              </Button>
              <Button to={detailUrl} variant="secondary" className="w-full sm:w-auto px-6 h-11 text-[14px]">
                Detalhes
              </Button>
            </>
          ) : (
            <Button href={url} variant="secondary" className="w-full h-11 text-[14px]">
              Ver modelo
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
