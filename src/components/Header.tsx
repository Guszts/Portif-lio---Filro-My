import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { Button } from './Button';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);
  
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: 'Início', path: '/' },
    { name: 'Portfólio', path: '/portfolio' }
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        isScrolled
          ? "h-20 lg:h-[84px] bg-[rgba(246,244,238,0.82)] backdrop-blur-md border-b text-border-soft shadow-soft"
          : "h-20 lg:h-[92px] bg-transparent border-b border-transparent"
      )}
    >
      <div className="max-w-[1240px] mx-auto px-5 md:px-8 lg:px-[72px] h-full flex items-center justify-between">
        
        {/* Left: Logo */}
        <Link 
          to="/" 
          className="text-[22px] font-heading font-extrabold text-bg-dark tracking-tight hover:opacity-80 transition-opacity"
        >
          Filro
        </Link>

        {/* Center: Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-[15px] font-semibold transition-all duration-200 relative group",
                  isActive ? "text-primary" : "text-text-main hover:text-primary"
                )}
              >
                {link.name}
                <span 
                  className={cn(
                    "absolute -bottom-1 left-0 h-[2px] bg-primary transition-all duration-300",
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right: Empty for pure portfolio */}
        <div className="hidden lg:flex items-center gap-6">
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden flex items-center justify-center text-bg-dark text-[15px] font-semibold h-10 px-3 rounded-md hover:bg-[rgba(8,43,58,0.05)] transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Alternar menu"
        >
          {isMobileMenuOpen ? 'Fechar' : 'Menu'}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={cn(
          "fixed inset-0 top-[76px] bg-bg-main z-40 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col h-full px-6 py-8 gap-8">
          <nav className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-[24px] font-heading font-bold",
                  location.pathname === link.path ? "text-primary" : "text-text-main"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          
          <div className="mt-auto pb-12 flex justify-center">
            {/* CTA omitted to keep purely as a portfolio */}
          </div>
        </div>
      </div>
    </header>
  );
}
