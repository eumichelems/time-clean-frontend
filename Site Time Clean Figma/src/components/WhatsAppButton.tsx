import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  const handleWhatsAppClick = () => {
    const phoneNumber = '5521999999999';
    const message = encodeURIComponent('Olá! Gostaria de solicitar mais informações sobre os serviços da Time Clean.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20BD5A] text-white p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 group"
      aria-label="Fale conosco pelo WhatsApp"
    >
      {/* ÍCONE NOVO (IMAGEM) */}
      <img 
        src="https://img.cdndsgni.com/preview/10000485-m.jpg"   
        alt="WhatsApp"
        className="w-7 h-7 rounded-full rounded-full object-cover scale-190"
        draggable="false"
      />

      {/* Tooltip */}
      <span 
        className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[#0C3C5C] text-white px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none shadow-lg"
        style={{ 
          fontFamily: 'Inter, system-ui, sans-serif', 
          fontSize: '0.875rem', 
          fontWeight: '500' 
        }}
      >
        Fale conosco
      </span>
    </button>
  );
}
