type Photo = { src: string; alt: string; position?: string };
type Project = {
  slug: string;
  title: string;
  label: string;
  summary: string;
  story: string;
  features: readonly string[];
  cover: Photo;
  detail?: Photo;
  preset: "met-haard" | "zonder-haard";
};

export const wallmadeProjects: readonly Project[] = [
  {
    slug: "cinewall-met-haard-zes-verlichte-nissen",
    title: "Cinewall met haard en zes verlichte nissen",
    label: "Met haard • verlichte nissen",
    summary: "Een lichtgrijze tv-wand met een brede inbouwhaard en drie verlichte nissen aan elke kant.",
    story: "De televisie en de brede haard delen het midden van de wand. Links en rechts zorgen drie nissen voor ritme. De spots laten het licht langs de verticale latten vallen, waardoor ook de achterwand van de nissen zichtbaar blijft.",
    features: ["Zes open nissen, drie aan elke kant", "Verticale latten met spots in de nissen", "Ingebouwde televisie en brede haard"],
    cover: { src: "/wallmade-projecten/zes-lichte-nissen.webp", alt: "Lichtgrijze cinewall met zes verlichte nissen, een ingebouwde tv en brede haard", position: "50% 63%" },
    detail: { src: "/wallmade-projecten/detail-verlichte-latten.webp", alt: "Detail van drie nissen met verticale latten en ingebouwde spots", position: "50% 55%" },
    preset: "met-haard",
  },
  {
    slug: "compacte-beige-cinewall-met-haard",
    title: "Compacte beige cinewall met haard",
    label: "Met haard • compacte tv-wand",
    summary: "Een rustige beige tv-wand met een inbouwnis en een haard direct onder het scherm.",
    story: "In deze woonkamer is de aandacht bij de televisie en haard gehouden. Beide zijn in hetzelfde vlak opgenomen, zonder open vakken in de tv-wand. De warme beige afwerking sluit aan op de rest van de ruimte.",
    features: ["Televisie verzonken in de wand", "Inbouwhaard onder het scherm", "Rustige beige afwerking zonder zijvakken"],
    cover: { src: "/wallmade-projecten/compacte-beige-wand.webp", alt: "Beige compacte cinewall met een verzonken televisie en ingebouwde haard in een woonkamer", position: "50% 55%" },
    preset: "met-haard",
  },
  {
    slug: "cinewall-zonder-haard-lichtboog",
    title: "Cinewall zonder haard met lichtboog",
    label: "Zonder haard • zwevend tv-meubel",
    summary: "Een gebogen lichtlijn, verlichte planken en een zwevend tv-meubel met licht eronder.",
    story: "Bij deze wand zorgt licht voor de sfeer, zonder ingebouwde haard. De gebogen lijn rechts vormt een zacht contrast met de verticale latten links. Het licht onder het zwevende meubel laat de vloer zichtbaar.",
    features: ["Gebogen accent met indirect licht", "Donkere latten en twee verlichte planken", "Zwevend tv-meubel met verlichting eronder"],
    cover: { src: "/wallmade-projecten/lichtboog-zonder-haard.webp", alt: "Tv-wand zonder haard met lichtboog, verlichte planken en een zwevend tv-meubel", position: "50% 64%" },
    preset: "zonder-haard",
  },
];

export function projectPath(slug: string) {
  return `/projecten/${slug}`;
}

export function getWallmadeProject(slug: string) {
  return wallmadeProjects.find((project) => project.slug === slug);
}

export function projectQuoteLink(project: Project) {
  const message = [
    "Hallo Wallmade,",
    `Ik wil graag advies over een cinewall zoals jullie project ‘${project.title}’.`,
    "Breedte van mijn wand: … cm",
    "Ik kan ook een foto van mijn wand meesturen.",
  ].join("\n");
  return `https://wa.me/31643583800?text=${encodeURIComponent(message)}`;
}
