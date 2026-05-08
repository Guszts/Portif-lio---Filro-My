import React from 'react';
import { cn } from '@/src/lib/utils';
import { motion } from 'framer-motion';

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  alignment?: 'left' | 'center';
  className?: string;
  light?: boolean;
}

export function SectionTitle({ eyebrow, title, subtitle, alignment = 'left', className, light = false }: SectionTitleProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn("flex flex-col gap-4 md:gap-5 mb-12 md:mb-16", alignment === 'center' ? 'items-center text-center' : 'items-start text-left', className)}
    >
      {eyebrow && (
        <span className={cn("text-[13px] md:text-[15px] font-bold tracking-wider uppercase", light ? "text-primary-soft" : "text-primary") }>
          {eyebrow}
        </span>
      )}
      <h2 className={cn("text-[32px] md:text-[42px] lg:text-[52px] xl:text-[60px] leading-[1.05] font-extrabold max-w-[800px]", light ? "text-text-light" : "text-text-main")}>
        {title}
      </h2>
      {subtitle && (
        <p className={cn("text-[16px] md:text-[18px] lg:text-[20px] max-w-[640px] leading-[1.65]", light ? "text-[rgba(255,255,255,0.85)]" : "text-text-secondary")}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
