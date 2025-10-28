import React from "react";

export default function Home() {
  return (
    <div className="bg-gray-100 min-h-screen text-gray-800">
      {/* Header */}
      <header className="bg-black text-white flex items-center justify-between p-4 shadow-lg">
        <div className="flex items-center gap-2">
          <img
            src="/assets/logo-multisol.png"
            alt="Logo MultiSol"
            className="w-28 h-auto"
          />
        </div>
        <nav className="flex gap-6 text-sm md:text-base">
          <a href="#sobre" className="hover:text-orange-500 transition">Sobre</a>
          <a href="#servicos" className="hover:text-orange-500 transition">Serviços</a>
          <a href="#projetos" className="hover:text-orange-500 transition">Projetos</a>
          <a href="#contato" className="hover:text-orange-500 transition">Contato</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center py-20 bg-cover bg-center" style={{ backgroundImage: 'url(/assets/hero-bg.jpg)' }}>
        <div className="bg-black bg-opacity-50 p-8 rounded-2xl">
          <h1 className="text-4xl md:text-5xl font-bold text-orange-500 mb-4">Energia Solar que Transforma</h1>
          <p className="text-lg text-white max-w-2xl mx-auto">
            A MultiSol leva energia limpa, economia e inovação para residências, empresas e fazendas em toda a Bahia.
          </p>
          <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold transition">
            Solicitar Orçamento
          </button>
        </div>
      </section>

      {/* Sobre Section */}
      <section id="sobre" className="py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold text-orange-500 mb-6">Sobre a MultiSol</h2>
        <p className="max-w-3xl mx-auto text-gray-700 leading-relaxed">
          Fundada com o propósito de democratizar o acesso à energia solar, a MultiSol atua em soluções fotovoltaicas completas — desde o projeto até a instalação e manutenção. Nossa missão é transformar o sol em economia e sustentabilidade.
        </p>
      </section>

      {/* Serviços Section */}
      <section id="servicos" className="py-16 bg-gray-50 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold text-orange-500 mb-10">Nossos Serviços</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
            <h3 className="font-semibold text-xl mb-3 text-black">Sistemas Residenciais</h3>
            <p className="text-gray-600 text-sm">Economize na conta de luz e valorize seu imóvel com energia limpa e renovável.</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
            <h3 className="font-semibold text-xl mb-3 text-black">Sistemas Empresariais</h3>
            <p className="text-gray-600 text-sm">Reduza custos e invista em sustentabilidade para o seu negócio.</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
            <h3 className="font-semibold text-xl mb-3 text-black">Soluções Rurais</h3>
            <p className="text-gray-600 text-sm">Energia off-grid e sistemas robustos para propriedades rurais em toda a Bahia.</p>
          </div>
        </div>
      </section>

      {/* Projetos Section */}
      <section id="projetos" className="py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold text-orange-500 mb-10">Projetos Realizados</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="bg-gray-200 h-48 rounded-xl flex items-center justify-center text-gray-500">Foto 1</div>
          <div className="bg-gray-200 h-48 rounded-xl flex items-center justify-center text-gray-500">Foto 2</div>
          <div className="bg-gray-200 h-48 rounded-xl flex items-center justify-center text-gray-500">Foto 3</div>
        </div>
      </section>

      {/* Contato Section */}
      <section id="contato" className="py-16 bg-gray-50 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold text-orange-500 mb-6">Fale Conosco</h2>
        <p className="text-gray-700 mb-6">Entre em contato e descubra como podemos levar energia solar até você.</p>
        <form className="max-w-lg mx-auto flex flex-col gap-4">
          <input type="text" placeholder="Nome" className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500" />
          <input type="email" placeholder="E-mail" className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500" />
          <textarea placeholder="Mensagem" className="border border-gray-300 rounded-lg px-4 py-2 h-32 focus:outline-none focus:ring-2 focus:ring-orange-500" />
          <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 rounded-lg transition">Enviar</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-6 mt-10">
        <div className="flex flex-col items-center gap-3">
          <img
            src="/assets/logo-multisol.png"
            alt="Logo MultiSol"
            className="w-24 h-auto"
          />
          <p className="text-sm text-gray-400">© 2025 MultiSol - Energia Limpa e Inteligente</p>
        </div>
      </footer>
    </div>
  );
}
