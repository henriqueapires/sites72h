import { Check, ArrowRight } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: 'Essencial',
      price: 'R$ 997',
      description: 'Ideal para quem está começando',
      features: [
        'Site de até 5 páginas',
        'Design responsivo',
        'Formulário de contato',
        'Integração WhatsApp',
        'SEO básico',
        'Entrega em 72h',
        '1 revisão incluída',
      ],
      highlighted: false,
    },
    {
      name: 'Profissional',
      price: 'R$ 1.997',
      description: 'Para negócios que querem crescer',
      features: [
        'Site de até 10 páginas',
        'Design premium personalizado',
        'Formulários avançados',
        'Blog integrado',
        'SEO completo',
        'Analytics configurado',
        'Entrega em 72h',
        '3 revisões incluídas',
        'Suporte 30 dias',
      ],
      highlighted: true,
    },
    {
      name: 'Sob Medida',
      price: 'Consultar',
      description: 'Solução completa e personalizada',
      features: [
        'Páginas ilimitadas',
        'Design exclusivo',
        'Funcionalidades customizadas',
        'E-commerce básico',
        'Painel administrativo',
        'SEO avançado',
        'Estratégia digital',
        'Revisões ilimitadas',
        'Suporte 90 dias',
        'Treinamento incluído',
      ],
      highlighted: false,
    },
  ];

  return (
    <section id="planos" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          Planos
        </h2>
        <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
          Escolha o plano ideal para o seu negócio
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-lg p-8 ${
                plan.highlighted
                  ? 'bg-yellow-400 shadow-xl scale-105'
                  : 'bg-gray-50 shadow-md'
              } transition-transform hover:scale-105`}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <p className={`text-sm mb-4 ${plan.highlighted ? 'text-gray-800' : 'text-gray-600'}`}>
                {plan.description}
              </p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check size={20} className={`mr-2 flex-shrink-0 ${plan.highlighted ? 'text-gray-900' : 'text-yellow-400'}`} />
                    <span className={`text-sm ${plan.highlighted ? 'text-gray-900' : 'text-gray-700'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href="https://wa.me/55SEUNUMERO"
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center w-full py-3 rounded-lg font-semibold transition-colors ${
                  plan.highlighted
                    ? 'bg-gray-900 text-white hover:bg-gray-800'
                    : 'bg-yellow-400 text-gray-900 hover:bg-yellow-500'
                }`}
              >
                Contratar agora
                <ArrowRight size={18} className="ml-2" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
