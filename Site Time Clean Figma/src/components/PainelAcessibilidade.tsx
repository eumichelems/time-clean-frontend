import { useState, useEffect } from "react";
import { Settings, X, Sun, Moon, Contrast } from "lucide-react";

type ThemeMode = "default" | "alto-contraste" | "dark";

export function PainelAcessibilidade() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("default");

  // Carregar tema salvo do localStorage ao montar o componente
  useEffect(() => {
    const savedTheme = localStorage.getItem(
      "site-theme",
    ) as ThemeMode | null;
    if (
      savedTheme &&
      (savedTheme === "default" ||
        savedTheme === "alto-contraste" ||
        savedTheme === "dark")
    ) {
      setTheme(savedTheme);
      applyTheme(savedTheme);
    } else {
      // Se não houver tema salvo ou for inválido, use o default
      applyTheme("default");
    }
  }, []);

  // Aplicar tema ao document.documentElement via atributo data-theme
  const applyTheme = (newTheme: ThemeMode) => {
    const root = document.documentElement;
    root.setAttribute("data-theme", newTheme);
  };

  // Mudar tema e salvar no localStorage
  const handleThemeChange = (newTheme: ThemeMode) => {
    setTheme(newTheme);
    applyTheme(newTheme);
    localStorage.setItem("site-theme", newTheme);
  };

  // Fechar painel ao pressionar ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () =>
      window.removeEventListener("keydown", handleEsc);
  }, [isOpen]);

  return (
    <>
      {/* Botão flutuante de acessibilidade */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-24 right-6 z-[9999] bg-[#0C3C5C] hover:bg-[#2E8BC0] text-white rounded-full p-4 shadow-2xl transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-[#6ECF5A]/50 group"
        aria-label={
          isOpen
            ? "Fechar painel de acessibilidade"
            : "Abrir painel de acessibilidade"
        }
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <img
            src="https://img1.gratispng.com/20180320/tqq/avewxol2x.webp"
            alt="Acessibilidade"
            className="w-7 h-7 rounded-full rounded-full object-cover scale-210"
          />
        )}

        {/* Tooltip */}
        {!isOpen && (
          <span
            className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-[#0C3C5C] text-white px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none shadow-lg"
            style={{
              fontFamily: "Inter, system-ui, sans-serif",
              fontSize: "0.875rem",
              fontWeight: "500",
            }}
          >
            Acessibilidade
          </span>
        )}
      </button>

      {/* Painel de acessibilidade */}
      {isOpen && (
        <div
          className="fixed bottom-44 right-6 z-[9999] bg-white rounded-2xl shadow-2xl p-6 w-full max-w-[340px] border border-gray-200 animate-slideIn backdrop-blur-sm"
          role="dialog"
          aria-labelledby="accessibility-title"
          aria-modal="true"
        >
          {/* Cabeçalho */}
          <div className="flex items-center justify-between mb-6">
            <h3
              id="accessibility-title"
              className="text-[#0C3C5C]"
              style={{ fontSize: "1.25rem", fontWeight: "700" }}
            >
              Acessibilidade
            </h3>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Fechar painel"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          {/* Opções de tema */}
          <div className="space-y-3">
            {/* Modo Normal */}
            <div
              className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                theme === "default"
                  ? "border-[#6ECF5A] bg-[#6ECF5A]/5 shadow-sm"
                  : "border-gray-200 hover:border-[#2E8BC0] hover:bg-gray-50"
              }`}
              onClick={() => handleThemeChange("default")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleThemeChange("default");
                }
              }}
              aria-pressed={theme === "default"}
            >
              <div className="flex items-center gap-3 flex-1">
                <div
                  className={`p-2 rounded-lg transition-colors ${
                    theme === "default"
                      ? "bg-[#6ECF5A]/20"
                      : "bg-gray-100"
                  }`}
                >
                  <Sun
                    className={`w-5 h-5 ${
                      theme === "default"
                        ? "text-[#0C3C5C]"
                        : "text-gray-600"
                    }`}
                  />
                </div>
                <div className="flex-1">
                  <p
                    className="text-gray-900"
                    style={{
                      fontWeight: "600",
                      fontSize: "0.9375rem",
                    }}
                  >
                    Modo Normal
                  </p>
                  <p
                    className="text-gray-500"
                    style={{ fontSize: "0.8125rem" }}
                  >
                    Aparência padrão do site
                  </p>
                </div>
              </div>

              {/* Toggle Switch */}
              <div className="relative inline-block w-12 h-6 flex-shrink-0">
                <div
                  className={`absolute inset-0 rounded-full transition-all duration-300 ${
                    theme === "default"
                      ? "bg-[#6ECF5A]"
                      : "bg-gray-300"
                  }`}
                ></div>
                <div
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-md transition-transform duration-300 ease-in-out ${
                    theme === "default"
                      ? "translate-x-6"
                      : "translate-x-0"
                  }`}
                ></div>
              </div>
            </div>

            {/* Alto Contraste */}
            <div
              className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                theme === "alto-contraste"
                  ? "border-yellow-400 bg-yellow-50 shadow-sm"
                  : "border-gray-200 hover:border-[#2E8BC0] hover:bg-gray-50"
              }`}
              onClick={() =>
                handleThemeChange("alto-contraste")
              }
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleThemeChange("alto-contraste");
                }
              }}
              aria-pressed={theme === "alto-contraste"}
            >
              <div className="flex items-center gap-3 flex-1">
                <div
                  className={`p-2 rounded-lg transition-colors ${
                    theme === "alto-contraste"
                      ? "bg-yellow-100"
                      : "bg-gray-100"
                  }`}
                >
                  <Contrast
                    className={`w-5 h-5 ${
                      theme === "alto-contraste"
                        ? "text-gray-900"
                        : "text-gray-600"
                    }`}
                  />
                </div>
                <div className="flex-1">
                  <p
                    className="text-gray-900"
                    style={{
                      fontWeight: "600",
                      fontSize: "0.9375rem",
                    }}
                  >
                    Alto Contraste
                  </p>
                  <p
                    className="text-gray-500"
                    style={{ fontSize: "0.8125rem" }}
                  >
                    Texto branco, fundo preto
                  </p>
                </div>
              </div>

              {/* Toggle Switch */}
              <div className="relative inline-block w-12 h-6 flex-shrink-0">
                <div
                  className={`absolute inset-0 rounded-full transition-all duration-300 ${
                    theme === "alto-contraste"
                      ? "bg-yellow-400"
                      : "bg-gray-300"
                  }`}
                ></div>
                <div
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-md transition-transform duration-300 ease-in-out ${
                    theme === "alto-contraste"
                      ? "translate-x-6"
                      : "translate-x-0"
                  }`}
                ></div>
              </div>
            </div>

            {/* Modo Escuro */}
            <div
              className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                theme === "dark"
                  ? "border-[#6ECF5A] bg-[#6ECF5A]/5 shadow-sm"
                  : "border-gray-200 hover:border-[#2E8BC0] hover:bg-gray-50"
              }`}
              onClick={() => handleThemeChange("dark")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleThemeChange("dark");
                }
              }}
              aria-pressed={theme === "dark"}
            >
              <div className="flex items-center gap-3 flex-1">
                <div
                  className={`p-2 rounded-lg transition-colors ${
                    theme === "dark"
                      ? "bg-[#6ECF5A]/20"
                      : "bg-gray-100"
                  }`}
                >
                  <Moon
                    className={`w-5 h-5 ${
                      theme === "dark"
                        ? "text-[#0C3C5C]"
                        : "text-gray-600"
                    }`}
                  />
                </div>
                <div className="flex-1">
                  <p
                    className="text-gray-900"
                    style={{
                      fontWeight: "600",
                      fontSize: "0.9375rem",
                    }}
                  >
                    Modo Escuro
                  </p>
                  <p
                    className="text-gray-500"
                    style={{ fontSize: "0.8125rem" }}
                  >
                    Dark mode clássico e suave
                  </p>
                </div>
              </div>

              {/* Toggle Switch */}
              <div className="relative inline-block w-12 h-6 flex-shrink-0">
                <div
                  className={`absolute inset-0 rounded-full transition-all duration-300 ${
                    theme === "dark"
                      ? "bg-[#6ECF5A]"
                      : "bg-gray-300"
                  }`}
                ></div>
                <div
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-md transition-transform duration-300 ease-in-out ${
                    theme === "dark"
                      ? "translate-x-6"
                      : "translate-x-0"
                  }`}
                ></div>
              </div>
            </div>
          </div>

          {/* Footer do painel */}
          <div className="mt-5 pt-4 border-t border-gray-200">
            <p
              className="text-gray-500 text-center"
              style={{ fontSize: "0.75rem", lineHeight: "1.4" }}
            >
              Sua preferência será salva automaticamente
            </p>
          </div>
        </div>
      )}

      {/* Overlay escuro ao abrir painel (mobile) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-[9998] md:hidden animate-fadeIn"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        ></div>
      )}
    </>
  );
}