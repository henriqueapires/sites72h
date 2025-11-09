import { Zap, Search, Smartphone, MessageCircle, FileText } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: Zap,
      title: 'Carregamento Rápido',
      description: 'Sites otimizados para carregar em menos de 3 segundos',
    },
    {
      icon: Search,
      title: 'SEO Técnico',
      description: 'Configuração completa para aparecer no Google',
    },
    {
      icon: Smartphone,
      title: 'Totalmente Responsivo',
      description: 'Perfeito em celulares, tablets e computadores',
    },
    {
      icon: MessageCircle,
      title: 'Integração WhatsApp',
      description: 'Conecte-se facilmente com seus clientes',
    },
    {
      icon: FileText,
      title: 'Formulários Inteligentes',
      description: 'Capture leads automaticamente',
    },
  ];

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          Por que escolher a Sites 72h?
        </h2>
        <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
          Entregamos sites profissionais com todos os recursos que seu negócio precisa
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <benefit.icon size={40} className="text-yellow-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
