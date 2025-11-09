export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Sites <span className="text-yellow-400">72h</span>
            </h3>
            <p className="text-gray-400 text-sm">
              Seu site profissional, em até 72 horas.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#home" className="hover:text-yellow-400 transition-colors">Home</a></li>
              <li><a href="#servicos" className="hover:text-yellow-400 transition-colors">Serviços</a></li>
              <li><a href="#portfolio" className="hover:text-yellow-400 transition-colors">Portfólio</a></li>
              <li><a href="#planos" className="hover:text-yellow-400 transition-colors">Planos</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Sobre</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#sobre" className="hover:text-yellow-400 transition-colors">Sobre mim</a></li>
              <li><a href="#contato" className="hover:text-yellow-400 transition-colors">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>contato@sites72h.com.br</li>
              <li>São Paulo, SP</li>
              <li>
                <a
                  href="https://wa.me/55SEUNUMERO"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-yellow-400 hover:text-yellow-500 transition-colors"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>© {currentYear} Sites 72h. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
