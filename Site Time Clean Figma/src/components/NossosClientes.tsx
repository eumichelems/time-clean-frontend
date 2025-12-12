export function NossosClientes() {
  // Placeholders para logos dos clientes (em grayscale)
  const clients = [
    "Hospital São Lucas",
    "Clínica Médica Rio",
    "Lab Diagnóstico",
    "Hospital Central",
    "Clínica Saúde Plus",
    "Laboratório Exames",
    "Posto Petrobras",
    "Indústria Química XYZ",
    "Hospital Regional",
    "Clínica Ortopédica",
    "Asilo Lar Feliz",
    "Empresa Uniforms",
  ];

  return (
    <section id="clientes" className="py-20 px-6 bg-[#F3F6F8]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="text-[#2E8BC0] uppercase tracking-wider"
            style={{
              fontSize: "0.875rem",
              fontWeight: "600",
              fontFamily: "Inter, system-ui, sans-serif",
            }}
          >
            Nossos Clientes
          </span>

          <h2
            className="text-[#0C3C5C] mt-3 mb-4"
            style={{
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              fontWeight: "700",
              fontFamily: "Poppins, system-ui, sans-serif",
              lineHeight: "1.2",
            }}
          >
            Empresas que confiam em nós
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
            Mais de 100 empresas escolhem a Time Clean para
            cuidar de suas lavanderias
          </p>
        </div>

        {/* Logo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {clients.map((client, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 flex items-center justify-center h-32 shadow-sm hover:shadow-md transition-all duration-300 group"
            >
              <p
                className="text-gray-400 group-hover:text-[#2E8BC0] transition-colors text-center"
                style={{
                  fontSize: "1rem",
                  fontWeight: "600",
                  fontFamily: "Poppins, system-ui, sans-serif",
                  filter: "grayscale(100%)",
                  transition: "filter 0.3s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.filter =
                    "grayscale(0%)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.filter =
                    "grayscale(100%)")
                }
              >
                {client}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p
            className="text-gray-600 mb-6"
            style={{
              fontSize: "1.05rem",
              fontWeight: "400",
              fontFamily: "Inter, system-ui, sans-serif",
            }}
          >
            Faça parte você também!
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
            Solicitar Orçamento
          </a>
        </div>
      </div>
    </section>
  );
}