"use client";

import { siteProfile } from "@/data/portfolio";
import { ArrowUp, Github, Linkedin, Mail, Terminal } from "lucide-react";
import Link from "next/link";

const footerLinks = [
  { label: "Início", href: "#home" },
  { label: "Sobre", href: "#sobre" },
  { label: "Tecnologias", href: "#habilidades" },
  { label: "Projetos", href: "#projetos" },
  { label: "Formação", href: "#formacao" },
  { label: "Contato", href: "#contatos" },
];

const Footer = () => {
  return (
    <footer className="relative border-t border-white/10 bg-[#020006]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-6 py-12 md:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Identidade Dev */}
          <div className="space-y-4 md:col-span-5">
            <Link
              href="#home"
              className="inline-flex items-center gap-3 group"
              aria-label="Edmilson Oliveira — Voltar ao início"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-500/40 bg-purple-500/10 font-mono text-xs font-bold text-purple-200 transition-colors group-hover:border-purple-400/70">
                &lt;EO/&gt;
              </span>
              <span className="text-base font-semibold tracking-tight text-white">
                Edmilson<span className="text-purple-400">.dev</span>
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-gray-400">
              {siteProfile.role} em {siteProfile.shortLocation}. Construindo aplicações web com foco em clareza, prática contínua e aprendizado constante.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-3 py-1 font-mono text-[11px] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              <span>status: disponível para oportunidades</span>
            </div>
          </div>

          {/* Navegação rápida */}
          <div className="space-y-3 md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-widest text-gray-400">
              {"// navegação"}
            </p>
            <nav aria-label="Links do rodapé">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                {footerLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-gray-300 transition-colors hover:text-purple-300"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Canais e topo */}
          <div className="space-y-3 md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-gray-400">
              {"// canais"}
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${siteProfile.email}`}
                  className="inline-flex items-center gap-2 text-gray-300 transition-colors hover:text-white"
                >
                  <Mail size={15} className="text-purple-400" aria-hidden="true" />
                  <span className="break-all font-mono text-xs sm:text-sm">{siteProfile.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteProfile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-gray-300 transition-colors hover:text-white"
                >
                  <Github size={15} className="text-purple-400" aria-hidden="true" />
                  <span className="font-mono text-xs sm:text-sm">github.com/Psds13</span>
                </a>
              </li>
              <li>
                <a
                  href={siteProfile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-gray-300 transition-colors hover:text-white"
                >
                  <Linkedin size={15} className="text-purple-400" aria-hidden="true" />
                  <span className="font-mono text-xs sm:text-sm">LinkedIn</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-400">
            <span>
              © {new Date().getFullYear()} {siteProfile.name}
            </span>
            <span className="hidden sm:inline text-white/20">·</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-gray-400">
              <Terminal size={12} className="text-purple-400" aria-hidden="true" />
              Next.js · TypeScript · Tailwind CSS
            </span>
          </div>

          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-gray-300 transition-colors hover:border-purple-400/50 hover:text-white"
          >
            <span>cd ~/topo</span>
            <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
