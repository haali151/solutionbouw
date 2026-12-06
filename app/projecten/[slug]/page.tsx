import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWallmadeProject, projectPath, projectQuoteLink, wallmadeProjects } from "../../lib/wallmade-projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return wallmadeProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getWallmadeProject((await params).slug);
  if (!project) return { robots: { index: false, follow: false } };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: projectPath(project.slug) },
    openGraph: {
      type: "article",
      title: project.title,
      description: project.summary,
      url: projectPath(project.slug),
      images: [{ url: project.cover.src, alt: project.cover.alt }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = getWallmadeProject((await params).slug);
  if (!project) notFound();

  const path = projectPath(project.slug);
  const base = "https://wallmade.nl";
  const otherProjects = wallmadeProjects.filter((item) => item.slug !== project.slug);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: base },
          { "@type": "ListItem", position: 2, name: "Projecten", item: `${base}/projecten` },
          { "@type": "ListItem", position: 3, name: project.title, item: `${base}${path}` },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${base}${path}#project`,
        url: `${base}${path}`,
        name: project.title,
        description: project.summary,
        inLanguage: "nl-NL",
        primaryImageOfPage: { "@type": "ImageObject", contentUrl: `${base}${project.cover.src}`, caption: project.cover.alt },
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#F3EEE7] text-[#201A16]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <header className="border-b border-[#201A16]/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <Link href="/" className="text-sm font-semibold tracking-[.24em] sm:text-base">WALLMADE</Link>
          <Link href="/projecten" className="rounded-full border border-[#201A16]/20 px-4 py-3 text-sm font-medium hover:bg-white">Alle projecten</Link>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-5 pb-16 pt-7 sm:px-8 sm:pt-10">
        <nav aria-label="Broodkruimel" className="flex flex-wrap gap-2 text-sm text-[#5A4F46]">
          <Link href="/" className="underline-offset-4 hover:underline">Home</Link><span aria-hidden="true">/</span>
          <Link href="/projecten" className="underline-offset-4 hover:underline">Projecten</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{project.title}</span>
        </nav>
        <div className="mt-6 grid gap-7 lg:mt-9 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#805238]">{project.label}</p>
            <h1 className="mt-4 text-4xl font-light leading-[.99] tracking-[-.055em] sm:text-6xl xl:text-7xl">{project.title}</h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#55483F]">{project.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={projectQuoteLink(project)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full bg-[#211B17] px-5 py-3.5 text-sm font-semibold !text-white">
                Vraag advies via WhatsApp
              </a>
              <Link href={`/cinewall-configurator?preset=${project.preset}`} className="inline-flex items-center rounded-full border border-[#201A16]/20 px-5 py-3.5 text-sm font-semibold hover:bg-white">
                Bereken een vergelijkbare opstelling
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/5] min-w-0 overflow-hidden rounded-[28px] bg-[#DDD1C4] sm:aspect-[1/1] lg:aspect-[4/5]">
            <Image src={project.cover.src} alt={project.cover.alt} fill sizes="(min-width: 1280px) 540px, (min-width: 1024px) 45vw, 100vw"
              preload style={{ objectPosition: project.cover.position }} className="object-cover" />
          </div>
        </div>
        <section aria-labelledby="project-details" className="mt-9 grid gap-6 rounded-[28px] border border-[#201A16]/10 bg-[#FBF8F3] p-6 sm:p-9 lg:grid-cols-2">
          <div>
            <h2 id="project-details" className="text-3xl font-light tracking-tight sm:text-4xl">Wat zie je in dit project?</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#55483F]">{project.story}</p>
            <ul className="mt-5 grid gap-3 text-sm">
              {project.features.map((feature) => <li key={feature} className="border-l-2 border-[#A46D4B] pl-3">{feature}</li>)}
            </ul>
          </div>
          {project.detail && (
            <div className="relative aspect-[1.15/1] overflow-hidden rounded-2xl bg-[#DDD1C4]">
              <Image src={project.detail.src} alt={project.detail.alt} fill sizes="(min-width: 1024px) 44vw, 100vw"
                style={{ objectPosition: project.detail.position }} className="object-cover" />
            </div>
          )}
        </section>
        <div className="mt-8 rounded-[24px] bg-[#E8DED1] p-6 sm:p-8">
          <h2 className="text-2xl font-light tracking-tight sm:text-3xl">Maak de indeling passend voor jouw muur</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#55483F]">De configurator geeft een prijsindicatie voor jouw eigen keuzes, niet de prijs van het getoonde project. Stuur de breedte van je wand, je tv-maat en eventueel een foto als je een offerte wilt.</p>
          <Link href="/cinewall-kosten" className="mt-3 inline-block text-sm font-semibold underline underline-offset-4">Bekijk wat de prijs bepaalt</Link>
        </div>
        <section aria-labelledby="related-projects" className="mt-10">
          <h2 id="related-projects" className="text-3xl font-light tracking-tight">Andere cinewall projecten</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {otherProjects.map((item) => (
              <li key={item.slug}>
                <Link href={projectPath(item.slug)} className="block rounded-[18px] border border-[#201A16]/15 px-5 py-4 font-medium hover:bg-white">{item.title} <span aria-hidden="true">→</span></Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
