"use client";

import { siteProfile } from "@/data/portfolio";
import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const heroSocials = [
  { icon: Github, url: siteProfile.githubUrl, label: "GitHub" },
  { icon: Linkedin, url: siteProfile.linkedinUrl, label: "LinkedIn" },
  { icon: Mail, url: `mailto:${siteProfile.email}`, label: "E-mail" },
];

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-[420px] w-[420px] rounded-full bg-purple-600/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[380px] w-[380px] rounded-full bg-blue-600/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="min-w-0 space-y-7 lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-gray-300">
            <MapPin size={14} className="text-purple-400" aria-hidden="true" />
            <span>{siteProfile.location}</span>
          </div>

          <div className="space-y-3">
            <h1
              id="hero-title"
              className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]"
            >
              {siteProfile.name.split(" ")[0]}{" "}
              <span className="text-gradient">{siteProfile.name.split(" ")[1]}</span>
            </h1>
            <p className="font-mono text-lg font-medium tracking-wide text-purple-300 sm:text-xl">
              {siteProfile.role}
            </p>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
            {siteProfile.heroPresentation}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Link href="#projetos" className="btn-primary group">
              <span>Ver projetos</span>
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <a
              href={siteProfile.resumePath}
              download="Edmilson_Oliveira.pdf"
              className="btn-secondary"
            >
              <Download size={17} aria-hidden="true" />
              <span>Baixar currículo</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6 border-t border-white/10 pt-6">
            {heroSocials.map((social) => {
              const Icon = social.icon;
              const isExternal = social.url.startsWith("http");
              return (
                <a
                  key={social.label}
                  href={social.url}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noreferrer" : undefined}
                  aria-label={social.label}
                  className="group inline-flex items-center gap-2 text-sm text-gray-300 transition-colors hover:text-white"
                >
                  <Icon
                    size={18}
                    className="text-gray-400 transition-colors group-hover:text-purple-400"
                    aria-hidden="true"
                  />
                  <span>{social.label}</span>
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex min-w-0 justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-purple-600/20 via-transparent to-blue-600/20 blur-2xl"
            />
            <div className="surface-card relative overflow-hidden rounded-3xl shadow-2xl shadow-black/60">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src="/eusinho.png"
                  alt="Retrato de Edmilson Oliveira, Desenvolvedor Web"
                  fill
                  sizes="(max-width: 640px) 360px, 400px"
                  className="object-cover object-[center_15%]"
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#030008] via-[#030008]/60 to-transparent" />
              </div>
              <div className="flex items-center justify-between border-t border-white/10 bg-[#070212]/90 px-5 py-4">
                <div>
                  <p className="text-sm font-semibold text-white">{siteProfile.name}</p>
                  <p className="text-xs text-gray-400">{siteProfile.role}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  São Luís, MA
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
