import type { Metadata } from "next";
import Link from "next/link";

const path = "/cinewall-zonder-haard";
const title = "Cinewall zonder haard op maat";
const description = "Laat een cinewall zonder haard op maat maken. Kies je breedte, nissen, ledverlichting en tv-meubel. Bekijk de prijsopbouw bij Wallmade.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website", siteName: "Wallmade", locale: "nl_NL" },
  twitter: { card: "summary", title, description },
};

const options = [
  { title: "Vlakke tv-wand", text: "Laat het scherm centraal staan met een rustige, doorlopende afwerking. Bepaal vooraf op welke hoogte je prettig kijkt." },
  { title: "Open nissen en ledverlichting", text: "Kies nissen voor boeken of decoratie. Met ledverlichting leg je het accent op de nissen, zonder dat je een haard nodig hebt." },
  { title: "Zwevend tv-meubel", text: "Gebruik lades om afstandsbedieningen en accessoires op te bergen. Geef ook de maten van je soundbar door, zodat we de plek ervan kunnen meenemen in het ontwerp." },
];

const textLink = "font-medium underline decoration-black/30 underline-offset-4 hover:decoration-black";

export default function CinewallZonderHaardPage() {
  return (
    <main className="min-h-screen bg-[#F3EEE7] text-[#1C1A18]">
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-20 sm:px-8 md:pt-28 lg:px-12">
        <nav aria-label="Broodkruimel" className="mb-10 flex flex-wrap gap-2 text-sm text-[#66564B]">
          <Link href="/" className={textLink}>Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/cinewalls" className={textLink}>Cinewalls</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Zonder haard</span>
        </nav>

        <section className="max-w-3xl">
          <h1 className="text-4xl font-light tracking-[-0.045em] sm:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[#54483E] sm:text-lg">
            Wil je een rustige tv-wand zonder elektrische haard? Kies zelf de breedte,
            afwerking en indeling. Houd de wand strak of maak ruimte voor open nissen,
            ledverlichting en een tv-meubel.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Link href="/cinewall-configurator" className="rounded-full bg-[#171513] px-6 py-3 font-medium" style={{ color: "#fff" }}>
              Stel mijn cinewall samen
            </Link>
            <Link href="/cinewall-kosten" className={textLink}>Bekijk de prijzen</Link>
          </div>
          <Link href="/projecten/cinewall-zonder-haard-lichtboog"
            className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">
            Zie een echte cinewall zonder haard met lichtboog
          </Link>
        </section>

        <section aria-labelledby="indeling" className="mt-14">
          <h2 id="indeling" className="text-3xl font-light sm:text-4xl">Kies de indeling die bij jouw woonkamer past</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {options.map((option) => (
              <article key={option.title} className="rounded-2xl border border-black/10 bg-white/60 p-6">
                <h3 className="text-xl font-medium">{option.title}</h3>
                <p className="mt-3 leading-7 text-[#54483E]">{option.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="kosten" className="mt-14 rounded-3xl border border-black/10 bg-white/60 p-6 sm:p-10">
          <h2 id="kosten" className="text-3xl font-light sm:text-4xl">Wat kost een cinewall zonder haard?</h2>
          <p className="mt-4 max-w-2xl leading-8 text-[#54483E]">
            De prijs hangt af van de breedte, het aantal nissen, de afwerking en het tv-meubel.
            Bekijk de <Link href="/cinewall-kosten" className={textLink}>prijsopbouw</Link> of
            kies <strong>Geen haard</strong> in de <Link href="/cinewall-configurator" className={textLink}>configurator</Link> voor
            een prijsindicatie van jouw samenstelling.
          </p>
          <p className="mt-4 leading-8 text-[#54483E]">
            Twijfel je nog? Bekijk ook onze <Link href="/cinewall-met-haard" className={textLink}>cinewall met elektrische haard</Link>.
          </p>
        </section>
      </div>
    </main>
  );
}
