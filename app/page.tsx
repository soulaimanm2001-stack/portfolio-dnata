"use client";

import { useState } from "react";

type IconProps = { className?: string };

const experience = [
  {
    period: "07/2022 - 10/2023",
    title: "Agent bagagiste à temps partiel",
    detail:
      "Expérience menée durant mes études, avec apprentissage du rythme aéroportuaire, du tri bagages et du respect des consignes terrain."
  },
  {
    period: "11/2023 - 05/2026",
    title: "Agent bagagiste à temps plein",
    detail:
      "Montée en responsabilité sur les opérations bagages, la cadence, la coordination avec l'équipe et la fiabilité des départs et arrivées."
  }
];

const strengths = [
  { title: "Tri bagages", text: "Lecture des flux, destinations, catégories et priorités avec précision.", icon: BaggageIcon },
  { title: "Sécurité", text: "Respect strict des procédures, des zones et des consignes opérationnelles.", icon: ShieldIcon },
  { title: "Cadence", text: "Habitué aux rythmes soutenus, aux pics d'activité et aux délais courts.", icon: BoltIcon },
  { title: "Équipe", text: "Communication claire, entraide et attitude fiable sur le terrain.", icon: TeamIcon },
  { title: "Ponctualité", text: "Conscience forte du timing dans les opérations aériennes.", icon: ClockIcon },
  { title: "Flexibilité", text: "Disponible pour horaires décalés, semaine et week-ends.", icon: CalendarIcon }
];

const fit = [
  "Près de quatre ans d'expérience dans les opérations bagages.",
  "Bonne condition physique et résistance au stress.",
  "Permis de conduire valable.",
  "Français courant, lu et parlé.",
  "Motivation pour évoluer durablement dans l'aviation."
];

export default function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden text-aviation-slate">
      <section className="hero-surface relative px-5 pb-20 pt-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <nav className="reveal flex items-center justify-between rounded-full border border-white/70 bg-white/75 px-4 py-3 shadow-soft backdrop-blur-2xl sm:px-6">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-aviation-night text-sm font-black text-white">SM</span>
              <span className="hidden text-sm font-semibold text-aviation-night sm:block">Candidature Dnata Switzerland AG</span>
            </div>
            <a href="#experience" className="rounded-full px-4 py-2 text-sm font-bold text-aviation-blue transition hover:bg-aviation-blue/10">
              Voir l'expérience
            </a>
          </nav>

          <div className="grid min-h-[calc(100vh-7rem)] items-center gap-14 py-16 lg:grid-cols-[1.04fr_0.96fr]">
            <div className="reveal max-w-4xl">
              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-aviation-blue/10 bg-white/70 px-4 py-2 text-sm font-bold text-aviation-blue shadow-soft backdrop-blur-xl">
                <span className="size-2 rounded-full bg-aviation-lime shadow-[0_0_0_7px_rgba(73,180,109,0.14)]" />
                Disponible immédiatement
              </div>
              <h1 className="text-6xl font-black leading-[0.92] tracking-normal text-aviation-night sm:text-7xl lg:text-8xl">
                Soulaiman Messaya
              </h1>
              <p className="mt-8 max-w-2xl text-xl font-medium leading-8 text-slate-600 sm:text-2xl">
                Candidature au poste d'Agent piste & Agent tri-bagages en CDD chez dnata Switzerland AG, Genève-Aéroport.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <button onClick={() => setIsContactOpen(true)} className="inline-flex items-center justify-center gap-3 rounded-full bg-aviation-night px-7 py-4 text-base font-extrabold text-white shadow-premium transition duration-300 hover:-translate-y-1 hover:bg-aviation-blue">
                  <PhoneIcon className="size-5" />
                  Me contacter
                </button>
                <a href="/Soulaiman_Messaya_CV_DNATA.pdf" download className="inline-flex items-center justify-center gap-3 rounded-full border border-slate-200 bg-white px-7 py-4 text-base font-extrabold text-aviation-night shadow-soft transition duration-300 hover:-translate-y-1 hover:border-aviation-amber hover:bg-aviation-amber/10">
                  <DownloadIcon className="size-5" />
                  Télécharger mon CV
                </a>
              </div>
            </div>

            <div className="reveal relative mx-auto w-full max-w-md lg:max-w-lg">
              <div className="absolute -inset-6 rounded-[2.25rem] bg-gradient-to-br from-aviation-blue/14 via-white/70 to-aviation-amber/18 blur-2xl" />
              <div className="portrait-card relative overflow-hidden rounded-[2rem] border border-white/80 bg-white p-3 shadow-premium">
                <div className="relative overflow-hidden rounded-[1.5rem] bg-aviation-sky">
                  <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-aviation-blue to-aviation-night text-7xl font-black text-white">SM</div>
                  <img
                    src="/image/photo-soulaiman.png"
                    alt="Portrait de Soulaiman Messaya"
                    className="relative h-[35rem] w-full object-cover object-center"
                    onError={(event) => { event.currentTarget.style.display = "none"; }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="reveal-on-scroll">
              <p className="text-sm font-black uppercase tracking-[0.22em] text-aviation-amber">Expérience</p>
              <h2 className="mt-4 text-4xl font-black text-aviation-night sm:text-5xl">Un parcours bagages solide, construit sur le terrain.</h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                Mon expérience d'agent bagagiste s'est construite progressivement: d'abord à temps partiel pendant mes études, puis à temps plein dans un rythme opérationnel complet.
              </p>
            </div>
            <div className="space-y-5">
              {experience.map((item) => (
                <article key={item.period} className="group rounded-[1.5rem] border border-white bg-white/86 p-6 shadow-soft backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-premium">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-2xl font-black text-aviation-night">{item.title}</h3>
                      <p className="mt-3 text-lg leading-8 text-slate-600">{item.detail}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-aviation-blue/10 px-4 py-2 text-sm font-black text-aviation-blue">{item.period}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-aviation-amber">Atouts</p>
            <h2 className="mt-4 text-4xl font-black text-aviation-night sm:text-5xl">Des réflexes utiles pour les opérations au sol.</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {strengths.map(({ title, text, icon: Icon }) => (
              <article key={title} className="group rounded-[1.5rem] border border-white bg-white/82 p-6 shadow-soft backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-aviation-amber/40 hover:shadow-premium">
                <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-aviation-sky text-aviation-blue transition group-hover:bg-aviation-night group-hover:text-white">
                  <Icon className="size-6" />
                </div>
                <h3 className="text-xl font-black text-aviation-night">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-aviation-night p-8 shadow-premium sm:p-12 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.22em] text-aviation-amber">Pourquoi dnata ?</p>
              <h2 className="mt-4 text-4xl font-black text-white sm:text-5xl">Une envie claire de rejoindre un acteur reconnu du ground handling.</h2>
              <p className="mt-5 text-lg leading-8 text-white/72">
                Je souhaite mettre mon expérience bagages au service d'une équipe structurée, me former aux standards dnata et contribuer à la qualité des opérations à Genève-Aéroport.
              </p>
            </div>
            <div className="grid gap-4">
              {fit.map((item) => (
                <div key={item} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.08] p-4 text-lg font-bold text-white backdrop-blur transition hover:bg-white/[0.13]">
                  <CheckIcon className="size-6 shrink-0 text-aviation-amber" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[2rem] border border-white bg-white/86 p-8 shadow-soft backdrop-blur-xl sm:p-10">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-aviation-blue">Profil</p>
            <h2 className="mt-4 text-4xl font-black text-aviation-night">Prêt pour un poste actif, exigeant et collectif.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              J'aime le travail concret, le mouvement, les responsabilités de terrain et les environnements où la ponctualité et la sécurité ont un impact direct sur le service.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white bg-white/86 p-8 shadow-soft backdrop-blur-xl sm:p-10">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-aviation-amber">Merci</p>
            <h2 className="mt-4 text-4xl font-black text-aviation-night">Merci pour le temps consacré à ma candidature.</h2>
            <button onClick={() => setIsContactOpen(true)} className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-aviation-amber px-7 py-4 text-base font-extrabold text-aviation-night shadow-soft transition duration-300 hover:-translate-y-1 hover:bg-aviation-blue hover:text-white">
              <PhoneIcon className="size-5" />
              Ouvrir le contact
            </button>
          </div>
        </div>
      </section>

      {isContactOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-aviation-night/60 px-5 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="contact-title" onClick={() => setIsContactOpen(false)}>
          <div className="w-full max-w-lg rounded-[2rem] border border-white/70 bg-white p-7 shadow-premium" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.22em] text-aviation-amber">Contact</p>
                <h2 id="contact-title" className="mt-2 text-3xl font-black text-aviation-night">Me contacter</h2>
              </div>
              <button onClick={() => setIsContactOpen(false)} className="grid size-11 place-items-center rounded-full bg-slate-100 text-aviation-night transition hover:bg-aviation-blue hover:text-white" aria-label="Fermer la fenêtre de contact">
                <CloseIcon className="size-5" />
              </button>
            </div>
            <div className="mt-7 space-y-4">
              <a href="tel:+33783425979" className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4 transition hover:border-aviation-blue/30 hover:bg-aviation-sky">
                <PhoneIcon className="size-6 text-aviation-blue" />
                <span><span className="block text-sm font-bold text-slate-500">Téléphone</span><span className="text-lg font-black text-aviation-night">+33 7 83 42 59 79</span></span>
              </a>
              <a href="mailto:Soulaiman.messaya@hotmail.com" className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4 transition hover:border-aviation-blue/30 hover:bg-aviation-sky">
                <MailIcon className="size-6 text-aviation-blue" />
                <span><span className="block text-sm font-bold text-slate-500">Email</span><span className="text-lg font-black text-aviation-night">Soulaiman.messaya@hotmail.com</span></span>
              </a>
              <div className="flex items-center gap-4 rounded-2xl border border-aviation-lime/20 bg-aviation-lime/10 p-4">
                <CheckIcon className="size-6 text-aviation-lime" />
                <span className="text-lg font-black text-aviation-night">Disponible pour horaires décalés</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function SvgIcon({ children, className }: IconProps & { children: React.ReactNode }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;
}
function BaggageIcon(props: IconProps) { return <SvgIcon {...props}><path d="M6 7V6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v1" /><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 20v1" /><path d="M16 20v1" /><path d="M8 11h8" /></SvgIcon>; }
function ShieldIcon(props: IconProps) { return <SvgIcon {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-5" /></SvgIcon>; }
function ClockIcon(props: IconProps) { return <SvgIcon {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></SvgIcon>; }
function BoltIcon(props: IconProps) { return <SvgIcon {...props}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></SvgIcon>; }
function TeamIcon(props: IconProps) { return <SvgIcon {...props}><path d="M17 11h1a3 3 0 0 1 3 3v4" /><path d="M3 18v-4a3 3 0 0 1 3-3h1" /><circle cx="12" cy="7" r="4" /><path d="M8 21v-2a4 4 0 0 1 8 0v2" /></SvgIcon>; }
function CalendarIcon(props: IconProps) { return <SvgIcon {...props}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4" /><path d="M8 2v4" /><path d="M3 10h18" /></SvgIcon>; }
function PhoneIcon(props: IconProps) { return <SvgIcon {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.11 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.32 1.77.57 2.61a2 2 0 0 1-.45 2.11L8 9.67a16 16 0 0 0 6.33 6.33l1.23-1.23a2 2 0 0 1 2.11-.45c.84.25 1.71.45 2.61.57A2 2 0 0 1 22 16.92Z" /></SvgIcon>; }
function DownloadIcon(props: IconProps) { return <SvgIcon {...props}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="M7 10l5 5 5-5" /><path d="M12 15V3" /></SvgIcon>; }
function CheckIcon(props: IconProps) { return <SvgIcon {...props}><path d="M20 6 9 17l-5-5" /></SvgIcon>; }
function CloseIcon(props: IconProps) { return <SvgIcon {...props}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></SvgIcon>; }
function MailIcon(props: IconProps) { return <SvgIcon {...props}><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-10 6L2 7" /></SvgIcon>; }
