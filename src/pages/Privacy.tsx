import React from 'react';
import { SectionTitle } from '../components/SectionTitle';

export function Privacy() {
  return (
    <div className="w-full bg-bg-main min-h-screen">
      <section className="pt-20 md:pt-32 pb-24 md:pb-[160px] px-5 md:px-8 lg:px-[72px]">
        <div className="max-w-[800px] mx-auto bg-bg-card border border-border-soft rounded-[32px] p-8 md:p-12 lg:p-16">
          <SectionTitle title="Política de privacidade" />
          
          <div className="prose prose-lg text-text-secondary">
             <h3 className="text-[20px] font-heading font-extrabold text-bg-dark mt-8 mb-4">Dados coletados</h3>
             <p className="mb-6 leading-relaxed">
               Coletamos apenas informações fornecidas voluntariamente em nossos formulários de contato, como nome, nome do negócio, segmento, contato de WhatsApp, cidade e detalhes do projeto desejado para elaborar uma proposta adequada.
             </p>

             <h3 className="text-[20px] font-heading font-extrabold text-bg-dark mt-8 mb-4">Uso das informações</h3>
             <p className="mb-6 leading-relaxed">
               As informações são utilizadas estritamente para contato comercial, entendimento das necessidades tecnológicas do interessado, elaboração de propostas, e prestação dos serviços contratados. Não vendemos ou compartilhamos os dados de contato com terceiros sob nenhuma circunstância não autorizada.
             </p>

             <h3 className="text-[20px] font-heading font-extrabold text-bg-dark mt-8 mb-4">Formulários de contato</h3>
             <p className="mb-6 leading-relaxed">
               Para garantir agilidade, os dados do formulário podem formatar uma mensagem de WhatsApp para facilitar seu contato conosco. Ao utilizar essa função, você consente ativamente em iniciar a comunicação pelas plataformas citadas fornecendo seus dados e mensagem preenchida.
             </p>

             <h3 className="text-[20px] font-heading font-extrabold text-bg-dark mt-8 mb-4">Links externos</h3>
             <p className="mb-6 leading-relaxed">
               Este site integra links de portfólio externos que representam páginas reais operacionais sob nossa estrutura. Apesar de gerenciarmos essas páginas-modelo, recomendamos observar o ambiente próprio quando navegar externamente.
             </p>

             <h3 className="text-[20px] font-heading font-extrabold text-bg-dark mt-8 mb-4">Cookies e métricas básicas</h3>
             <p className="mb-6 leading-relaxed">
               O site poderá reter dados de tráfego anônimos para análise de desempenho e performance, sem reter detalhes pessoalmente identificáveis durante sessões ativas simples a menos que explicitamente indicado através de ferramentas adicionais que dependam de consentimento explícito em visitas futuras caso venhamos a implementar.
             </p>

             <h3 className="text-[20px] font-heading font-extrabold text-bg-dark mt-8 mb-4">Segurança</h3>
             <p className="mb-6 leading-relaxed">
               Adotamos práticas adequadas aos padrões para garantir a integridade dos formulários e dados fornecidos, sem no entanto invocar certificados estendidos ou integrações excessivas, com foco na comunicação e prestação do serviço sem guardar dados sigilosos por tempo indefinido.
             </p>

             <h3 className="text-[20px] font-heading font-extrabold text-bg-dark mt-8 mb-4">Direitos do usuário</h3>
             <p className="mb-6 leading-relaxed">
               O usuário pode entrar em contato conosco a qualquer instante e solicitar a exclusão do histórico de conversas ou informações compartilhadas para fins do orçamento diretamente em nossos canais de contato.
             </p>

             <h3 className="text-[20px] font-heading font-extrabold text-bg-dark mt-8 mb-4">Contato</h3>
             <p className="mb-6 leading-relaxed">
               Para quaisquer questionamentos em relação a esta Política de Privacidade, utilize nossos canais na respectiva página Contato informando ser a respeito de dúvidas de privacidade.
             </p>
          </div>
        </div>
      </section>
    </div>
  );
}
