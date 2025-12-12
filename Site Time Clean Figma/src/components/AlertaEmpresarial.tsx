import { useState, useEffect } from 'react';
import { X, CircleAlert } from 'lucide-react';

export function AlertaEmpresarial() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Verificar se o usuário já viu o alerta
    const alertaDismissed = localStorage.getItem('timeclean-alerta-empresarial');
    
    if (!alertaDismissed) {
      // Mostrar o alerta após um pequeno delay para suavizar a experiência
      setTimeout(() => {
        setIsVisible(true);
      }, 800);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem('timeclean-alerta-empresarial', 'true');
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9999] animate-fadeIn"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[10000] animate-slideIn">
        <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4 relative border-2 border-[#2E8BC0]">
          {/* Botão Fechar */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>

          {/* Conteúdo */}
          <div className="flex flex-col items-center text-center">
            {/* Ícone */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#2E8BC0]/20 to-[#6ECF5A]/20 flex items-center justify-center mb-6">
              <CircleAlert className="w-10 h-10 text-[#0C3C5C]" strokeWidth={2} />
            </div>

            {/* Título */}
            <h2
              className="text-[#0C3C5C] mb-4"
              style={{
                fontSize: "1.75rem",
                fontWeight: "700",
                fontFamily: "Poppins, system-ui, sans-serif",
                lineHeight: "1.3",
              }}
            >
              ATENDEMOS SOMENTE EMPRESAS
            </h2>

            {/* Descrição */}
            <p
              className="text-gray-600 mb-8"
              style={{
                fontSize: "1rem",
                fontWeight: "400",
                fontFamily: "Inter, system-ui, sans-serif",
                lineHeight: "1.6",
              }}
            >
              Atendimento para hospitais, clínicas, laboratórios, asilos (ILPI) e empresas (EPI's).
            </p>

            {/* Botão */}
            <button
              onClick={handleClose}
              className="bg-[#6ECF5A] hover:bg-[#5ab848] text-white px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#6ECF5A]/30 shadow-md"
              style={{
                fontSize: "1rem",
                fontWeight: "600",
                fontFamily: "Inter, system-ui, sans-serif",
              }}
            >
              Entendi
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
