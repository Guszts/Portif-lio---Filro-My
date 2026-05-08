import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '../components/SectionTitle';
import { PortfolioCard } from '../components/PortfolioCard';
import { projects } from '../data/projects';

export function Portfolio() {
  return (
    <div className="w-full bg-bg-soft">
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-5 md:px-8 lg:px-[72px]">
        <div className="max-w-[1240px] mx-auto text-center flex flex-col items-center">
          <SectionTitle 
            eyebrow="PORTFÓLIO"
            title="Modelos publicados para diferentes negócios locais."
            subtitle="Cada modelo mostra uma direção visual e estrutural para transformar uma presença simples em uma página mais profissional."
            alignment="center"
          />
        </div>
      </section>

      <section className="pb-24 md:pb-[160px] px-5 md:px-8 lg:px-[72px]">
        <div className="max-w-[1240px] mx-auto">
          {/* Filters (visually static for now as requested, just a display of segments) */}
          <motion.div 
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center justify-center gap-3 mb-16"
          >
            {["Todos", "Saúde", "Alimentação", "Serviços", "Moda", "Gastronomia", "Pedidos"].map((chip, i) => (
              <span 
                key={chip}
                className={`px-5 py-2.5 rounded-full text-[14px] font-bold cursor-default transition-colors border ${i === 0 ? 'bg-primary text-text-light border-primary' : 'bg-bg-card border-border-soft text-text-secondary hover:bg-bg-main'}`}
              >
                {chip}
              </span>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {projects.map((project, idx) => (
              <div key={project.slug} className="min-h-[500px]">
                <PortfolioCard 
                  index={idx}
                  title={project.title}
                  segment={project.category}
                  description={project.description}
                  url={project.url}
                  detailUrl={`/portfolio/${project.slug}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
