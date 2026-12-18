import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--paper)] px-5 text-center">
      <div>
        <p className="text-sm font-bold tracking-[0.2em] text-[var(--gold)]">IVOIRLEX</p>
        <h1 className="mt-4 font-serif text-5xl font-semibold text-[var(--navy)]">404</h1>
        <p className="mt-3 text-[var(--muted)]">Cette page n'existe pas ou n'est plus disponible.</p>
        <Link href="/" className="mt-7 inline-flex rounded-full bg-[var(--navy)] px-6 py-3 text-sm font-semibold text-white">Retour à l'accueil</Link>
      </div>
    </main>
  );
}
