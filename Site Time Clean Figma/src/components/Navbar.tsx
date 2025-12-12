import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<
    string | null
  >(null);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<
    string | null
  >(null);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    
    // Para hashes especiais de formulário, rolar até #contato
    let scrollTarget = targetId;
    if (targetId === "contato-fale" || targetId === "contato-trabalhe") {
      scrollTarget = "contato";
    }
    
    const element = document.getElementById(scrollTarget);

    if (element) {
      // Atualizar o hash antes de rolar
      window.location.hash = href;
      
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setIsMenuOpen(false);
    setOpenDropdown(null);
    setOpenMobileDropdown(null);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-white/20">
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center"
            onClick={(e) => handleNavClick(e, "#home")}
          >
            <img
              src="https://timeclean.com.br/wp-content/webp-express/webp-images/uploads/2023/11/logo-timeclean-grande-1024x380-1-768x285.png.webp"
              alt="Time Clean - Lavanderia Industrial"
              className="h-12 w-auto"
            />
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">
            <a
              href="#home"
              className="text-[#0C3C5C] hover:text-[#2E8BC0] px-4 py-2 rounded-lg transition-colors duration-300"
              style={{
                fontFamily: "Inter, system-ui, sans-serif",
                fontSize: "0.95rem",
                fontWeight: "500",
              }}
              onClick={(e) => handleNavClick(e, "#home")}
            >
              Home
            </a>

            {/* Sobre Nós - Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("sobre")}
            >
              <button
                className="text-[#0C3C5C] hover:text-[#2E8BC0] px-4 py-2 rounded-lg transition-colors duration-300 flex items-center gap-1"
                style={{
                  fontFamily: "Inter, system-ui, sans-serif",
                  fontSize: "0.95rem",
                  fontWeight: "500",
                }}
              >
                Sobre Nós
                <ChevronDown className="w-4 h-4" />
              </button>

              {openDropdown === "sobre" && (
                <div
                  className="absolute top-full left-0 bg-white rounded-lg shadow-lg py-2 min-w-[200px] border border-gray-100"
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <a
                    href="#nossa-historia"
                    className="block px-4 py-2.5 text-[#0C3C5C] hover:bg-[#F3F6F8] hover:text-[#2E8BC0] transition-colors"
                    style={{
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                      fontSize: "0.9rem",
                      fontWeight: "500",
                    }}
                    onClick={(e) =>
                      handleNavClick(e, "#nossa-historia")
                    }
                  >
                    Nossa História
                  </a>
                  <a
                    href="#quem-somos"
                    className="block px-4 py-2.5 text-[#0C3C5C] hover:bg-[#F3F6F8] hover:text-[#2E8BC0] transition-colors"
                    style={{
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                      fontSize: "0.9rem",
                      fontWeight: "500",
                    }}
                    onClick={(e) =>
                      handleNavClick(e, "#quem-somos")
                    }
                  >
                    Quem Somos
                  </a>
                </div>
              )}
            </div>

            {/* Por que Contratar */}
            <a
              href="#por-que-contratar"
              className="text-[#0C3C5C] hover:text-[#2E8BC0] px-4 py-2 rounded-lg transition-colors duration-300"
              style={{
                fontFamily: "Inter, system-ui, sans-serif",
                fontSize: "0.95rem",
                fontWeight: "500",
              }}
              onClick={(e) =>
                handleNavClick(e, "#por-que-contratar")
              }
            >
              Por que Contratar
            </a>

            {/* Quem Confia na Time Clean - Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("clientes")}
            >
              <button
                className="text-[#0C3C5C] hover:text-[#2E8BC0] px-4 py-2 rounded-lg transition-colors duration-300 flex items-center gap-1"
                style={{
                  fontFamily: "Inter, system-ui, sans-serif",
                  fontSize: "0.95rem",
                  fontWeight: "500",
                }}
              >
                Quem Confia
                <ChevronDown className="w-4 h-4" />
              </button>

              {openDropdown === "clientes" && (
                <div
                  className="absolute top-full left-0 mt-1 bg-white rounded-lg shadow-lg py-2 min-w-[240px] border border-gray-100 z-50"
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <a
                    href="#depoimentos"
                    className="block px-4 py-2.5 text-[#0C3C5C] hover:bg-[#F3F6F8] hover:text-[#2E8BC0] transition-colors"
                    style={{
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                      fontSize: "0.9rem",
                      fontWeight: "500",
                    }}
                    onClick={(e) =>
                      handleNavClick(e, "#depoimentos")
                    }
                  >
                    Depoimentos
                  </a>
                  <a
                    href="#inovacao"
                    className="block px-4 py-2.5 text-[#0C3C5C] hover:bg-[#F3F6F8] hover:text-[#2E8BC0] transition-colors"
                    style={{
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                      fontSize: "0.9rem",
                      fontWeight: "500",
                    }}
                    onClick={(e) =>
                      handleNavClick(e, "#inovacao")
                    }
                  >
                    Inovação e Tecnologia
                  </a>
                </div>
              )}
            </div>

            {/* Contato - Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("contato")}
            >
              <button
                className="text-[#0C3C5C] hover:text-[#2E8BC0] px-4 py-2 rounded-lg transition-colors duration-300 flex items-center gap-1"
                style={{
                  fontFamily: "Inter, system-ui, sans-serif",
                  fontSize: "0.95rem",
                  fontWeight: "500",
                }}
              >
                Contato
                <ChevronDown className="w-4 h-4" />
              </button>

              {openDropdown === "contato" && (
                <div
                  className="absolute top-full left-0 mt-1 bg-white rounded-lg shadow-lg py-2 min-w-[200px] border border-gray-100 z-50"
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <a
                    href="#contato-fale"
                    className="block px-4 py-2.5 text-[#0C3C5C] hover:bg-[#F3F6F8] hover:text-[#2E8BC0] transition-colors"
                    style={{
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                      fontSize: "0.9rem",
                      fontWeight: "500",
                    }}
                    onClick={(e) =>
                      handleNavClick(e, "#contato-fale")
                    }
                  >
                    Fale Conosco
                  </a>
                  <a
                    href="#contato-trabalhe"
                    className="block px-4 py-2.5 text-[#0C3C5C] hover:bg-[#F3F6F8] hover:text-[#2E8BC0] transition-colors"
                    style={{
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                      fontSize: "0.9rem",
                      fontWeight: "500",
                    }}
                    onClick={(e) =>
                      handleNavClick(e, "#contato-trabalhe")
                    }
                  >
                    Trabalhe Conosco
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-[#0C3C5C]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-6 pb-4 space-y-2 bg-white rounded-lg">
            <a
              href="#home"
              className="block px-4 py-3 text-[#0C3C5C] hover:bg-[#F3F6F8] rounded-lg transition-all duration-300"
              style={{
                fontFamily: "Inter, system-ui, sans-serif",
                fontSize: "0.95rem",
                fontWeight: "500",
              }}
              onClick={(e) => handleNavClick(e, "#home")}
            >
              Home
            </a>

            {/* Sobre Nós - Mobile Dropdown */}
            <div>
              <button
                onClick={() =>
                  setOpenMobileDropdown(
                    openMobileDropdown === "sobre"
                      ? null
                      : "sobre",
                  )
                }
                className="w-full flex items-center justify-between px-4 py-3 text-[#0C3C5C] hover:bg-[#F3F6F8] rounded-lg transition-all duration-300"
                style={{
                  fontFamily: "Inter, system-ui, sans-serif",
                  fontSize: "0.95rem",
                  fontWeight: "500",
                }}
              >
                Sobre Nós
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${openMobileDropdown === "sobre" ? "rotate-180" : ""}`}
                />
              </button>
              {openMobileDropdown === "sobre" && (
                <div className="ml-4 mt-2 space-y-1">
                  <a
                    href="#nossa-historia"
                    className="block px-4 py-2 text-[#0C3C5C] hover:bg-[#F3F6F8] rounded-lg transition-all duration-300"
                    style={{
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                      fontSize: "0.9rem",
                      fontWeight: "400",
                    }}
                    onClick={(e) =>
                      handleNavClick(e, "#nossa-historia")
                    }
                  >
                    Nossa História
                  </a>
                  <a
                    href="#quem-somos"
                    className="block px-4 py-2 text-[#0C3C5C] hover:bg-[#F3F6F8] rounded-lg transition-all duration-300"
                    style={{
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                      fontSize: "0.9rem",
                      fontWeight: "400",
                    }}
                    onClick={(e) =>
                      handleNavClick(e, "#quem-somos")
                    }
                  >
                    Quem Somos
                  </a>
                </div>
              )}
            </div>

            {/* Por que Contratar - Mobile Dropdown */}
            <a
              href="#por-que-contratar"
              className="block px-4 py-3 text-[#0C3C5C] hover:bg-[#F3F6F8] rounded-lg transition-all duration-300"
              style={{
                fontFamily: "Inter, system-ui, sans-serif",
                fontSize: "0.95rem",
                fontWeight: "500",
              }}
              onClick={(e) =>
                handleNavClick(e, "#por-que-contratar")
              }
            >
              Por que Contratar
            </a>

            {/* Quem Confia - Mobile Dropdown */}
            <div>
              <button
                onClick={() =>
                  setOpenMobileDropdown(
                    openMobileDropdown === "clientes"
                      ? null
                      : "clientes",
                  )
                }
                className="w-full flex items-center justify-between px-4 py-3 text-[#0C3C5C] hover:bg-[#F3F6F8] rounded-lg transition-all duration-300"
                style={{
                  fontFamily: "Inter, system-ui, sans-serif",
                  fontSize: "0.95rem",
                  fontWeight: "500",
                }}
              >
                Quem Confia
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${openMobileDropdown === "clientes" ? "rotate-180" : ""}`}
                />
              </button>
              {openMobileDropdown === "clientes" && (
                <div className="ml-4 mt-2 space-y-1">
                  <a
                    href="#depoimentos"
                    className="block px-4 py-2 text-[#0C3C5C] hover:bg-[#F3F6F8] rounded-lg transition-all duration-300"
                    style={{
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                      fontSize: "0.9rem",
                      fontWeight: "400",
                    }}
                    onClick={(e) =>
                      handleNavClick(e, "#depoimentos")
                    }
                  >
                    Depoimentos
                  </a>

                  <a
                    href="#inovacao"
                    className="block px-4 py-2 text-[#0C3C5C] hover:bg-[#F3F6F8] rounded-lg transition-all duration-300"
                    style={{
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                      fontSize: "0.9rem",
                      fontWeight: "400",
                    }}
                    onClick={(e) =>
                      handleNavClick(e, "#inovacao")
                    }
                  >
                    Inovação e Tecnologia
                  </a>
                </div>
              )}
            </div>

            {/* Contato - Mobile Dropdown */}
            <div>
              <button
                onClick={() =>
                  setOpenMobileDropdown(
                    openMobileDropdown === "contato"
                      ? null
                      : "contato",
                  )
                }
                className="w-full flex items-center justify-between px-4 py-3 text-[#0C3C5C] hover:bg-[#F3F6F8] rounded-lg transition-all duration-300"
                style={{
                  fontFamily: "Inter, system-ui, sans-serif",
                  fontSize: "0.95rem",
                  fontWeight: "500",
                }}
              >
                Contato
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${openMobileDropdown === "contato" ? "rotate-180" : ""}`}
                />
              </button>
              {openMobileDropdown === "contato" && (
                <div className="ml-4 mt-2 space-y-1">
                  <a
                    href="#contato-fale"
                    className="block px-4 py-2 text-[#0C3C5C] hover:bg-[#F3F6F8] rounded-lg transition-all duration-300"
                    style={{
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                      fontSize: "0.9rem",
                      fontWeight: "400",
                    }}
                    onClick={(e) =>
                      handleNavClick(e, "#contato-fale")
                    }
                  >
                    Fale Conosco
                  </a>
                  <a
                    href="#contato-trabalhe"
                    className="block px-4 py-2 text-[#0C3C5C] hover:bg-[#F3F6F8] rounded-lg transition-all duration-300"
                    style={{
                      fontFamily:
                        "Inter, system-ui, sans-serif",
                      fontSize: "0.9rem",
                      fontWeight: "400",
                    }}
                    onClick={(e) =>
                      handleNavClick(e, "#contato-trabalhe")
                    }
                  >
                    Trabalhe Conosco
                  </a>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}