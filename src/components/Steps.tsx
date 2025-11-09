import { MessageSquare, Palette, CheckCircle } from 'lucide-react';

export default function Steps() {
  const steps = [
    {
      icon: MessageSquare,
      title: 'Briefing',
      description: 'Conversamos sobre sua necessidade e objetivos do projeto',
    },
    {
      icon: Palette,
      title: 'Design & Desenvolvimento',
      description: 'Criamos seu site com foco em performance e conversão',
    },
    {
      icon: CheckCircle,
      title: 'Entrega & Suporte',
      description: 'Site no ar em até 72h com suporte contínuo',
    },
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
          Como funciona
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-400 rounded-full mb-6">
                <step.icon size={32} className="text-gray-900" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
