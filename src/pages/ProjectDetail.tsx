import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import { Button } from '../components/Button';
import { SectionTitle } from '../components/SectionTitle';

export function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find(p => p.slug === slug);

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  const relatedProjects = projects.filter(p => p.slug !== slug).slice(0, 3);

  return (
    <div className="w-full bg-bg-main">
      {/* Detail Hero */}
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-5 md:px-8 lg:px-[72px] bg-bg-card border-b border-border-soft overflow-hidden relative">
        {/* Decorative background shapes */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent-warm/5 rounded-full blur-[80px] -translate-x-1/3 translate-y-1/3 pointer-events-none" />

        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10 items-center">
          <div>
            <motion.div
               initial={{ opacity: 0, y: 16 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.5 }}
               className="mb-8 flex flex-wrap gap-3"
            >
              <span className="px-4 py-1.5 bg-primary-soft text-primary-dark font-bold text-[14px] rounded-full">
                {project.category}
              </span>
              <span className="px-4 py-1.5 border border-border-strong text-text-muted font-bold text-[14px] rounded-full">
                Modelo publicado para demonstração visual e estrutural.
              </span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-[40px] md:text-[56px] lg:text-[68px] font-heading font-extrabold text-text-main leading-tight tracking-tight mb-6"
            >
              {project.detailTitle}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-[18px] md:text-[20px] text-text-secondary leading-relaxed mb-10 max-w-xl"
            >
              {project.description}
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button href={project.url} variant="primary" className="h-14 px-8">
                Ver projeto publicado
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="w-full aspect-[4/3] bg-bg-soft rounded-[32px] border border-border-soft flex items-center justify-center p-8 lg:p-12 shadow-sm"
          >
             <div className="w-full h-full bg-white rounded-xl shadow-medium border border-border-soft flex flex-col overflow-hidden">
                <div className="h-6 bg-border-soft/30 border-b border-border-soft flex items-center px-4 gap-1.5">
                   <div className="w-2.5 h-2.5 rounded-full bg-border-strong" />
                   <div className="w-2.5 h-2.5 rounded-full bg-border-strong" />
                   <div className="w-2.5 h-2.5 rounded-full bg-border-strong" />
                </div>
                <div className="flex-1 p-6 flex flex-col gap-6">
                   <div className="w-32 h-6 bg-border-soft rounded" />
                   <div className="w-full h-4 bg-border-soft/50 rounded" />
                   <div className="w-4/5 h-4 bg-border-soft/50 rounded" />
                   <div className="w-3/4 h-4 bg-border-soft/50 rounded" />
                   <div className="mt-4 grid grid-cols-2 gap-4">
                     <div className="aspect-video bg-border-soft/50 rounded" />
                     <div className="aspect-video bg-border-soft/50 rounded" />
                   </div>
                </div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Overview & Sections */}
      <section className="py-20 md:py-[120px] px-5 md:px-8 lg:px-[72px]">
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16 lg:gap-24">
          
          <div>
            <h2 className="text-[28px] md:text-[36px] font-heading font-extrabold text-bg-dark mb-8">
              Estrutura sugerida
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.usefulSections.map((sec, i) => (
                <div key={i} className="bg-bg-card border border-border-soft p-5 rounded-2xl flex items-center gap-4">
                  <span className="w-8 h-8 rounded-full bg-primary-soft text-primary-dark font-bold flex items-center justify-center text-[14px]">
                    {i + 1}
                  </span>
                  <span className="font-semibold text-text-main text-[16px]">{sec}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-bg-card rounded-[32px] p-8 md:p-10 border border-border-soft flex flex-col h-fit">
            <h3 className="text-[24px] font-heading font-extrabold text-bg-dark mb-4">Práticas Adotadas</h3>
            <p className="text-[16px] text-text-secondary leading-relaxed mb-8">
              Este modelo foi desenvolvido com foco em acessibilidade, semântica e performance com o intuito de ser uma base sólida para a categoria.
            </p>
          </div>

        </div>
      </section>

      {/* Related Projects */}
      <section className="py-20 md:py-[120px] bg-bg-soft border-t border-border-soft px-5 md:px-8 lg:px-[72px]">
         <div className="max-w-[1240px] mx-auto">
            <h2 className="text-[28px] md:text-[36px] font-heading font-extrabold text-bg-dark mb-12">
              Outros modelos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {relatedProjects.map(p => (
                 <Link 
                   key={p.slug}
                   to={`/portfolio/${p.slug}`}
                   className="bg-bg-card border border-border-soft rounded-[28px] p-6 hover:shadow-soft hover:border-border-strong hover:-translate-y-1 transition-all duration-300 block group"
                 >
                   <span className="inline-block px-3 py-1 bg-bg-soft text-text-muted text-[12px] font-bold uppercase tracking-wider rounded-full mb-4">
                     {p.category}
                   </span>
                   <h3 className="text-[20px] font-heading font-extrabold text-bg-dark mb-2 group-hover:text-primary transition-colors">
                     {p.title}
                   </h3>
                   <p className="text-[15px] text-text-secondary line-clamp-2">
                     {p.description}
                   </p>
                 </Link>
              ))}
            </div>
         </div>
      </section>
    </div>
  );
}
