"use client";

import { siteProfile } from "@/data/portfolio";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useState, type FormEvent } from "react";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contacts() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = "Informe seu nome (mínimo de 2 caracteres).";
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = "Informe um endereço de e-mail válido.";
    }
    if (trimmedMessage.length < 10) {
      nextErrors.message = "Escreva uma mensagem com pelo menos 10 caracteres.";
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      return;
    }

    setErrors({});
    setStatus("success");

    const subject = `Contato pelo portfólio — ${name.trim()}`;
    const body = [
      `Nome: ${name.trim()}`,
      `E-mail: ${email.trim()}`,
      "",
      message.trim(),
    ].join("\n");

    const mailtoUrl = `mailto:${siteProfile.email}?${new URLSearchParams({ subject, body })}`;
    window.location.href = mailtoUrl;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteProfile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contatos"
      aria-labelledby="contacts-title"
      className="relative border-t border-white/5 pt-14 pb-20 md:pt-16 md:pb-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-10 max-w-2xl space-y-3"
        >
          <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-purple-400">
            Contato
          </span>
          <h2 id="contacts-title" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Vamos <span className="text-gradient">Conversar</span>
          </h2>
          <p className="text-base leading-relaxed text-gray-400">
            Estou disponível para oportunidades na área de desenvolvimento web, colaborações em projetos ou troca de ideias sobre tecnologia.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="surface-card rounded-2xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex min-w-0 items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-500/10 text-purple-400">
                    <Mail size={20} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-gray-400">
                      E-mail
                    </p>
                    <a
                      href={`mailto:${siteProfile.email}`}
                      className="mt-1 block break-all text-base font-medium text-white transition-colors hover:text-purple-300"
                    >
                      {siteProfile.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copiar endereço de e-mail"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs text-gray-300 transition-colors hover:bg-white/[0.08] hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-emerald-400" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <a
              href={siteProfile.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Abrir conversa no WhatsApp"
              className="surface-card group flex items-center justify-between gap-4 rounded-2xl p-6 transition-colors hover:border-emerald-400/35"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                  <FaWhatsapp size={22} aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-gray-400">
                    WhatsApp
                  </p>
                  <p className="mt-1 text-base font-medium text-white transition-colors group-hover:text-emerald-300">
                    {siteProfile.whatsappLabel}
                  </p>
                </div>
              </div>
              <ExternalLink
                size={16}
                className="shrink-0 text-gray-400 transition-colors group-hover:text-emerald-300"
                aria-hidden="true"
              />
            </a>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <a
                href={siteProfile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="surface-card flex items-center justify-center gap-2.5 rounded-2xl px-4 py-4 text-sm font-medium text-gray-200 transition-colors hover:border-white/25 hover:text-white"
              >
                <Github size={18} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={siteProfile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="surface-card flex items-center justify-center gap-2.5 rounded-2xl px-4 py-4 text-sm font-medium text-gray-200 transition-colors hover:border-blue-400/35 hover:text-white"
              >
                <Linkedin size={18} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="surface-card min-w-0 rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <form className="space-y-5" onSubmit={handleSubmit} noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-xs font-medium text-gray-300">
                    Nome
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    placeholder="Seu nome"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-gray-500 transition-colors focus:border-purple-400 focus:bg-white/[0.06] focus:outline-none"
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-xs font-medium text-gray-300">
                    E-mail
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    placeholder="voce@exemplo.com"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-gray-500 transition-colors focus:border-purple-400 focus:bg-white/[0.06] focus:outline-none"
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-gray-300">
                  Mensagem
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  placeholder="Escreva sua mensagem..."
                  className="w-full resize-y rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-gray-500 transition-colors focus:border-purple-400 focus:bg-white/[0.06] focus:outline-none"
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200"
                >
                  <AlertCircle size={16} className="mt-0.5 shrink-0 text-rose-400" aria-hidden="true" />
                  <span>Verifique os campos destacados antes de enviar sua mensagem.</span>
                </div>
              )}

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200"
                >
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>
                    Mensagem validada e pronta no seu aplicativo de e-mail. Se preferir, copie o endereço{" "}
                    <strong className="font-semibold text-white">{siteProfile.email}</strong> ou fale pelo WhatsApp.
                  </span>
                </div>
              )}

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-gray-400">
                  O envio abre o aplicativo de e-mail configurado no seu dispositivo.
                </p>
                <button type="submit" className="btn-primary shrink-0">
                  <span>Enviar mensagem</span>
                  <Send size={15} aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
