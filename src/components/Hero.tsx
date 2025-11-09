import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          Seu site profissional,<br />
          <span className="text-yellow-400">em até 72 horas</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
          Eu, Henrique, desenvolvedor web há 4 anos, crio sites rápidos, bonitos e que convertem.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/55SEUNUMERO"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-500 transition-colors"
          >
            Falar no WhatsApp agora
            <ArrowRight className="ml-2" size={20} />
          </a>
          <a
            href="#portfolio"
            className="inline-flex items-center justify-center bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold border-2 border-gray-200 hover:border-yellow-400 transition-colors"
          >
            Ver portfólio
          </a>
        </div>
      </div>
    </section>
  );
}
