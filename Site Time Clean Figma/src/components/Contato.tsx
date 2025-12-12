import { Send, Upload } from "lucide-react";
import { useState, useEffect } from "react";

export function Contato() {
  const [activeTab, setActiveTab] = useState<
    "contato" | "trabalhe"
  >("contato");

  // Detectar hash na URL para abrir a tab correta
  useEffect(() => {
    const hash = window.location.hash;
    if (hash === "#contato-trabalhe") {
      setActiveTab("trabalhe");
    } else if (
      hash === "#contato" ||
      hash === "#contato-fale"
    ) {
      setActiveTab("contato");
    }

    // Listener para mudanças no hash
    const handleHashChange = () => {
      const newHash = window.location.hash;
      if (newHash === "#contato-trabalhe") {
        setActiveTab("trabalhe");
      } else if (
        newHash === "#contato" ||
        newHash === "#contato-fale"
      ) {
        setActiveTab("contato");
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () =>
      window.removeEventListener(
        "hashchange",
        handleHashChange,
      );
  }, []);

  const [formDataContato, setFormDataContato] = useState({
    nome: "",
    telefone: "",
    email: "",
    assunto: "",
    mensagem: "",
  });

  const [formDataTrabalhe, setFormDataTrabalhe] = useState({
    nome: "",
    telefone: "",
    email: "",
    areaVaga: "",
    curriculo: null as File | null,
  });

  const handleSubmitContato = (e: React.FormEvent) => {
    e.preventDefault();

    const mailtoLink = `mailto:atendimento@timeclean.com.br?subject=Contato - ${encodeURIComponent(
      formDataContato.assunto || "Mensagem do site",
    )}&body=${encodeURIComponent(
      `Nome: ${formDataContato.nome}\nTelefone: ${formDataContato.telefone}\nEmail: ${formDataContato.email}\n\nMensagem:\n${formDataContato.mensagem}`,
    )}`;

    window.location.href = mailtoLink;
  };

  const handleSubmitTrabalhe = (e: React.FormEvent) => {
    e.preventDefault();

    const mailtoLink = `mailto:job@timeclean.com.br?subject=Currículo - ${encodeURIComponent(
      formDataTrabalhe.areaVaga || "Candidato",
    )}&body=${encodeURIComponent(
      `Nome: ${formDataTrabalhe.nome}\nTelefone: ${formDataTrabalhe.telefone}\nEmail: ${formDataTrabalhe.email}\n\nOBS: Anexei meu currículo ao lado.`,
    )}`;

    window.location.href = mailtoLink;
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    if (e.target.files && e.target.files[0]) {
      setFormDataTrabalhe({
        ...formDataTrabalhe,
        curriculo: e.target.files[0],
      });
    }
  };

  return (
    <section id="contato" className="py-20 px-6 bg-[#F3F6F8]">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2
            className="text-[#0C3C5C] mt-3 mb-4"
            style={{
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              fontWeight: "700",
              fontFamily: "Poppins, system-ui, sans-serif",
              lineHeight: "1.2",
            }}
          >
            Estamos prontos para atender você
          </h2>

          <p
            className="text-gray-600 max-w-2xl mx-auto"
            style={{
              fontSize: "1.05rem",
              fontWeight: "400",
              fontFamily: "Inter, system-ui, sans-serif",
              lineHeight: "1.6",
            }}
          >
            Escolha como deseja entrar em contato conosco
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-white p-2 rounded-xl shadow-sm">
          <button
            onClick={() => setActiveTab("contato")}
            className={`flex-1 px-6 py-3 rounded-lg transition-all duration-300 ${
              activeTab === "contato"
                ? "bg-[#6ECF5A] text-white shadow-md"
                : "bg-transparent text-[#0C3C5C] hover:bg-gray-50"
            }`}
            style={{
              fontFamily: "Poppins, system-ui, sans-serif",
              fontSize: "1rem",
              fontWeight: "600",
            }}
          >
            Fale Conosco
          </button>
          <button
            onClick={() => setActiveTab("trabalhe")}
            className={`flex-1 px-6 py-3 rounded-lg transition-all duration-300 ${
              activeTab === "trabalhe"
                ? "bg-[#6ECF5A] text-white shadow-md"
                : "bg-transparent text-[#0C3C5C] hover:bg-gray-50"
            }`}
            style={{
              fontFamily: "Poppins, system-ui, sans-serif",
              fontSize: "1rem",
              fontWeight: "600",
            }}
          >
            Trabalhe Conosco
          </button>
        </div>

        {/* Formulários */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          {/* Formulário Fale Conosco */}
          {activeTab === "contato" && (
            <form
              onSubmit={handleSubmitContato}
              className="space-y-5"
            >
              <div>
                <label
                  htmlFor="nome-contato"
                  className="block text-[#0C3C5C] mb-2"
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: "600",
                    fontFamily: "Inter, system-ui, sans-serif",
                  }}
                >
                  Nome
                </label>
                <input
                  type="text"
                  id="nome-contato"
                  value={formDataContato.nome}
                  onChange={(e) =>
                    setFormDataContato({
                      ...formDataContato,
                      nome: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#2E8BC0] focus:ring-2 focus:ring-[#2E8BC0]/20 outline-none transition-all"
                  placeholder="Seu nome completo"
                  required
                  style={{
                    fontFamily: "Inter, system-ui, sans-serif",
                  }}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="telefone-contato"
                    className="block text-[#0C3C5C] mb-2"
                    style={{
                      fontSize: "0.95rem",
                      fontWeight: "600",
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                    }}
                  >
                    Telefone
                  </label>
                  <input
                    type="tel"
                    id="telefone-contato"
                    value={formDataContato.telefone}
                    onChange={(e) =>
                      setFormDataContato({
                        ...formDataContato,
                        telefone: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#2E8BC0] focus:ring-2 focus:ring-[#2E8BC0]/20 outline-none transition-all"
                    placeholder="(21) 99999-9999"
                    required
                    style={{
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email-contato"
                    className="block text-[#0C3C5C] mb-2"
                    style={{
                      fontSize: "0.95rem",
                      fontWeight: "600",
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                    }}
                  >
                    E-mail
                  </label>
                  <input
                    type="email"
                    id="email-contato"
                    value={formDataContato.email}
                    onChange={(e) =>
                      setFormDataContato({
                        ...formDataContato,
                        email: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#2E8BC0] focus:ring-2 focus:ring-[#2E8BC0]/20 outline-none transition-all"
                    placeholder="seu@email.com"
                    required
                    style={{
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                    }}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="mensagem"
                  className="block text-[#0C3C5C] mb-2"
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: "600",
                    fontFamily: "Inter, system-ui, sans-serif",
                  }}
                >
                  Mensagem
                </label>
                <textarea
                  id="mensagem"
                  value={formDataContato.mensagem}
                  onChange={(e) =>
                    setFormDataContato({
                      ...formDataContato,
                      mensagem: e.target.value,
                    })
                  }
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#2E8BC0] focus:ring-2 focus:ring-[#2E8BC0]/20 outline-none transition-all resize-none"
                  placeholder="Conte-nos sobre suas necessidades..."
                  required
                  style={{
                    fontFamily: "Inter, system-ui, sans-serif",
                  }}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#6ECF5A] hover:bg-[#5ab848] text-white px-6 py-4 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                style={{
                  fontFamily: "Poppins, system-ui, sans-serif",
                  fontSize: "1.05rem",
                  fontWeight: "600",
                }}
              >
                <Send className="w-5 h-5" />
                Enviar Mensagem
              </button>
            </form>
          )}

          {/* Formulário Trabalhe Conosco */}
          {activeTab === "trabalhe" && (
            <form
              onSubmit={handleSubmitTrabalhe}
              className="space-y-5"
            >
              <div>
                <label
                  htmlFor="nome-trabalhe"
                  className="block text-[#0C3C5C] mb-2"
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: "600",
                    fontFamily: "Inter, system-ui, sans-serif",
                  }}
                >
                  Nome
                </label>
                <input
                  type="text"
                  id="nome-trabalhe"
                  value={formDataTrabalhe.nome}
                  onChange={(e) =>
                    setFormDataTrabalhe({
                      ...formDataTrabalhe,
                      nome: e.target.value,
                    })
                  }
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#2E8BC0] focus:ring-2 focus:ring-[#2E8BC0]/20 outline-none transition-all"
                  placeholder="Seu nome completo"
                  required
                  style={{
                    fontFamily: "Inter, system-ui, sans-serif",
                  }}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="telefone-trabalhe"
                    className="block text-[#0C3C5C] mb-2"
                    style={{
                      fontSize: "0.95rem",
                      fontWeight: "600",
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                    }}
                  >
                    Telefone
                  </label>
                  <input
                    type="tel"
                    id="telefone-trabalhe"
                    value={formDataTrabalhe.telefone}
                    onChange={(e) =>
                      setFormDataTrabalhe({
                        ...formDataTrabalhe,
                        telefone: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#2E8BC0] focus:ring-2 focus:ring-[#2E8BC0]/20 outline-none transition-all"
                    placeholder="(21) 99999-9999"
                    required
                    style={{
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email-trabalhe"
                    className="block text-[#0C3C5C] mb-2"
                    style={{
                      fontSize: "0.95rem",
                      fontWeight: "600",
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                    }}
                  >
                    E-mail
                  </label>
                  <input
                    type="email"
                    id="email-trabalhe"
                    value={formDataTrabalhe.email}
                    onChange={(e) =>
                      setFormDataTrabalhe({
                        ...formDataTrabalhe,
                        email: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#2E8BC0] focus:ring-2 focus:ring-[#2E8BC0]/20 outline-none transition-all"
                    placeholder="seu@email.com"
                    required
                    style={{
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                    }}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="curriculo"
                  className="block text-[#0C3C5C] mb-2"
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: "600",
                    fontFamily: "Inter, system-ui, sans-serif",
                  }}
                >
                  Currículo
                </label>
                <div className="relative">
                  <input
                    type="file"
                    id="curriculo"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    required
                  />
                  <label
                    htmlFor="curriculo"
                    className="flex items-center justify-center gap-3 w-full px-4 py-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-[#2E8BC0] cursor-pointer transition-all bg-gray-50 hover:bg-gray-100"
                  >
                    <Upload className="w-5 h-5 text-[#2E8BC0]" />
                    <span
                      className="text-gray-600"
                      style={{
                        fontFamily:
                          "Inter, system-ui, sans-serif",
                        fontSize: "0.95rem",
                        fontWeight: "500",
                      }}
                    >
                      {formDataTrabalhe.curriculo
                        ? formDataTrabalhe.curriculo.name
                        : "Clique para fazer upload do currículo (PDF, DOC, DOCX)"}
                    </span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#6ECF5A] hover:bg-[#5ab848] text-white px-6 py-4 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                style={{
                  fontFamily: "Poppins, system-ui, sans-serif",
                  fontSize: "1.05rem",
                  fontWeight: "600",
                }}
              >
                <Send className="w-5 h-5" />
                Enviar Currículo
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}