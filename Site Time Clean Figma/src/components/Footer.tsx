import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Trophy,
  MessageCircle,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0C3C5C] text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Coluna 1 - Logo */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <img
                src="https://timeclean.com.br/wp-content/uploads/2023/11/logo-timeclean-white-300x111.png"
                alt="Time Clean"
                className="w-56 h-auto"
              />
              <span
                className="text-white/90"
                style={{
                  fontSize: "1.25rem",
                  fontWeight: "600",
                  fontFamily: "Inter, system-ui, sans-serif",
                }}
              >
                ®
              </span>
            </div>
            <div
              className="mt-4 inline-flex items-center gap-2 px-4 py-1.5
                rounded-lg bg-white/10 backdrop-blur-md
                border border-white/15"
            >
              <Trophy className="w-4 h-4 text-[#6ECF5A] flex-shrink-0" />

              <span
                className="text-white/90 whitespace-nowrap"
                style={{
                  fontSize: "0.80rem",
                  fontWeight: "500",
                  fontFamily: "Inter, system-ui, sans-serif",
                }}
              >
                Certificações completas e sempre em dia
              </span>
            </div>
          </div>

          {/* Coluna 2 - Contato */}
          <div>
            <h4
              className="mb-6"
              style={{
                fontSize: "1.1rem",
                fontWeight: "600",
                fontFamily: "Poppins, system-ui, sans-serif",
              }}
            >
              Contato
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#6ECF5A] flex-shrink-0 mt-0.5" />
                <span
                  className="text-white/80"
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: "400",
                    fontFamily: "Inter, system-ui, sans-serif",
                  }}
                >
                  (21) 3755-2956
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-[#6ECF5A] flex-shrink-0 mt-0.5" />
                <span
                  className="text-white/80"
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: "400",
                    fontFamily: "Inter, system-ui, sans-serif",
                  }}
                >
                  (21) 96493-9073
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#6ECF5A] flex-shrink-0 mt-0.5" />
                <span
                  className="text-white/80"
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: "400",
                    fontFamily: "Inter, system-ui, sans-serif",
                  }}
                >
                  atendimento@timeclean.com.br
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#6ECF5A] flex-shrink-0 mt-0.5" />
                <span
                  className="text-white/80"
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: "400",
                    fontFamily: "Inter, system-ui, sans-serif",
                  }}
                >
                  Atendemos todo o estado do Rio de Janeiro
                </span>
              </li>
            </ul>
          </div>

          {/* Coluna 3 - Redes Sociais */}
          <div>
            <h4
              className="mb-6"
              style={{
                fontSize: "1.1rem",
                fontWeight: "600",
                fontFamily: "Poppins, system-ui, sans-serif",
              }}
            >
              Redes Sociais
            </h4>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/timeclean.lavanderiaindustrial"
                className="bg-white/10 hover:bg-[#6ECF5A] w-10 h-10 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/timecleanlavanderia"
                className="bg-white/10 hover:bg-[#6ECF5A] w-10 h-10 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p
            className="text-white/60 text-center md:text-left"
            style={{
              fontSize: "0.875rem",
              fontWeight: "400",
              fontFamily: "Inter, system-ui, sans-serif",
            }}
          >
            © 2025 Time Clean. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-white/60 hover:text-white transition-colors"
              style={{
                fontSize: "0.875rem",
                fontWeight: "400",
                fontFamily: "Inter, system-ui, sans-serif",
              }}
            >
              Política de Privacidade
            </a>
            <a
              href="#"
              className="text-white/60 hover:text-white transition-colors"
              style={{
                fontSize: "0.875rem",
                fontWeight: "400",
                fontFamily: "Inter, system-ui, sans-serif",
              }}
            >
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}