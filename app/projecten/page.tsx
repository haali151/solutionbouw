import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projectPath, wallmadeProjects } from "../lib/wallmade-projects";

export const metadata: Metadata = {
  title: "Cinewall projecten | Bekijk ons maatwerk",
  description: "Bekijk gerealiseerde cinewalls van Wallmade: een wand met zes verlichte nissen, een compacte tv-wand met haard en een ontwerp zonder haard.",
  alternates: { canonical: "/projecten" },
  openGraph: {
    type: "website",
    title: "Gerealiseerde cinewall projecten | Wallmade",
    description: "Drie verschillende cinewalls, gefotografeerd in echte woonruimtes.",
    url: "/projecten",
    images: [{ url: wallmadeProjects[0].cover.src, alt: wallmadeProjects[0].cover.alt }],
  },
};

export default function ProjectenPage() {
  const list = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Cinewall projecten van Wallmade",
    itemListElement: wallmadeProjects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      url: `https://wallmade.nl${projectPath(project.slug)}`,
    })),
  };

  return (
    <main className="min-h-screen bg-[#F3EEE7] text-[#201A16]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(list).replace(/</g, "\\u003c") }} />
      <header className="border-b border-[#201A16]/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <Link href="/" className="text-sm font-semibold tracking-[.24em] sm:text-base">WALLMADE</Link>
          <Link href="/cinewalls#vergelijk-cinewalls" className="rounded-full border border-[#201A16]/20 px-4 py-3 text-sm font-medium hover:bg-white">Vergelijk cinewalls</Link>
        </div>
      </header>
      <section className="mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-16">
        <p className="text-xs font-semibold uppercase tracking-[.24em] text-[#805238]">Echte woonruimtes</p>
        <h1 className="mt-4 max-w-4xl text-5xl font-light leading-[.99] tracking-[-.055em] sm:text-7xl">Cinewall projecten</h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-[#55483F]">Bekijk hoe een haard, open nissen of juist indirect licht de sfeer veranderen. Open een project om de uitvoering van dichtbij te bekijken.</p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {wallmadeProjects.map((project, i) => (
            <article key={project.slug} className={`min-w-0 overflow-hidden rounded-[28px] border border-[#201A16]/10 bg-[#FBF8F3] ${i === 0 ? "md:col-span-2" : ""}`}>
              <Link href={projectPath(project.slug)} className={`group block min-w-0 focus-visible:outline-2 focus-visible:outline-offset-[-4px] ${i === 0 ? "md:grid md:grid-cols-[1.25fr_1fr]" : ""}`}>
                <div className={`relative min-w-0 overflow-hidden bg-[#DDD1C4] ${i === 0 ? "aspect-[1.2/1]" : "aspect-[1.55/1]"}`}>
                  <Image src={project.cover.src} alt={project.cover.alt} fill
                    sizes={i === 0 ? "(min-width: 1280px) 690px, (min-width: 768px) 55vw, 100vw" : "(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"}
                    preload={i === 0}
                    style={{ objectPosition: project.cover.position }}
                    className="object-cover transition duration-500 group-hover:scale-[1.025]" />
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-8">
                  <p className="text-xs font-semibold text-[#7A4E36]">{project.label}</p>
                  <h2 className={`mt-2 font-light leading-tight tracking-[-.035em] ${i === 0 ? "text-3xl sm:text-5xl" : "text-3xl"}`}>{project.title}</h2>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-[#55483F]">{project.summary}</p>
                  <span className="mt-5 text-sm font-semibold underline underline-offset-4">Bekijk het project <span aria-hidden="true">→</span></span>
                </div>
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-10 grid items-center gap-5 rounded-[24px] bg-[#2A211B] p-6 text-white sm:p-9 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="text-3xl font-light tracking-tight">Welke indeling past bij jou?</h2>
            <p className="mt-2 text-sm leading-6 text-[#E8D9CA]">Vergelijk drie opstellingen en bereken een prijsindicatie voor je eigen muur.</p>
          </div>
          <Link href="/cinewalls#vergelijk-cinewalls" className="w-fit rounded-full bg-[#FBF8F3] px-5 py-3 text-sm font-semibold !text-[#201A16]">Vergelijk opstellingen</Link>
        </div>
      </section>
    </main>
  );
}
