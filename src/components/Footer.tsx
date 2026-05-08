import React from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-bg-dark text-text-light pt-16 md:pt-[88px] pb-8 md:pb-10 px-5 md:px-8 lg:px-[72px]">
      <div className="max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          <div className="lg:col-span-1">
            <span className="block text-[24px] font-heading font-extrabold mb-4 text-text-light">
              Filro
            </span>
            <p className="text-[15px] leading-relaxed text-[rgba(255,255,255,0.72)] pr-4">
              Portfólio online com modelos de referência.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-[16px] mb-5 tracking-wide">
              Navegação
            </h4>
            <ul className="flex flex-col gap-3">
              {['Início', 'Portfólio'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item === 'Início' ? '/' : `/${item.toLowerCase().replace('ç', 'c').replace('í', 'i')}`}
                    className="text-[rgba(255,255,255,0.72)] hover:text-accent-warm transition-colors !duration-200 text-[15px]"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[16px] mb-5 tracking-wide">
              Projetos
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { name: 'Clínica', path: 'clinica' }, 
                { name: 'Padaria', path: 'padaria' }, 
                { name: 'Mecânica', path: 'mecanica' }, 
                { name: 'Roupas', path: 'roupas' }, 
                { name: 'Restaurante', path: 'restaurante' }, 
                { name: 'Hamburgueria', path: 'hamburgueria' }
              ].map((item) => (
                <li key={item.name}>
                  <Link 
                    to={`/portfolio/${item.path}`}
                    className="text-[rgba(255,255,255,0.72)] hover:text-accent-warm transition-colors !duration-200 text-[15px]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[16px] mb-5 tracking-wide">
              Legal
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { name: 'Termos de uso', path: 'termos' }, 
                { name: 'Política de privacidade', path: 'privacidade' }
              ].map((item) => (
                <li key={item.name}>
                  <Link 
                    to={`/${item.path}`}
                    className="text-[rgba(255,255,255,0.72)] hover:text-accent-warm transition-colors !duration-200 text-[15px]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-[rgba(255,255,255,0.1)] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[rgba(255,255,255,0.72)] text-[14px]">
            &copy; {new Date().getFullYear()} Filro. Todos os direitos reservados.
          </p>
          <p className="text-[rgba(255,255,255,0.72)] text-[14px]">
            Portfólio de modelos publicados para demonstração visual e comercial.
          </p>
        </div>
      </div>
    </footer>
  );
}
