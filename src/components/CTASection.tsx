import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-20 px-4 bg-yellow-400">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
          Pronto para ter seu site profissional?
        </h2>
        <p className="text-xl text-gray-800 mb-8">
          Entre em contato agora e tenha seu site no ar em até 72 horas
        </p>
        <a
          href="https://wa.me/55SEUNUMERO"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
        >
          Falar no WhatsApp agora
          <ArrowRight className="ml-2" size={20} />
        </a>
      </div>
    </section>
  );
}
