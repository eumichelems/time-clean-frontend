import { ChevronDown } from "lucide-react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { Navbar } from "./components/Navbar";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { StatsSection } from "./components/StatsSection";
import { NossaHistoria } from "./components/NossaHistoria";
import { QuemSomos } from "./components/QuemSomos";
import { PorQueContratar } from "./components/PorQueContratar";
import { Inovacao } from "./components/Inovacao";
import { Contato } from "./components/Contato";
import { Footer } from "./components/Footer";
import { Depoimentos } from "./components/Depoimentos";
import { PainelAcessibilidade } from "./components/PainelAcessibilidade";
import { AlertaEmpresarial } from "./components/AlertaEmpresarial";

export default function App() {
  return (
    <div className="relative">
      {/* Navbar */}
      <Navbar />

      {/* Alerta Empresarial */}
      <AlertaEmpresarial />

      {/* Painel de Acessibilidade */}
      <PainelAcessibilidade />

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0">
            <ImageWithFallback
              src="https://timeclean.com.br/wp-content/webp-express/webp-images/uploads/2023/11/s-manute-768x576.jpeg.webp"
              alt="Lavanderia Industrial"
              className="w-full h-full object-cover scale-105 blur-[8px]"
            />
          </div>

          {/* Overlay translúcido suave */}
          <div className="absolute inset-0 bg-[#0C3C5C]/30"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <img
              src="https://timeclean.com.br/wp-content/webp-express/webp-images/uploads/2023/11/logo-timeclean-grande-1024x380-1-768x285.png.webp"
              alt="Time Clean - Lavanderia Industrial"
              className="h-40 w-auto"
              style={{
                opacity: 1,
                filter: "drop-shadow(0 4px 12px rgba(12, 60, 92, 0.6)) drop-shadow(0 2px 4px rgba(0, 0, 0, 0.4))",
              }}
            />
          </div>

          {/* Main Title */}
          <h1
            className="text-white mb-6 drop-shadow-lg"
            style={{
              fontSize: "clamp(2.25rem, 5vw, 4rem)",
              fontWeight: "700",
              lineHeight: "1.15",
              fontFamily: "Poppins, system-ui, sans-serif",
              letterSpacing: "-0.02em",
            }}
          >
            Lavanderia Industrial
          </h1>

          {/* Subtitle */}
          <p
            className="text-white/95 mb-14 mx-auto drop-shadow-md"
            style={{
              fontSize: "clamp(1.1rem, 2.5vw, 1.35rem)",
              fontWeight: "400",
              lineHeight: "1.6",
              fontFamily: "Inter, system-ui, sans-serif",
              whiteSpace: "nowrap",
            }}
          >
            Atendimento para hospitais, clínicas, laboratórios, asilos (ILPI) e empresas (EPI's)
          </p>

          {/* CTA Button */}
          <div className="flex justify-center">
            <a
              href="#inovacao"
              className="bg-[#6ECF5A] hover:bg-[#5ab848] text-white px-10 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-2xl hover:-translate-y-0.5 inline-block"
              style={{
                fontFamily: "Poppins, system-ui, sans-serif",
                fontSize: "1.05rem",
                fontWeight: "600",
                letterSpacing: "0.01em",
              }}
            >
              Conheça nossos Serviços
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce hidden sm:block">
          <ChevronDown className="w-8 h-8 text-white/70 drop-shadow-md" />
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Nossa História Section */}
      <NossaHistoria />

      {/* Quem Somos Section */}
      <QuemSomos />

      {/* Por Que Contratar Section */}
      <PorQueContratar />

      {/* Depoimentos */}
      <Depoimentos />

      {/* Inovação e Tecnologia Section */}
      <Inovacao />

      {/* Contato Section */}
      <Contato />

      {/* Footer */}
      <Footer />

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />
    </div>
  );
}