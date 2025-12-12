import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Award,
  ShieldCheck,
  Droplets,
  SunMedium,
  Recycle,
  RefreshCcw,
  Leaf,
} from "lucide-react";

export function QuemSomos() {
  return (
    <section id="quem-somos" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Imagem */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758518730384-be3d205838e8?w=800&q=80"
                alt="Time Clean - Lavanderia Industrial"
                className="w-full h-[500px] object-cover"
              />
            </div>

            {/* Card flutuante */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-6 max-w-xs">
              <div className="flex items-center gap-4">
                <div className="bg-[#6ECF5A]/10 p-3 rounded-lg">
                  <Award className="w-8 h-8 text-[#6ECF5A]" />
                </div>
                <div>
                  <p
                    className="text-[#0C3C5C]"
                    style={{
                      fontSize: "1.75rem",
                      fontWeight: "700",
                      fontFamily:
                        "Poppins, system-ui, sans-serif",
                      lineHeight: "1",
                    }}
                  >
                    17
                  </p>
                  <p
                    className="text-[#2E8BC0]"
                    style={{
                      fontSize: "0.875rem",
                      fontWeight: "500",
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                    }}
                  >
                    Anos de excelência
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Conteúdo */}
          <div>
            <div className="mb-4"></div>

            <h2
              className="text-[#0C3C5C] mb-6"
              style={{
                fontSize: "clamp(2rem, 4vw, 2.5rem)",
                fontWeight: "700",
                fontFamily: "Poppins, system-ui, sans-serif",
                lineHeight: "1.2",
              }}
            >
              Quem Somos
            </h2>

            {/* DESCRIÇÃO ATUALIZADA */}
            <p
              className="text-gray-600 mb-6"
              style={{
                fontSize: "1.05rem",
                fontWeight: "400",
                fontFamily: "Inter, system-ui, sans-serif",
                lineHeight: "1.7",
              }}
            >
              A Time Clean é referência em lavanderia industrial
              no Rio de Janeiro, atendendo hospitais, clínicas,
              laboratórios, asilos (ILPI) e empresas (EPI's),
              que demandam excelência, segurança e tecnologia no
              processamento de enxoval.
            </p>

            {/* MISSÃO */}
            <p
              className="text-gray-600 mb-4"
              style={{
                fontSize: "1.05rem",
                lineHeight: "1.7",
              }}
            >
              <strong className="text-[#0C3C5C]">
                Missão:{" "}
              </strong>
              Transformar o processo de lavagem industrial em
              trabalho de competência, através da motivação dos
              nossos colaboradores.
            </p>

            {/* VISÃO */}
            <p
              className="text-gray-600 mb-4"
              style={{
                fontSize: "1.05rem",
                lineHeight: "1.7",
              }}
            >
              <strong className="text-[#0C3C5C]">
                Visão:{" "}
              </strong>
              Ter excelência em serviços e inovação tecnológica,
              proporcionando ao cliente o que há de melhor em
              lavagem industrial.
            </p>

            {/* VALORES */}
            <p
              className="text-gray-600 mb-8"
              style={{
                fontSize: "1.05rem",
                lineHeight: "1.7",
              }}
            >
              <strong className="text-[#0C3C5C]">
                Valores:{" "}
              </strong>
              Respeito, orgulho da marca, tradição, inovação,
              paixão pelo que fazemos, atitude empreendedora e
              perseverança.
            </p>

            {/* DIFERENCIAIS — MINI CARDS */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#F3F6F8] rounded-xl p-4">
                <ShieldCheck className="w-6 h-6 text-[#2E8BC0] mb-2" />
                <p
                  className="text-[#0C3C5C]"
                  style={{ fontWeight: 600 }}
                >
                  Todas as certificações
                </p>
              </div>

              <div className="bg-[#F3F6F8] rounded-xl p-4">
                <Leaf className="w-6 h-6 text-[#2E8BC0] mb-2" />
                <p
                  className="text-[#0C3C5C]"
                  style={{ fontWeight: 600 }}
                >
                  Sustentabilidade
                </p>
              </div>

              <div className="bg-[#F3F6F8] rounded-xl p-4">
                <Droplets className="w-6 h-6 text-[#2E8BC0] mb-2" />
                <p
                  className="text-[#0C3C5C]"
                  style={{ fontWeight: 600 }}
                >
                  Captação de água da chuva
                </p>
              </div>

              <div className="bg-[#F3F6F8] rounded-xl p-4">
                <SunMedium className="w-6 h-6 text-[#2E8BC0] mb-2" />
                <p
                  className="text-[#0C3C5C]"
                  style={{ fontWeight: 600 }}
                >
                  Energia fotovoltaica
                </p>
              </div>

              <div className="bg-[#F3F6F8] rounded-xl p-4">
                <Recycle className="w-6 h-6 text-[#2E8BC0] mb-2" />
                <p
                  className="text-[#0C3C5C]"
                  style={{ fontWeight: 600 }}
                >
                  Tratamento de efluente
                </p>
              </div>

              <div className="bg-[#F3F6F8] rounded-xl p-4">
                <RefreshCcw className="w-6 h-6 text-[#2E8BC0] mb-2" />
                <p
                  className="text-[#0C3C5C]"
                  style={{ fontWeight: 600 }}
                >
                  Reciclagem reversa
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}