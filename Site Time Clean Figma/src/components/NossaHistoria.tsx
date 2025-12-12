import {
  Building,
  TrendingUp,
  BadgeCheck,
  MapPinned,
} from "lucide-react";

export function NossaHistoria() {
  const milestones = [
    {
      year: "07/2009",
      title: "Fundação",
      description:
        "A Time Clean nasce com o objetivo de revolucionar o mercado de lavanderia industrial no Rio de Janeiro.",
      icon: Building,
    },
    {
      year: "2023",
      title: "Expansão",
      description:
        "Abertura de nova unidade e ampliação do atendimento para todo o estado do Rio de Janeiro.",
      icon: TrendingUp,
    },
    {
      year: "02/2010",
      title: "Certificação",
      description:
        "Conquista dos certificados L.I e reconhecimento como referência em lavanderia hospitalar.",
      icon: BadgeCheck,
    },
    {
      year: "2024",
      title: "+80 Pontos de Coleta",
      description:
        "Mais de 80 pontos de coleta diários em operação, atendendo empresas em diversas regiões.",
      icon: MapPinned,
    },
  ];

  return (
    <section
      id="nossa-historia"
      className="py-20 px-6 bg-[#F3F6F8]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className="text-[#0C3C5C] mt-3 mb-4"
            style={{
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              fontWeight: "700",
              fontFamily: "Poppins, system-ui, sans-serif",
              lineHeight: "1.2",
            }}
          >
            Nossa História
          </h2>

          <p
            className="text-gray-600 max-w-3xl mx-auto"
            style={{
              fontSize: "1.1rem",
              fontWeight: "400",
              fontFamily: "Inter, system-ui, sans-serif",
              lineHeight: "1.6",
            }}
          >
            Uma jornada de 17 anos dedicada à excelência
            em lavanderia industrial, sempre inovando e
            crescendo ao lado dos nossos clientes.
          </p>
        </div>

        {/* Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {milestones.map((milestone, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 relative group"
            >
              {/* Ano */}
              <div
                className="text-[#6ECF5A] mb-4"
                style={{
                  fontSize: "2.5rem",
                  fontWeight: "700",
                  fontFamily: "Poppins, system-ui, sans-serif",
                  lineHeight: "1",
                }}
              >
                {milestone.year}
              </div>

              {/* Ícone */}
              <div className="bg-[#2E8BC0]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <milestone.icon
                  className="w-6 h-6 text-[#2E8BC0]"
                  strokeWidth={2}
                />
              </div>

              {/* Título */}
              <h3
                className="text-[#0C3C5C] mb-3"
                style={{
                  fontSize: "1.25rem",
                  fontWeight: "600",
                  fontFamily: "Poppins, system-ui, sans-serif",
                }}
              >
                {milestone.title}
              </h3>

              {/* Descrição */}
              <p
                className="text-gray-600"
                style={{
                  fontSize: "0.95rem",
                  fontWeight: "400",
                  fontFamily: "Inter, system-ui, sans-serif",
                  lineHeight: "1.6",
                }}
              >
                {milestone.description}
              </p>

              {/* Linha conectora (exceto último) */}
              {index < milestones.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-[#2E8BC0]/40 to-transparent" />
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p
            className="text-gray-600 mb-6"
            style={{
              fontSize: "1.05rem",
              fontWeight: "400",
              fontFamily: "Inter, system-ui, sans-serif",
            }}
          >
            Faça parte dessa história de sucesso!
          </p>
          <a
            href="https://wa.me/5521999999999999?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20a%20Time%20Clean."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#6ECF5A] hover:bg-[#5ab848] text-white px-8 py-4 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            style={{
              fontFamily: "Poppins, system-ui, sans-serif",
              fontSize: "1.05rem",
              fontWeight: "600",
            }}
          >
            Entre em Contato
          </a>
        </div>
      </div>
    </section>
  );
}