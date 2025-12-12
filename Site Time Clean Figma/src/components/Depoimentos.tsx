import { Star } from "lucide-react";
import { motion } from "framer-motion";

interface DepoimentoProps {
  nome: string;
  empresa?: string;
  texto: string;
  imagem: string;
}

export function Depoimentos() {
  const depoimentos: DepoimentoProps[] = [
    {
      nome: "Fernanda Duarte",
      empresa: "CleanMax",
      texto:
        "A equipe trouxe um padrão de qualidade que não víamos há anos. Profissionalismo impecável!",
      imagem: "https://i.pravatar.cc/150?img=47",
    },
    {
      nome: "Rafael Monteiro",
      empresa: "TechLab",
      texto:
        "Excelente atendimento e resultado acima do esperado. Recomendo totalmente!",
      imagem: "https://i.pravatar.cc/150?img=12",
    },
    {
      nome: "Patrícia Lima",
      empresa: "BioHigieniza",
      texto:
        "O serviço superou nossas expectativas em todos os aspectos. Muito confiável!",
      imagem: "https://i.pravatar.cc/150?img=32",
    },
  ];

  return (
    <section id="depoimentos" className="w-full py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* TÍTULO COM ANIMAÇÃO */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-[#0C3C5C]"
        >
          Depoimentos de Clientes
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gray-600 mt-2 mb-12"
        >
          O que nossos clientes dizem sobre nós
        </motion.p>

        {/* GRID DE CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {depoimentos.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2, // entra um depois do outro
              }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }} // leve zoom no hover
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition"
            >
              {/* Foto */}
              <img
                src={item.imagem}
                alt={item.nome}
                className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
              />

              <h3 className="text-lg font-semibold">
                {item.nome}
              </h3>

              {item.empresa && (
                <p className="text-sm text-gray-500">
                  {item.empresa}
                </p>
              )}

              <p className="text-gray-700 mt-4 text-sm">
                {item.texto}
              </p>

              {/* Estrelas */}
              <div className="flex justify-center gap-1 mt-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={20}
                    className="fill-current text-yellow-400"
                    strokeWidth={1.2}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}