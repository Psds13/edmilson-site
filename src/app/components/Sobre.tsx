"use client";

import { siteProfile } from "@/data/portfolio";
import { motion } from "framer-motion";
import { Code2, Compass, Layers, MapPin, TrendingUp } from "lucide-react";

const highlights = [
  {
    icon: Compass,
    title: "Trajetória prática",
    text: "Construo projetos pessoais e acadêmicos para consolidar fundamentos e resolver problemas reais com código.",
    accent: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  },
  {
    icon: Layers,
    title: "Front-end e Back-end",
    text: "Tenho contato com criação de interfaces responsivas no Front-end e com estruturação de rotas, APIs e bancos de dados no Back-end.",
    accent: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  },
  {
    icon: Code2,
    title: "Foco em clareza",
    text: "Procuro desenvolver aplicações organizadas, acessíveis e funcionais, cuidando da experiência de quem vai utilizar o sistema.",
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  },
  {
    icon: TrendingUp,
    title: "Evolução contínua",
    text: "Busco oportunidades para atuar profissionalmente, aprender com novos desafios e seguir evoluindo como desenvolvedor web.",
    accent: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  },
];

export default function Sobre() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      className="relative border-t border-white/5 py-24 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 max-w-2xl space-y-3"
        >
          <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-purple-400">
            Sobre mim
          </span>
          <h2 id="sobre-title" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Minha <span className="text-gradient">Jornada</span>
          </h2>
          <p className="text-base leading-relaxed text-gray-400">
            Um pouco sobre como comecei na tecnologia, o que venho construindo na prática e os próximos passos que busco na área.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="min-w-0 space-y-6 lg:col-span-6"
          >
            <div className="border-l-2 border-purple-500/40 pl-6 space-y-5 text-base leading-relaxed text-gray-300 sm:text-lg">
              <p>
                Minha aproximação com a área de tecnologia começou pela curiosidade de entender como sites e sistemas funcionam por trás da tela, o que me levou à formação técnica e acadêmica em computação.
              </p>
              <p>
                Ao longo dessa caminhada, desenvolvi interesse especial pelo desenvolvimento de aplicações web. Por meio de projetos pessoais e acadêmicos, venho praticando tanto o Front-end — estruturando interfaces e fluxos de navegação — quanto o Back-end, lidando com regras de negócio, APIs e bancos de dados.
              </p>
              <p>
                Cada projeto construído tem sido uma oportunidade concreta de testar soluções, corrigir erros e melhorar minha base técnica. Tenho interesse em aprender novas tecnologias com consistência e busco oportunidades para crescer profissionalmente contribuindo em equipes e projetos reais.
              </p>
            </div>

            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-gray-300">
              <MapPin size={15} className="text-purple-400" aria-hidden="true" />
              <span>{siteProfile.location}</span>
            </div>
          </motion.div>

          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="surface-card rounded-2xl p-6 transition-colors duration-300 hover:border-white/15"
                >
                  <div
                    className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border ${item.accent}`}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 text-base font-semibold text-white">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-400">{item.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
