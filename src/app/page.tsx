import Image from "next/image";
import {
  AtSign,
  ChevronDown,
  Globe,
  HeartHandshake,
  Mail,
  MessageCircle,
} from "lucide-react";

const projectCards = [
  {
    title: "Comprovou",
    description:
      "Plataforma que simplifica a validacao de comprovantes, reduzindo fraudes e trazendo confianca para transacoes.",
    href: "https://comprovou.vercel.app",
    image: "/project-comprovou.svg",
    accent: "pink",
    symbol: "✓",
  },
  {
    title: "Rede",
    description:
      "Plataforma colaborativa para conectar pessoas, compartilhar conhecimento e impulsionar redes.",
    href: "https://rede-plataforma.vercel.app",
    image: "/project-rede.svg",
    accent: "cyan",
    symbol: "∞",
  },
];

const technologies = [
  { label: "NEXT.JS", icon: "N", accent: "pink" },
  { label: "TAILWIND", icon: "~", accent: "cyan" },
  { label: "GITHUB", icon: "GH", accent: "pink" },
  { label: "SUPABASE", icon: "S", accent: "green" },
  { label: "VERCEL", icon: "V", accent: "pink" },
];

const contacts = [
  {
    label: "(32) 9 9159-4895",
    href: "https://wa.me/5532991594895",
    icon: MessageCircle,
    accent: "green",
  },
  {
    label: "thalescampelo@gmail.com",
    href: "mailto:thalescampelo@gmail.com",
    icon: Mail,
    accent: "pink",
  },
  {
    label: "linkedin.com/in/thalescampelo",
    href: "https://www.linkedin.com/in/thalescampelo",
    icon: HeartHandshake,
    accent: "cyan",
  },
];

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/thalescampelo",
    icon: HeartHandshake,
    accent: "cyan",
  },
  {
    label: "GitHub",
    href: "https://github.com/thalescampelodac",
    icon: Globe,
    accent: "pink",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: AtSign,
    accent: "pink",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/5532991594895",
    icon: MessageCircle,
    accent: "green",
  },
  {
    label: "Email",
    href: "mailto:thalescampelo@gmail.com",
    icon: AtSign,
    accent: "cyan",
  },
];

function accentClasses(accent: string) {
  if (accent === "cyan") {
    return "border-cyan-300/45 shadow-[0_0_0_1px_rgba(94,242,255,0.24)_inset,0_0_22px_rgba(94,242,255,0.14)] text-cyan-200";
  }

  if (accent === "green") {
    return "border-green-400/45 shadow-[0_0_0_1px_rgba(74,222,128,0.24)_inset,0_0_22px_rgba(74,222,128,0.14)] text-green-200";
  }

  return "border-fuchsia-300/45 shadow-[0_0_0_1px_rgba(255,79,216,0.24)_inset,0_0_22px_rgba(255,79,216,0.14)] text-pink-200";
}

export default function Home() {
  return (
    <main className="page-shell min-h-screen bg-[#050814] px-3 py-4 text-white sm:px-5 sm:py-5">
      <div className="mx-auto flex w-full max-w-[796px] flex-col gap-3 rounded-[28px] border border-fuchsia-300/18 bg-[linear-gradient(180deg,rgba(10,12,24,0.98),rgba(6,8,14,0.98))] p-3 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset,0_24px_90px_rgba(0,0,0,0.44)]">
        <section className="relative overflow-hidden rounded-[22px] border border-fuchsia-300/18 bg-black">
          <div className="relative aspect-[796/570]">
            <Image
              src="/images/mockup/mockup-base.png"
              alt="Hero baseado no mockup original"
              fill
              priority
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,8,14,0.08),rgba(6,8,14,0.04)_60%,rgba(6,8,14,0.16)_100%)]" />

            <nav className="absolute right-[4.5%] top-[3.7%] flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.14em] text-white/95 sm:text-[13px]">
              <a
                href="#sobre"
                className="rounded-full px-2 py-1 hover:text-pink-300"
              >
                Sobre
              </a>
              <a
                href="#projetos"
                className="rounded-full px-2 py-1 hover:text-pink-300"
              >
                Projetos
              </a>
              <a
                href="#tecnologias"
                className="rounded-full px-2 py-1 hover:text-pink-300"
              >
                Tecnologias
              </a>
              <a
                href="#contato"
                className="rounded-full px-2 py-1 hover:text-pink-300"
              >
                Contato
              </a>
              <button
                type="button"
                className="flex items-center gap-1 rounded-[10px] border border-fuchsia-300/35 bg-black/28 px-3 py-2 text-pink-100 shadow-[0_0_18px_rgba(255,79,216,0.12)]"
              >
                <span>PT</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </nav>

            <div className="absolute bottom-[9.5%] left-[4.2%] flex gap-2 sm:gap-3">
              {socials.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className={`flex h-10 w-10 items-center justify-center rounded-[10px] border bg-black/30 backdrop-blur-sm sm:h-11 sm:w-11 ${accentClasses(social.accent)}`}
                  >
                    <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="projetos"
          className="panel rounded-[22px] px-4 py-4 sm:px-5 sm:py-5"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="text-2xl text-pink-300">🌴</span>
            <h2 className="section-title text-[1.95rem] font-semibold tracking-[0.12em]">
              Projetos
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {projectCards.map((project) => (
              <article
                key={project.title}
                className={`grid gap-4 rounded-[18px] border border-white/10 bg-[linear-gradient(180deg,rgba(10,12,22,0.96),rgba(8,9,16,0.98))] p-4 ${project.accent === "cyan" ? "neon-cyan" : "neon-pink"}`}
              >
                <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
                  <div>
                    <div className="mb-3 flex items-center gap-2">
                      <h3 className="display-font text-[1.45rem] uppercase text-white">
                        {project.title}
                      </h3>
                      <span
                        className={`text-[1.9rem] ${project.accent === "cyan" ? "text-cyan-300" : "text-green-400"}`}
                      >
                        {project.symbol}
                      </span>
                    </div>
                    <p className="text-sm leading-6 text-white/72">
                      {project.description}
                    </p>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`mt-5 inline-flex items-center gap-2 text-sm ${project.accent === "cyan" ? "text-cyan-300" : "text-pink-300"}`}
                    >
                      <span>Acessar projeto</span>
                      <span>→</span>
                    </a>
                  </div>

                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="relative block min-h-[116px] overflow-hidden rounded-[12px] border border-white/10 bg-white/4"
                  >
                    <Image
                      src={project.image}
                      alt={`Preview do projeto ${project.title}`}
                      fill
                      className="object-cover"
                    />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="tecnologias"
          className="panel rounded-[22px] px-4 py-4 sm:px-5 sm:py-5"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="text-2xl text-pink-300">🌴</span>
            <h2 className="section-title text-[1.95rem] font-semibold tracking-[0.12em]">
              Tecnologias
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {technologies.map((tech) => (
              <div
                key={tech.label}
                className={`rounded-[18px] border bg-[linear-gradient(180deg,rgba(14,16,28,0.95),rgba(8,10,16,0.98))] px-3 py-5 text-center ${accentClasses(tech.accent)}`}
              >
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-[12px] border border-white/12 bg-black/28 text-xl font-semibold text-white">
                  {tech.icon}
                </div>
                <p className="display-font text-sm uppercase tracking-[0.08em] text-white">
                  {tech.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-3 sm:grid-cols-[1fr_1fr_0.9fr]">
          <article
            id="sobre"
            className="panel rounded-[22px] border-fuchsia-300/28 px-4 py-4 shadow-[0_0_0_1px_rgba(255,79,216,0.18)_inset,0_0_20px_rgba(255,79,216,0.08)] sm:px-5 sm:py-5"
          >
            <h2 className="display-font text-[1.8rem] uppercase tracking-[0.06em] text-white">
              Sobre Mim
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/76">
              Formado em Analise de Sistemas, com foco em engenharia e
              arquitetura de software, requisitos funcionais e banco de dados.
              Gosto de codigo limpo, sistemas bem pensados e problemas dificeis.
            </p>
            <div className="relative mt-5 h-[110px] overflow-hidden rounded-[12px] border border-fuchsia-300/22">
              <Image
                src="/images/mockup/mockup-base.png"
                alt="Detalhe visual do mockup"
                fill
                className="object-cover object-[center_96%]"
              />
            </div>
          </article>

          <article
            id="contato"
            className="panel rounded-[22px] border-fuchsia-300/28 px-4 py-4 shadow-[0_0_0_1px_rgba(255,79,216,0.18)_inset,0_0_20px_rgba(255,79,216,0.08)] sm:px-5 sm:py-5"
          >
            <h2 className="display-font text-[1.8rem] uppercase tracking-[0.06em] text-white">
              Contato
            </h2>
            <p className="mt-4 text-base text-white/85">
              Bora criar algo incrivel juntos.
            </p>

            <div className="mt-5 space-y-4">
              {contacts.map((contact) => {
                const Icon = contact.icon;

                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3"
                  >
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-[10px] border bg-black/28 ${accentClasses(contact.accent)}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm text-white sm:text-base">
                      {contact.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </article>

          <article className="panel relative overflow-hidden rounded-[22px] border-fuchsia-300/28 shadow-[0_0_0_1px_rgba(255,79,216,0.18)_inset,0_0_20px_rgba(255,79,216,0.08)]">
            <div className="relative h-full min-h-[250px]">
              <Image
                src="/images/mockup/mockup-base.png"
                alt="Card lateral inspirado no mockup"
                fill
                className="object-cover object-[85%_94%]"
              />
            </div>
          </article>
        </section>

        <footer className="pb-2 pt-1 text-center text-sm">
          <p className="text-pink-200/80">
            &copy; 2026 Thales Campelo. All rights reserved.
          </p>
          <p className="mt-1 text-cyan-100/70">
            Built with Next.js, deployed on Vercel.
          </p>
          <div className="mx-auto mt-4 inline-flex rounded-full border border-fuchsia-300/30 bg-[linear-gradient(180deg,rgba(244,71,181,0.92),rgba(208,69,171,0.92))] px-7 py-2 text-lg font-semibold uppercase tracking-[0.12em] text-white shadow-[0_10px_28px_rgba(255,79,216,0.22)]">
            Versao 2 - Vice City
          </div>
        </footer>
      </div>
    </main>
  );
}
