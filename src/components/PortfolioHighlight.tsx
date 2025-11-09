import { ExternalLink } from 'lucide-react';

export default function PortfolioHighlight() {
  const projects = [
    {
      title: 'Clínica Saúde+',
      sector: 'Saúde',
      image: 'https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Advocacia Jurídica',
      sector: 'Jurídico',
      image: 'https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      title: 'Construtora Build',
      sector: 'Construção',
      image: 'https://images.pexels.com/photos/1109541/pexels-photo-1109541.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          Projetos em destaque
        </h2>
        <p className="text-center text-gray-600 mb-16">
          Veja alguns dos sites que já criamos para nossos clientes
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 to-transparent flex flex-col justify-end p-6">
                <span className="text-yellow-400 text-sm font-medium mb-2">{project.sector}</span>
                <h3 className="text-white text-xl font-semibold mb-2">{project.title}</h3>
                <a
                  href="#portfolio"
                  className="inline-flex items-center text-white hover:text-yellow-400 transition-colors"
                >
                  Ver detalhes
                  <ExternalLink size={16} className="ml-2" />
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <a
            href="#portfolio"
            className="inline-block bg-gray-900 text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
          >
            Ver todos os projetos
          </a>
        </div>
      </div>
    </section>
  );
}
