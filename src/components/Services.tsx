import { Globe, Megaphone, ShoppingCart, TrendingUp, Wrench } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Globe,
      title: 'Site Institucional',
      description: 'Site completo para apresentar sua empresa de forma profissional',
      features: [
        'Design personalizado',
        'Páginas ilimitadas',
        'Formulário de contato',
        'Integração WhatsApp',
        'Otimização SEO',
      ],
    },
    {
      icon: Megaphone,
      title: 'Landing Page',
      description: 'Página focada em conversão para campanhas e lançamentos',
      features: [
        'Design otimizado para conversão',
        'Formulário de captura',
        'Integração com ferramentas de marketing',
        'Countdown timer',
        'Analytics configurado',
      ],
    },
    {
      icon: ShoppingCart,
      title: 'Loja Básica',
      description: 'E-commerce simples para começar a vender online',
      features: [
        'Catálogo de produtos',
        'Carrinho de compras',
        'Integração pagamentos',
        'Painel administrativo',
        'Gestão de pedidos',
      ],
    },
    {
      icon: TrendingUp,
      title: 'SEO & Performance',
      description: 'Otimização para melhorar posicionamento no Google',
      features: [
        'Auditoria técnica completa',
        'Otimização de velocidade',
        'Configuração meta tags',
        'Schema markup',
        'Relatório de melhorias',
      ],
    },
    {
      icon: Wrench,
      title: 'Manutenção',
      description: 'Mantenha seu site sempre atualizado e seguro',
      features: [
        'Atualizações mensais',
        'Backup automático',
        'Monitoramento 24/7',
        'Correções e ajustes',
        'Suporte prioritário',
      ],
    },
  ];

  return (
    <section id="servicos" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          Serviços
        </h2>
        <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
          Soluções completas para transformar sua presença digital
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-lg hover:shadow-lg transition-shadow">
              <service.icon size={40} className="text-yellow-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-700">
                    <span className="text-yellow-400 mr-2">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
