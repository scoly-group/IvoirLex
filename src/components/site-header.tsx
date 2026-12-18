import Link from "next/link";

const navigation = [
  { label: "Accueil", href: "/" },
  { label: "Textes juridiques", href: "/textes" },
  { label: "Démarches", href: "/demarches" },
  { label: "Ressources", href: "/ressources" },
  { label: "À propos", href: "/a-propos" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-[var(--line)] bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4">
        <Link href="/" className="flex items-center gap-3" aria-label="IvoirLex, accueil">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--navy)] text-lg font-bold text-[var(--gold-light)]">IL</span>
          <span>
            <span className="block font-serif text-2xl font-bold tracking-[0.12em] text-[var(--navy)]">IVOIRLEX</span>
            <span className="block text-[9px] font-semibold tracking-[0.18em] text-[var(--muted)]">LE DROIT À PORTÉE DE MAIN</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-[var(--navy)] transition hover:text-[var(--gold)]">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/connexion" className="rounded-full bg-[var(--navy)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--navy-soft)]">
          Mon espace
        </Link>
      </div>
    </header>
  );
}
