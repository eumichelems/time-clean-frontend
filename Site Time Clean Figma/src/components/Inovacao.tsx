import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Cpu, Monitor, Tag, BarChart } from "lucide-react";
import { GaleriaFotos } from "./GaleriaFotos";

export function Inovacao() {
  const innovations = [
    {
      icon: Cpu,
      title: "Dosadores Automatizados",
      description:
        "Equipamentos que padronizam o processo de lavagem garantindo precisão e eficiência.",
    },
    {
      icon: Monitor,
      title: "Monitoramento Total",
      description:
        "Acompanhe cada etapa da produção em tempo real, garantindo qualidade e controle.",
    },
    {
      icon: Tag,
      title: "RFID",
      description:
        "Tecnologia de rastreabilidade que acompanha suas peças do início ao fim do processo.",
    },
    {
      icon: BarChart,
      title: "Gestão Transparente",
      description:
        "Software de gestão que permite ao cliente acompanhar a produção em tempo real.",
    },
  ];

  return (
    <section id="inovacao" className="py-20 px-6 bg-white">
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
            Inovação a serviço da qualidade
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
            Investimos constantemente em tecnologia para
            oferecer os melhores resultados e otimizar cada
            etapa do processo de lavanderia industrial.
          </p>
        </div>

        {/* Cards Horizontais */}
        <div className="space-y-6 mb-12">
          {innovations.map((innovation, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col md:flex-row items-start md:items-center gap-6 group"
            >
              <div className="bg-gradient-to-br from-[#2E8BC0]/10 to-[#6ECF5A]/10 w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <innovation.icon
                  className="w-8 h-8 text-[#2E8BC0]"
                  strokeWidth={1.5}
                />
              </div>

              <div className="flex-1">
                <h3
                  className="text-[#0C3C5C] mb-2"
                  style={{
                    fontSize: "1.35rem",
                    fontWeight: "600",
                    fontFamily:
                      "Poppins, system-ui, sans-serif",
                  }}
                >
                  {innovation.title}
                </h3>

                <p
                  className="text-gray-600"
                  style={{
                    fontSize: "1rem",
                    fontWeight: "400",
                    fontFamily: "Inter, system-ui, sans-serif",
                    lineHeight: "1.6",
                  }}
                >
                  {innovation.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Imagem Tecnologia */}
        <div className="mt-12">
          <h3
            className="text-[#0C3C5C] mb-6 text-center"
            style={{
              fontSize: "1.75rem",
              fontWeight: "600",
              fontFamily: "Poppins, system-ui, sans-serif",
            }}
          >
            Conheça Nossa Estrutura
          </h3>
          <GaleriaFotos />
        </div>
      </div>
    </section>
  );
}