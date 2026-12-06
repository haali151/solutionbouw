import type { Metadata } from "next";
import Link from "next/link";
import ElektrischeHaardenClient from "./ElektrischeHaardenClient";
import { haardenCatalog, haardenBrands, haardenCards } from "../DATA/haarden-catalog";

export const metadata: Metadata = {
  title: "Elektrische Sfeerhaarden | Elektrische Haard Kopen",

  description:
    "Elektrische sfeerhaard kopen? Ontdek elektrische inbouwhaarden, cinewall haarden en moderne sfeerhaarden van diverse merken bij Wallmade.",

  keywords: [
    "elektrische sfeerhaard",
    "elektrische haard",
    "elektrische haard kopen",
    "elektrische inbouwhaard",
    "inbouwhaard elektrisch",
    "sfeerhaard",
    "sfeerhaard kopen",
    "sfeerhaard voor cinewall",
    "elektrische haard cinewall",
    "cinewall haard",
    "3-zijdige elektrische haard",
    "driezijdige sfeerhaard",
    "moderne elektrische haard",
    "elektrische haard woonkamer",
    "Wallmade sfeerhaard",
  ],

  alternates: {
    canonical: "/elektrische-haarden",
  },

  openGraph: {
    title: "Elektrische Sfeerhaarden | Wallmade",
    description:
      "Ontdek elektrische sfeerhaarden, inbouwhaarden en haarden voor jouw cinewall bij Wallmade.",
    url: "https://wallmade.nl/elektrische-haarden",
    siteName: "Wallmade",
    locale: "nl_NL",
    type: "website",
    images: [
      {
        url:
          haardenCatalog.find((product) => product.images?.[0])?.images?.[0] ??
          "/hero-cinewall.png",
        alt: "Elektrische sfeerhaarden van Wallmade",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Elektrische Sfeerhaarden | Wallmade",
    description:
      "Bekijk elektrische inbouwhaarden en sfeerhaarden voor cinewalls.",
    images: [
      haardenCatalog.find((product) => product.images?.[0])?.images?.[0] ??
        "/hero-cinewall.png",
    ],
  },
};

export default function ElektrischeHaardenPage() {
  const baseUrl = "https://wallmade.nl";

  const products = haardenCatalog.map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `${baseUrl}/elektrische-haarden/${product.slug}`,
    name: product.name,
  }));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${baseUrl}/elektrische-haarden/#collection`,
        url: `${baseUrl}/elektrische-haarden`,
        name: "Elektrische Sfeerhaarden",
        description:
          "Elektrische sfeerhaarden, elektrische inbouwhaarden en haarden voor cinewalls bij Wallmade.",
        inLanguage: "nl-NL",
      },
      {
        "@type": "ItemList",
        "@id": `${baseUrl}/elektrische-haarden/#products`,
        name: "Elektrische sfeerhaarden",
        numberOfItems: products.length,
        itemListElement: products,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: baseUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Elektrische haarden",
            item: `${baseUrl}/elektrische-haarden`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />

      <ElektrischeHaardenClient products={haardenCards} brands={haardenBrands} />
      <section className="border-t border-black/10 bg-[#EEE5DA] px-5 py-10 text-[#201A16] sm:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-light tracking-tight">Modellen per merk</h2>
          <p className="mt-2 text-sm text-[#55483F]">Ga rechtstreeks naar de elektrische haard die je zoekt.</p>
          <div className="mt-5 divide-y divide-black/15 border-y border-black/15">
            {haardenBrands.map((brand) => {
              const models = haardenCards.filter((product) => product.brand === brand);
              return (
                <details key={brand} className="py-3">
                  <summary className="min-h-8 cursor-pointer font-medium">{brand} ({models.length})</summary>
                  <ul className="grid gap-x-6 gap-y-2 pb-3 pl-4 pt-2 sm:grid-cols-2">
                    {models.map((product) => (
                      <li key={product.slug}><Link href={`/elektrische-haarden/${product.slug}`} prefetch={false} className="text-sm underline underline-offset-4">{product.name}</Link></li>
                    ))}
                  </ul>
                </details>
              );
            })}
          </div>
          <Link href="/cinewall-met-haard" className="mt-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Bekijk hoe een haard in een cinewall past</Link>
        </div>
      </section>
    </>
  );
}
