import { CheckCircle, UserCheck, BarChart3 } from "lucide-react";

export function PorQueContratar() {
  const benefits = [
    {
      icon: CheckCircle,
      title: "Higienização Certificada",
      description:
        "Nosso processo de higienização segue rigorosamente todas as normas da ANVISA.",
    },
    {
      icon: UserCheck,
      title: "Atendimento Personalizado",
      description:
        "Ajustamos nossa coleta, lavagem e entrega conforme a necessidade e periodicidade de cada cliente.",
    },
    {
      icon: BarChart3,
      title: "Transparência e Controle",
      description:
        "O cliente acompanha todo o processo logístico e de qualidade em tempo real, garantindo total transparência.",
    },
  ];

  return (
    <section
      id="por-que-contratar"
      className="py-20 px-6 bg-white"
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
            Por que contratar a Time Clean?
          </h2>

          <p
            className="text-gray-600 max-w-2xl mx-auto"
            style={{
              fontSize: "1.1rem",
              fontWeight: "400",
              fontFamily: "Inter, system-ui, sans-serif",
              lineHeight: "1.6",
            }}
          >
            Oferecemos soluções completas em lavanderia
            industrial com foco em qualidade, segurança e
            eficiência para o seu negócio.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 group hover:border-[#2E8BC0]/30"
            >
              <div className="bg-[#2E8BC0]/10 w-14 h-14 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#2E8BC0]/20 transition-colors">
                <benefit.icon
                  className="w-7 h-7 text-[#2E8BC0]"
                  strokeWidth={1.5}
                />
              </div>

              <h3
                className="text-[#0C3C5C] mb-3"
                style={{
                  fontSize: "1.25rem",
                  fontWeight: "600",
                  fontFamily: "Poppins, system-ui, sans-serif",
                }}
              >
                {benefit.title}
              </h3>

              <p
                className="text-gray-600"
                style={{
                  fontSize: "0.95rem",
                  fontWeight: "400",
                  fontFamily: "Inter, system-ui, sans-serif",
                  lineHeight: "1.6",
                }}
              >
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}