import React from 'react';
import { SectionTitle } from '../components/SectionTitle';

export function Terms() {
  return (
    <div className="w-full bg-bg-main min-h-screen">
      <section className="pt-20 md:pt-32 pb-24 md:pb-[160px] px-5 md:px-8 lg:px-[72px]">
        <div className="max-w-[800px] mx-auto bg-bg-card border border-border-soft rounded-[32px] p-8 md:p-12 lg:p-16">
          <SectionTitle title="Termos de uso" />
          
          <div className="prose prose-lg text-text-secondary">
             <h3 className="text-[20px] font-heading font-extrabold text-bg-dark mt-8 mb-4">Uso do site</h3>
             <p className="mb-6 leading-relaxed">
               Este site tem como objetivo apresentar o portfólio e serviços da Filro na criação de páginas web e estruturas digitais para negócios locais. A navegação implica na aceitação destes termos básicos.
             </p>

             <h3 className="text-[20px] font-heading font-extrabold text-bg-dark mt-8 mb-4">Informações do portfólio</h3>
             <p className="mb-6 leading-relaxed">
               Os projetos apresentados no portfólio são modelos reais e publicados, criados com a finalidade de demonstração de capacidade técnica, estrutural e de design gráfico para diferentes nichos comerciais.
             </p>

             <h3 className="text-[20px] font-heading font-extrabold text-bg-dark mt-8 mb-4">Links externos</h3>
             <p className="mb-6 leading-relaxed">
               Os links disponibilizados no portfólio direcionam para páginas de demonstração fora deste domínio mantidas ativamente. Não nos responsabilizamos por indisponibilidade pontual nos provedores de hospedagem desses links.
             </p>

             <h3 className="text-[20px] font-heading font-extrabold text-bg-dark mt-8 mb-4">Orçamentos e serviços</h3>
             <p className="mb-6 leading-relaxed">
               A solicitação de um orçamento não configura contratação de serviços. Todos os projetos demandam alinhamento prévio, aprovação de escopo e definições comerciais independentes tratadas por contato direto (WhatsApp ou e-mail).
             </p>

             <h3 className="text-[20px] font-heading font-extrabold text-bg-dark mt-8 mb-4">Limitação de responsabilidade</h3>
             <p className="mb-6 leading-relaxed">
               A Filro garante a qualidade estrutural e visual dos projetos desenvolvidos conforme acordado, mas isentar-se de responsabilidade sobre o conteúdo final fornecido pelo cliente e a gestão posterior das páginas mantidas por terceiros após a entrega.
             </p>

             <h3 className="text-[20px] font-heading font-extrabold text-bg-dark mt-8 mb-4">Alterações nos termos</h3>
             <p className="mb-6 leading-relaxed">
               Reservamo-nos o direito de atualizar ou modificar estes Termos de Uso a qualquer momento, visando refletir melhorias nos serviços e adaptações às normas vigentes, sem aviso prévio. Recomendamos a revisão periódica.
             </p>

             <h3 className="text-[20px] font-heading font-extrabold text-bg-dark mt-8 mb-4">Contato</h3>
             <p className="mb-6 leading-relaxed">
               Dúvidas relacionadas a estes termos podem ser esclarecidas diretamente pelos canais oficiais de contato na respectiva página de Contato.
             </p>
          </div>
        </div>
      </section>
    </div>
  );
}
