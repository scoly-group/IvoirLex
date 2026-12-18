import Link from "next/link";
import { ArrowRight, BookOpen, FileSearch, Scale, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/site-header";

const highlights = [
  {
    icon: BookOpen,
    title: "Comprendre le droit",
    text: "Des repères clairs pour mieux comprendre les règles et les textes applicables en Côte d'Ivoire.",
  },
  {
    icon: FileSearch,
    title: "Retrouver les textes",
    text: "Un accès organisé aux ressources juridiques et aux documents de référence.",
  },
  {
    icon: Scale,
    title: "Mieux s'orienter",
    text: "Des informations pour identifier les démarches et les interlocuteurs adaptés.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <section className="relative overflow-hidden bg-[var(--navy)] text-white">
        <div className="absolute -right-24 -top-32 h-[28rem] w-[28rem] rounded-full border border-white/10" />
        <div className="absolute -right-8 -top-16 h-[20rem] w-[20rem] rounded-full border border-[var(--gold)]/25" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[1.2fr_0.8fr] md:items-center md:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold-light)]">
              <ShieldCheck size={15} /> La référence juridique ivoirienne
            </div>
            <h1 className="max-w-3xl font-serif text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              Le droit ivoirien, <span className="text-[var(--gold-light)]">plus accessible.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              IvoirLex a pour ambition de rapprocher l'information juridique des citoyens, des professionnels et des organisations en Côte d'Ivoire.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/textes" className="inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-6 py-3.5 text-sm font-bold text-[var(--navy)] transition hover:bg-[var(--gold-light)]">
                Explorer les ressources <ArrowRight size={17} />
              </Link>
              <Link href="/a-propos" className="rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">
                Découvrir IvoirLex
              </Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 shadow-2xl backdrop-blur">
              <div className="flex aspect-square flex-col items-center justify-center rounded-[1.5rem] border border-[var(--gold)]/30 bg-gradient-to-br from-white/[0.08] to-transparent p-8 text-center">
                <Scale size={76} strokeWidth={1.15} className="text-[var(--gold-light)]" />
                <div className="mt-5 font-serif text-3xl font-bold tracking-[0.18em] text-[var(--gold-light)]">IVOIRLEX</div>
                <div className="mt-4 h-px w-28 bg-[var(--gold)]" />
                <p className="mt-4 text-xs font-semibold uppercase leading-6 tracking-[0.2em] text-slate-200">
                  Nul n'est censé<br />ignorer la loi
                </p>
              </div>
              <p className="mt-5 text-center text-xs leading-5 text-slate-400">
                Identité officielle : logo original à intégrer dans les ressources de marque du dépôt.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold)]">IvoirLex</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[var(--navy)] md:text-4xl">Une information juridique mieux organisée.</h2>
          <p className="mt-4 leading-7 text-[var(--muted)]">
            Une première interface est en place. Les rubriques et services définitifs seront alignés sur le cahier des charges fonctionnel validé.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {highlights.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl border border-[var(--line)] bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f6efdc] text-[var(--gold)]"><Icon size={23} /></div>
              <h3 className="mt-6 text-lg font-bold text-[var(--navy)]">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[var(--navy)]">Une plateforme pensée pour la Côte d'Ivoire.</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">Le contenu juridique devra être vérifié, daté et rattaché à ses sources officielles.</p>
          </div>
          <Link href="/a-propos" className="inline-flex items-center gap-2 text-sm font-bold text-[var(--navy)] hover:text-[var(--gold)]">En savoir plus <ArrowRight size={16} /></Link>
        </div>
      </section>

      <footer className="bg-[var(--navy)] text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-9 text-sm md:flex-row md:items-center md:justify-between">
          <span className="font-serif font-bold tracking-[0.16em] text-white">IVOIRLEX</span>
          <span>Nul n'est censé ignorer la loi.</span>
          <span className="text-xs text-slate-400">© {new Date().getFullYear()} IvoirLex. Tous droits réservés.</span>
        </div>
      </footer>
    </main>
  );
}
