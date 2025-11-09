import { ExternalLink } from 'lucide-react';

export default function Portfolio() {
  const projects = [
    {
      title: 'Clínica Saúde+',
      sector: 'Saúde',
      image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800',
      results: [
        'Aumento de 150% em agendamentos',
        'Site carregando em 1.5s',
        'Primeira página no Google',
      ],
    },
    {
      title: 'Advocacia Jurídica',
      sector: 'Jurídico',
      image: 'https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=800',
      results: [
        '200+ consultas pelo formulário',
        'Design profissional e moderno',
        'Integração WhatsApp ativa',
      ],
    },
    {
      title: 'Construtora Build',
      sector: 'Construção',
      image: 'https://images.pexels.com/photos/1109541/pexels-photo-1109541.jpeg?auto=compress&cs=tinysrgb&w=800',
      results: [
        'Portfólio de 50+ projetos',
        'Formulário de orçamento integrado',
        'Taxa de conversão de 12%',
      ],
    },
    {
      title: 'Restaurante Sabor',
      sector: 'Gastronomia',
      image: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800',
      results: [
        'Cardápio digital interativo',
        'Reservas online funcionando',
        'Aumento de 80% em pedidos',
      ],
    },
    {
      title: 'Academia FitLife',
      sector: 'Fitness',
      image: 'https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=800',
      results: [
        'Sistema de agendamento online',
        '300+ matrículas pelo site',
        'Integração com redes sociais',
      ],
    },
    {
      title: 'Imobiliária Prime',
      sector: 'Imóveis',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      results: [
        'Catálogo de 100+ imóveis',
        'Filtros de busca avançados',
        'Tour virtual integrado',
      ],
    },
  ];

  return (
    <section id="portfolio" className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          Portfólio
        </h2>
        <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
          Projetos reais que geram resultados para nossos clientes
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-4 left-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
                  {project.sector}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{project.title}</h3>
                <ul className="space-y-2 mb-4">
                  {project.results.map((result, idx) => (
                    <li key={idx} className="flex items-start text-sm text-gray-700">
                      <span className="text-yellow-400 mr-2">✓</span>
                      {result}
                    </li>
                  ))}
                </ul>
                <button className="flex items-center text-gray-900 font-medium hover:text-yellow-600 transition-colors">
                  Ver projeto
                  <ExternalLink size={16} className="ml-2" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
