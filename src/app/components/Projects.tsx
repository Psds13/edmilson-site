"use client";

import { projectsData, type ProjectItem } from "@/data/portfolio";
import { motion } from "framer-motion";
import { ExternalLink, FolderGit2 } from "lucide-react";
import Image from "next/image";

function ProjectLinks({ project }: { project: ProjectItem }) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full border border-purple-400/40 bg-purple-600/20 px-4 py-2 text-xs font-semibold text-white transition-all hover:border-purple-400/75 hover:bg-purple-600/35"
      >
        <ExternalLink size={14} aria-hidden="true" />
        <span>Ver demonstração</span>
      </a>

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-gray-200 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
        >
          <FolderGit2 size={14} aria-hidden="true" />
          <span>GitHub</span>
        </a>
      )}
    </div>
  );
}

function ProjectImage({ project, sizes }: { project: ProjectItem; sizes: string }) {
  const isContain = project.imageFit === "contain";

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 ${
        isContain ? "bg-[#0a0418] p-4" : "bg-[#070212]"
      }`}
    >
      <Image
        src={project.image}
        alt={`Interface da aplicação ${project.title}`}
        fill
        sizes={sizes}
        className={
          isContain
            ? "object-contain p-4 transition-transform duration-500 group-hover:scale-[1.03]"
            : "object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        }
      />
    </div>
  );
}

export default function Projects() {
  const featuredProjects = projectsData.filter((project) => project.featured);
  const otherProjects = projectsData.filter((project) => !project.featured);

  return (
    <section
      id="projetos"
      aria-labelledby="projects-title"
      className="relative border-t border-white/5 py-24 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 max-w-3xl space-y-3"
        >
          <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-purple-400">
            Portfólio
          </span>
          <h2 id="projects-title" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Projetos <span className="text-gradient">Desenvolvidos</span>
          </h2>
          <p className="text-base leading-relaxed text-gray-400">
            Aplicações construídas ao longo da minha trajetória para praticar desenvolvimento Front-end e Back-end, explorar novas ferramentas e resolver necessidades reais.
          </p>
        </motion.div>

        {/* Projetos em destaque */}
        <div className="mb-20 space-y-10">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-lg font-semibold text-white">Projetos em destaque</h3>
            <span className="font-mono text-xs text-purple-300">
              {String(featuredProjects.length).padStart(2, "0")} selecionados
            </span>
          </div>

          <div className="space-y-10">
            {featuredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="surface-card group grid grid-cols-1 items-center gap-8 rounded-3xl p-6 sm:p-8 lg:grid-cols-12"
              >
                <div className={`min-w-0 lg:col-span-6 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <ProjectImage project={project} sizes="(max-width: 1023px) 100vw, 48vw" />
                </div>

                <div className={`min-w-0 space-y-5 lg:col-span-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="space-y-2">
                    <span className="font-mono text-xs font-medium uppercase tracking-wider text-purple-300">
                      {project.category}
                    </span>
                    <h4 className="text-2xl font-bold text-white sm:text-3xl">{project.title}</h4>
                    <p className="text-base leading-relaxed text-gray-300">{project.summary}</p>
                  </div>

                  <dl className="grid gap-3 rounded-2xl border border-white/5 bg-white/[0.02] p-4 text-sm">
                    <div>
                      <dt className="font-semibold text-gray-200">Problema ou necessidade</dt>
                      <dd className="mt-0.5 leading-relaxed text-gray-400">{project.problem}</dd>
                    </div>
                    <div className="border-t border-white/5 pt-3">
                      <dt className="font-semibold text-gray-200">Objetivo</dt>
                      <dd className="mt-0.5 leading-relaxed text-gray-400">{project.objective}</dd>
                    </div>
                  </dl>

                  <ul className="flex flex-wrap gap-2" aria-label={`Tecnologias utilizadas em ${project.title}`}>
                    {project.techs.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-gray-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <ProjectLinks project={project} />
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Outros projetos */}
        <div className="space-y-8">
          <div className="space-y-2 border-b border-white/10 pb-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Outros projetos</h3>
              <span className="font-mono text-xs text-blue-300">
                {String(otherProjects.length).padStart(2, "0")} projetos
              </span>
            </div>
            <p className="text-sm text-gray-400">
              A divisão acima apenas destaca projetos que representam etapas marcantes da minha evolução; todos os projetos abaixo também fazem parte da minha prática como desenvolvedor.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {otherProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="surface-card group flex min-w-0 flex-col justify-between rounded-2xl p-6 transition-colors hover:border-white/15"
              >
                <div className="space-y-5">
                  <ProjectImage project={project} sizes="(max-width: 767px) 100vw, 45vw" />

                  <div className="space-y-2">
                    <span className="font-mono text-xs font-medium uppercase tracking-wider text-blue-300">
                      {project.category}
                    </span>
                    <h4 className="text-xl font-bold text-white">{project.title}</h4>
                    <p className="text-sm leading-relaxed text-gray-300">{project.summary}</p>
                  </div>

                  <dl className="space-y-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-4 text-xs sm:text-sm">
                    <div>
                      <dt className="font-semibold text-gray-200">Problema ou necessidade</dt>
                      <dd className="mt-0.5 leading-relaxed text-gray-400">{project.problem}</dd>
                    </div>
                    <div className="border-t border-white/5 pt-2.5">
                      <dt className="font-semibold text-gray-200">Objetivo</dt>
                      <dd className="mt-0.5 leading-relaxed text-gray-400">{project.objective}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-5 space-y-4 border-t border-white/5 pt-4">
                  <ul className="flex flex-wrap gap-1.5" aria-label={`Tecnologias utilizadas em ${project.title}`}>
                    {project.techs.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-gray-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <ProjectLinks project={project} />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
