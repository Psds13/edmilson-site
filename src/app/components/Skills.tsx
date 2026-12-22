"use client";

import { skillCategories } from "@/data/portfolio";
import { motion } from "framer-motion";
import { Network } from "lucide-react";
import type { IconType } from "react-icons";
import {
  FaCss3Alt,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaLinux,
  FaNodeJs,
  FaPhp,
  FaReact,
} from "react-icons/fa";
import {
  SiExpress,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiPostgresql,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const techIcons: Record<string, { icon: IconType; color: string }> = {
  HTML: { icon: FaHtml5, color: "text-orange-400" },
  CSS: { icon: FaCss3Alt, color: "text-blue-400" },
  JavaScript: { icon: SiJavascript, color: "text-yellow-400" },
  TypeScript: { icon: SiTypescript, color: "text-blue-400" },
  React: { icon: FaReact, color: "text-cyan-400" },
  "Next.js": { icon: SiNextdotjs, color: "text-white" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "text-sky-400" },
  "Node.js": { icon: FaNodeJs, color: "text-emerald-400" },
  "Express.js": { icon: SiExpress, color: "text-gray-200" },
  Java: { icon: FaJava, color: "text-orange-400" },
  "Spring Boot": { icon: SiSpringboot, color: "text-green-400" },
  PHP: { icon: FaPhp, color: "text-indigo-400" },
  PostgreSQL: { icon: SiPostgresql, color: "text-blue-300" },
  MySQL: { icon: SiMysql, color: "text-sky-400" },
  Git: { icon: FaGitAlt, color: "text-orange-500" },
  GitHub: { icon: FaGithub, color: "text-gray-100" },
  "APIs REST": { icon: Network, color: "text-emerald-400" },
  Docker: { icon: FaDocker, color: "text-blue-400" },
  Linux: { icon: FaLinux, color: "text-amber-200" },
};

const levelBadgeClass: Record<string, string> = {
  "Prática em projetos": "border-purple-400/25 bg-purple-500/10 text-purple-200",
  "Uso em projetos": "border-blue-400/25 bg-blue-500/10 text-blue-200",
  Familiaridade: "border-white/10 bg-white/[0.04] text-gray-300",
};

export default function Skills() {
  return (
    <section
      id="habilidades"
      aria-labelledby="skills-title"
      className="relative border-t border-white/5 py-24 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-blue-400">
              Conhecimentos
            </span>
            <h2 id="skills-title" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Conhecimentos e <span className="text-gradient">Tecnologias</span>
            </h2>
            <p className="text-base leading-relaxed text-gray-400">
              Tecnologias utilizadas em meus projetos, estudos e atividades práticas. O nível de contato varia entre aplicação direta em projetos e familiaridade adquirida ao longo da formação.
            </p>
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((group, groupIndex) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: groupIndex * 0.06 }}
              className="surface-card rounded-2xl p-6 sm:p-7"
            >
              <div className="mb-5 border-b border-white/10 pb-4">
                <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                <p className="mt-1 text-sm text-gray-400">{group.subtitle}</p>
              </div>

              <ul className="space-y-2.5">
                {group.items.map((skill) => {
                  const iconInfo = techIcons[skill.name];
                  const Icon = iconInfo?.icon ?? Network;
                  const iconColor = iconInfo?.color ?? "text-gray-300";

                  return (
                    <li
                      key={skill.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 transition-colors hover:border-white/15 hover:bg-white/[0.04]"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`text-lg shrink-0 ${iconColor}`} aria-hidden="true" />
                        <span className="text-sm font-medium text-gray-100">{skill.name}</span>
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                          levelBadgeClass[skill.level] ?? levelBadgeClass.Familiaridade
                        }`}
                      >
                        {skill.level}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
