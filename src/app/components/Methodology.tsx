"use client";

import {
  certificationsData,
  educationTimeline,
  languagesData,
  type EducationItem,
} from "@/data/portfolio";
import { motion } from "framer-motion";
import { Award, BookOpen, ExternalLink, GraduationCap, Languages } from "lucide-react";
import Image from "next/image";

function TimelineColumn({
  title,
  items,
}: {
  title: string;
  items: EducationItem[];
}) {
  return (
    <div className="space-y-5">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <ol className="relative space-y-4 border-l border-purple-500/30 pl-6">
        {items.map((item) => (
          <li key={item.id} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full border-2 border-[#030008] ${
                item.status === "Concluído" ? "bg-purple-400" : "bg-amber-400"
              }`}
            />
            <div className="surface-card rounded-2xl p-5 transition-colors hover:border-white/15">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-purple-300">{item.period}</span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                    item.status === "Concluído"
                      ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-300"
                      : "border-amber-400/30 bg-amber-500/10 text-amber-300"
                  }`}
                >
                  {item.status}
                </span>
              </div>
              <h4 className="text-base font-semibold text-white">{item.course}</h4>
              <p className="mt-1 text-sm text-gray-400">{item.institution}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Methodology() {
  const academicItems = educationTimeline.filter(
    (item) => item.category === "Formação acadêmica"
  );
  const technicalItems = educationTimeline.filter(
    (item) => item.category === "Formação técnica"
  );
  const certifications = certificationsData.filter(
    (item) => item.category === "Certificação"
  );
  const complementaryCourses = certificationsData.filter(
    (item) => item.category === "Curso complementar"
  );

  return (
    <section
      id="formacao"
      aria-labelledby="education-title"
      className="relative border-t border-white/5 pt-20 pb-14 md:pt-24 md:pb-16"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 max-w-2xl space-y-3"
        >
          <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-emerald-400">
            Trajetória
          </span>
          <h2 id="education-title" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Formação e <span className="text-gradient">Aprendizado</span>
          </h2>
          <p className="text-base leading-relaxed text-gray-400">
            Registro da minha formação acadêmica, cursos técnicos, cursos complementares e certificações concluídas.
          </p>
        </motion.div>

        {/* Formação acadêmica e técnica */}
        <div className="mb-16">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-400">
              <GraduationCap size={20} aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-white">Linha do tempo acadêmica e técnica</h3>
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            <TimelineColumn title="Formação acadêmica" items={academicItems} />
            <TimelineColumn title="Formação técnica" items={technicalItems} />
          </div>
        </div>

        {/* Certificações */}
        <div className="mb-12 space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
              <Award size={20} aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Certificações</h3>
              <p className="text-sm text-gray-400">
                Qualificações profissionais e trilhas certificadas concluídas.
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <a
                key={cert.id}
                href={cert.image}
                target="_blank"
                rel="noreferrer"
                aria-label={`Abrir certificado: ${cert.title} (${cert.issuer})`}
                className="surface-card group flex flex-col overflow-hidden rounded-2xl transition-colors hover:border-blue-400/35"
              >
                <div className="relative aspect-[1.414/1] w-full overflow-hidden bg-white/[0.02]">
                  <Image
                    src={cert.image}
                    alt={`Certificado de ${cert.title} — ${cert.issuer}`}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-blue-300">
                        {cert.issuer}
                      </span>
                      <span className="font-mono text-[11px] text-gray-400">
                        {cert.year}
                        {cert.hours ? ` · ${cert.hours}` : ""}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-white group-hover:text-blue-200">
                      {cert.title}
                    </h4>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs text-gray-400 group-hover:text-white">
                    <ExternalLink size={13} aria-hidden="true" />
                    Visualizar certificado
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Cursos complementares */}
        <div className="mb-12 space-y-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
              <BookOpen size={20} aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Cursos complementares</h3>
              <p className="text-sm text-gray-400">
                Capacitações realizadas em desenvolvimento web e organização de projetos.
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {complementaryCourses.map((course) => (
              <a
                key={course.id}
                href={course.image}
                target="_blank"
                rel="noreferrer"
                aria-label={`Abrir certificado do curso: ${course.title} (${course.issuer})`}
                className="surface-card group flex flex-col overflow-hidden rounded-2xl transition-colors hover:border-emerald-400/35"
              >
                <div className="relative aspect-[1.414/1] w-full overflow-hidden bg-white/[0.02]">
                  <Image
                    src={course.image}
                    alt={`Certificado do curso ${course.title} — ${course.issuer}`}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                        {course.issuer}
                      </span>
                      <span className="font-mono text-[11px] text-gray-400">
                        {course.year}
                        {course.hours ? ` · ${course.hours}` : ""}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-white group-hover:text-emerald-200">
                      {course.title}
                    </h4>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs text-gray-400 group-hover:text-white">
                    <ExternalLink size={13} aria-hidden="true" />
                    Visualizar certificado
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Idiomas */}
        <div className="surface-card rounded-2xl p-6 sm:p-8">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-purple-300">
              <Languages size={20} aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-white">Idiomas</h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {languagesData.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4"
              >
                <span className="text-base font-medium text-white">{lang.name}</span>
                <span className="font-mono text-sm text-gray-300">{lang.level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
