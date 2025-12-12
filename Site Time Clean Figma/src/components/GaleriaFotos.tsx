import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Foto {
  url: string;
  titulo: string;
  descricao: string;
}

const fotos: Foto[] = [
  {
    url: "https://images.unsplash.com/photo-1765021690889-e49ba794c429?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwbGF1bmRyeSUyMG1hY2hpbmVzfGVufDF8fHx8MTc2NTQ4NzY0OXww&ixlib=rb-4.1.0&q=80&w=1080",
    titulo: "Máquinas Industriais",
    descricao: "Equipamentos de última geração"
  },
  {
    url: "https://images.unsplash.com/photo-1761403460807-a89b7de9b4d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXVuZHJ5JTIwZmFjaWxpdHklMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzY1NDg3NjQ5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    titulo: "Área de Processamento",
    descricao: "Ambiente moderno e organizado"
  },
  {
    url: "https://images.unsplash.com/photo-1674471361410-99b7cbb8ffda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwd2FzaGluZyUyMG1hY2hpbmVzfGVufDF8fHx8MTc2NTQ4NzY1MHww&ixlib=rb-4.1.0&q=80&w=1080",
    titulo: "Tecnologia Avançada",
    descricao: "Sistemas automatizados de lavagem"
  },
  {
    url: "https://images.unsplash.com/photo-1643960988248-53fd45e0a3af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXVuZHJ5JTIwc2VydmljZSUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjU0ODc2NTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    titulo: "Espaço de Trabalho",
    descricao: "Área dedicada ao processamento"
  },
  {
    url: "https://scontent.fsdu12-2.fna.fbcdn.net/v/t39.30808-6/479053459_1223384856458752_1547364219316957926_n.jpg?stp=dst-jpg_p480x480_tt6&_nc_cat=110&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=RmSlbp3Q88MQ7kNvwG6wejt&_nc_oc=Admf_UQWbvGIM2FI5Hk1tkXRrzM6ydrhXWUtKtfeK3ic3zr84mc45eMvECrlswD23M4Lrb9VQw9LUu_Cmlo8lhgq&_nc_zt=23&_nc_ht=scontent.fsdu12-2.fna&_nc_gid=LDDzTL-CPIf0V0EvK_Nxrg&oh=00_AflgTDV-qohr3QKYs0oxPOGO432OXUIBoXbyk2Q5ELy6Iw&oe=693927A6",
    titulo: "Instalações Time Clean",
    descricao: "Nossa estrutura completa"
  }
];

export function GaleriaFotos() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % fotos.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + fotos.length) % fotos.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <>
      {/* Galeria Principal */}
      <div className="relative rounded-2xl overflow-hidden shadow-xl bg-gray-900">
        {/* Imagem Principal */}
        <div className="relative h-[450px] overflow-hidden group">
          <ImageWithFallback
            src={fotos[currentIndex].url}
            alt={fotos[currentIndex].titulo}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-pointer"
            onClick={() => setIsModalOpen(true)}
          />
          
          {/* Overlay com informações */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
            <h3 
              className="text-white mb-1"
              style={{
                fontSize: "1.5rem",
                fontWeight: "600",
                fontFamily: "Poppins, system-ui, sans-serif"
              }}
            >
              {fotos[currentIndex].titulo}
            </h3>
            <p 
              className="text-white/90"
              style={{
                fontSize: "0.95rem",
                fontWeight: "400",
                fontFamily: "Inter, system-ui, sans-serif"
              }}
            >
              {fotos[currentIndex].descricao}
            </p>
          </div>

          {/* Botões de navegação */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevSlide();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#0C3C5C] p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#6ECF5A]"
            aria-label="Foto anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              nextSlide();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#0C3C5C] p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#6ECF5A]"
            aria-label="Próxima foto"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Thumbnails */}
        <div className="bg-white p-4 flex gap-3 overflow-x-auto">
          {fotos.map((foto, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`relative flex-shrink-0 w-24 h-20 rounded-lg overflow-hidden transition-all duration-300 ${
                index === currentIndex
                  ? 'ring-4 ring-[#2E8BC0] scale-105'
                  : 'opacity-60 hover:opacity-100 hover:scale-105'
              }`}
              aria-label={`Ver ${foto.titulo}`}
            >
              <ImageWithFallback
                src={foto.url}
                alt={foto.titulo}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        {/* Contador */}
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-full">
          <span style={{ fontSize: "0.875rem", fontWeight: "600" }}>
            {currentIndex + 1} / {fotos.length}
          </span>
        </div>
      </div>

      {/* Modal de Visualização Completa */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-[10000] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setIsModalOpen(false)}
        >
          <button
            onClick={() => setIsModalOpen(false)}
            className="absolute top-6 right-6 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#6ECF5A]"
            aria-label="Fechar visualização"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="relative max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
            <ImageWithFallback
              src={fotos[currentIndex].url}
              alt={fotos[currentIndex].titulo}
              className="w-full max-h-[85vh] object-contain rounded-lg"
            />

            {/* Navegação no Modal */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevSlide();
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#0C3C5C] p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="w-7 h-7" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextSlide();
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-[#0C3C5C] p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
              aria-label="Próxima foto"
            >
              <ChevronRight className="w-7 h-7" />
            </button>

            {/* Informações no Modal */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6 rounded-b-lg">
              <h3 
                className="text-white mb-1"
                style={{
                  fontSize: "1.75rem",
                  fontWeight: "600",
                  fontFamily: "Poppins, system-ui, sans-serif"
                }}
              >
                {fotos[currentIndex].titulo}
              </h3>
              <p 
                className="text-white/90"
                style={{
                  fontSize: "1.1rem",
                  fontWeight: "400",
                  fontFamily: "Inter, system-ui, sans-serif"
                }}
              >
                {fotos[currentIndex].descricao}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
