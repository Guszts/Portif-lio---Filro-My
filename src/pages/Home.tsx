import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '../components/Button';
import { SectionTitle } from '../components/SectionTitle';
import { PortfolioCard } from '../components/PortfolioCard';
import { projects } from '../data/projects';

export function Home() {
  const { scrollY } = useScroll();
  const brushY = useTransform(scrollY, [0, 1000], [0, 150]);

  return (
    <div className="w-full relative">
      {/* Hero Section */}
      <section className="relative w-full min-h-[calc(100vh-80px)] lg:min-h-[calc(100vh-92px)] flex items-center overflow-hidden bg-bg-main pt-12 pb-24 md:pt-0">
        <div className="max-w-[1240px] mx-auto px-5 md:px-8 lg:px-[72px] w-full grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-8 relative z-10">
          
          {/* Left Column */}
          <div className="flex flex-col justify-center max-w-2xl">
            <motion.h1 
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-[40px] md:text-[56px] lg:text-[76px] xl:text-[88px] font-heading font-extrabold text-text-main leading-[0.96] tracking-[-0.04em] mb-6 md:mb-8"
            >
              Portfólio online de referências web.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-[16px] md:text-[19px] lg:text-[21px] text-text-secondary leading-[1.65] mb-8 lg:mb-12 max-w-[540px]"
            >
              Coleção de modelos de sites e páginas focadas na apresentação clara, estrutura responsiva e experiência otimizada para diferentes segmentos locais.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row gap-4 mb-10"
            >
              <Button to="/portfolio" variant="primary" className="w-full sm:w-auto h-[56px] px-8 text-[16px]">
                Explorar portfólio
              </Button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-4 text-[14px] font-semibold text-text-muted mt-auto flex-wrap"
            >
              <span>6 modelos publicados</span>
              <span className="w-1.5 h-1.5 rounded-full bg-border-strong" />
              <span>Layout responsivo</span>
            </motion.div>
          </div>

          {/* Right Column (Visual) */}
          <div className="relative pt-12 lg:pt-0 hidden md:flex items-center justify-center">
            <motion.div style={{ y: brushY }} className="absolute -right-20 top-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] z-0" />
            <motion.div className="absolute -left-10 bottom-1/4 w-[400px] h-[400px] bg-accent-warm/15 rounded-full blur-[90px] z-0" />
            
            {/* Mockup composition */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full aspect-square md:aspect-[4/3] flex items-center justify-center"
            >
              {/* Laptop base */}
              <div className="relative w-[85%] aspect-[16/10] bg-white rounded-t-[20px] rounded-b-[4px] shadow-medium border border-border-soft overflow-hidden -ml-12 -mt-12 flex flex-col">
                 <div className="h-5 bg-bg-soft flex items-center px-4 gap-1.5 border-b border-border-soft">
                   <div className="w-2.5 h-2.5 rounded-full bg-border-strong" />
                   <div className="w-2.5 h-2.5 rounded-full bg-border-strong" />
                   <div className="w-2.5 h-2.5 rounded-full bg-border-strong" />
                 </div>
                 {/* Internal Fake UI */}
                 <div className="flex-grow bg-bg-main p-6 flex flex-col gap-6">
                    <div className="flex justify-between items-center">
                      <div className="w-24 h-6 bg-border-soft rounded" />
                      <div className="flex gap-4">
                        <div className="w-16 h-3 bg-border-soft rounded" />
                        <div className="w-16 h-3 bg-border-soft rounded" />
                      </div>
                    </div>
                    <div className="flex gap-6 mt-4">
                      <div className="w-1/2 flex flex-col gap-4">
                        <div className="w-3/4 h-8 bg-text-main/10 rounded" />
                        <div className="w-full h-3 bg-border-soft rounded" />
                        <div className="w-5/6 h-3 bg-border-soft rounded" />
                        <div className="w-32 h-10 bg-primary/20 rounded-full mt-4" />
                      </div>
                      <div className="w-1/2 bg-white rounded-xl border border-border-soft aspect-[4/3]" />
                    </div>
                 </div>
              </div>

              {/* Decorative side block */}
              <div className="absolute top-1/4 -right-4 bg-bg-card border border-border-soft rounded-2xl p-4 shadow-medium max-w-[180px] hidden lg:block">
                <p className="text-[13px] font-semibold text-text-main leading-snug">
                  Múltiplos formatos em um único lugar.
                </p>
              </div>

              {/* Decorative numeric block */}
              <div className="absolute bottom-1/4 -left-8 bg-bg-card border border-border-soft shadow-medium rounded-2xl p-5 flex flex-col items-center justify-center min-w-[140px] z-20">
                <span className="text-[56px] font-heading font-extrabold text-primary leading-none mb-1">
                  6
                </span>
                <span className="text-[12px] font-bold text-text-muted uppercase tracking-wider text-center">
                  Modelos<br/>Publicados
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfólio Preview */}
      <section className="py-24 md:py-[160px] bg-bg-soft border-t border-border-soft">
        <div className="max-w-[1240px] mx-auto px-5 md:px-8 lg:px-[72px]">
           <SectionTitle 
              eyebrow="PORTFÓLIO ESTRUTURAL"
              title="Referências publicadas e acessíveis."
              subtitle="Veja exemplos focados na estrutura visual, organização e adaptação para cada tipo de setor."
              alignment="center"
              className="mx-auto"
           />

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
             {projects.slice(0, 6).map((project, idx) => (
                <PortfolioCard 
                  key={project.slug}
                  index={idx}
                  title={project.title}
                  segment={project.category}
                  description={project.description}
                  url={project.url}
                  detailUrl={`/portfolio/${project.slug}`}
                  tag="Modelo publicado"
                />
             ))}
           </div>

           <div className="flex flex-col sm:flex-row justify-center gap-4">
             <Button to="/portfolio" variant="primary">
               Ver portfólio completo
             </Button>
           </div>
        </div>
      </section>

      {/* Honest proof */}
      <section className="px-5 md:px-8 lg:px-[72px] bg-bg-main py-24 md:py-[160px]">
        <div className="max-w-[1240px] mx-auto bg-bg-dark rounded-[40px] md:rounded-[64px] p-10 md:p-16 lg:p-24 relative overflow-hidden shadow-medium">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[150%] bg-white/[0.03] rotate-12 pointer-events-none" />
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary rounded-full blur-[100px] opacity-20 pointer-events-none" />
          <div className="absolute bottom-[-100px] right-[-100px] w-[200px] h-[200px] bg-accent-warm rounded-full blur-[80px] opacity-15 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10 w-full items-center">
             <div>
                <h2 className="text-[32px] md:text-[48px] font-heading font-extrabold text-text-light leading-[1.05] tracking-tight mb-6">
                  Prova real de design visual.
                </h2>
                <p className="text-[17px] md:text-[20px] text-[rgba(255,255,255,0.85)] leading-[1.65] mb-10">
                  Sem a necessidade do uso de avaliações terceirizadas – a própria galeria atesta os princípios estéticos, o aproveitamento do layout e a versatilidade na hora de elaborar estruturas diversificadas.
                </p>
                <Button to="/portfolio" variant="light" className="w-full sm:w-auto px-8 h-14">
                  Visualizar projetos
                </Button>
             </div>
             
             <div className="flex flex-col gap-6 w-full max-w-[400px] lg:ml-auto">
                {[
                  "6 projetos listados",
                  "Múltiplos setores representados",
                  "Desenho gráfico voltado à clareza"
                ].map(point => (
                   <div key={point} className="flex items-center gap-4 border-b border-[rgba(255,255,255,0.15)] pb-6 last:border-0 last:pb-0">
                      <div className="w-3 h-3 bg-accent-warm rounded-full flex-shrink-0" />
                      <span className="text-[18px] md:text-[22px] font-heading font-bold text-text-light">{point}</span>
                   </div>
                ))}
             </div>
          </div>
        </div>
      </section>

    </div>
  );
}
