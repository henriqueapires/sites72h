import { Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Maria Silva',
      role: 'Dentista',
      content: 'O site ficou incrível! Em poucos dias já começamos a receber contatos de novos pacientes. Recomendo muito o trabalho do Henrique.',
    },
    {
      name: 'João Santos',
      role: 'Advogado',
      content: 'Profissionalismo e agilidade. O site foi entregue no prazo e com qualidade excepcional. Meus clientes adoraram o resultado.',
    },
    {
      name: 'Paula Costa',
      role: 'Arquiteta',
      content: 'Superou minhas expectativas! O site é lindo, rápido e totalmente profissional. Vale cada centavo investido.',
    },
  ];

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
          O que dizem nossos clientes
        </h2>
        <p className="text-center text-gray-600 mb-16">
          Depoimentos reais de quem já confiou no nosso trabalho
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-sm">
              <Quote className="text-yellow-400 mb-4" size={32} />
              <p className="text-gray-600 mb-6 leading-relaxed">{testimonial.content}</p>
              <div>
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
