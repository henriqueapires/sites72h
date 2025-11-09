import { Code2, Palette, Rocket, Shield } from 'lucide-react';

export default function About() {
  const skills = [
    {
      icon: Code2,
      title: 'Desenvolvimento',
      items: ['React', 'TypeScript', 'Node.js', 'PHP', 'WordPress'],
    },
    {
      icon: Palette,
      title: 'Design',
      items: ['UI/UX', 'Figma', 'Photoshop', 'Design Responsivo'],
    },
    {
      icon: Rocket,
      title: 'Performance',
      items: ['SEO', 'Otimização', 'Core Web Vitals', 'Analytics'],
    },
    {
      icon: Shield,
      title: 'Segurança',
      items: ['SSL', 'Backup', 'HTTPS', 'Proteção de dados'],
    },
  ];

  return (
    <section id="sobre" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Sobre mim
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Olá! Eu sou o Henrique, desenvolvedor web há 4 anos, apaixonado por criar soluções
              digitais que realmente funcionam. Especializado em desenvolver sites que não são apenas
              bonitos, mas que geram resultados reais para os negócios dos meus clientes.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Ao longo desses anos, trabalhei com diversos setores: saúde, advocacia, construção,
              gastronomia, fitness e muito mais. Cada projeto é uma oportunidade de aplicar as
              melhores práticas de desenvolvimento web e entregar algo que supere as expectativas.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Meu compromisso é entregar sites profissionais em até 72 horas, com foco total em
              performance, SEO e conversão. Seu sucesso online é minha prioridade.
            </p>
          </div>
          <div className="relative">
            <div className="bg-yellow-400 rounded-lg p-8 shadow-xl">
              <img
                src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Desenvolvedor trabalhando"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Competências Técnicas
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <skill.icon size={32} className="text-yellow-400 mb-4" />
                <h4 className="font-semibold text-gray-900 mb-3">{skill.title}</h4>
                <ul className="space-y-1">
                  {skill.items.map((item, idx) => (
                    <li key={idx} className="text-sm text-gray-600">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
