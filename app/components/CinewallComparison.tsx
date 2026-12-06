import Link from "next/link";
import { cinewallPresets, getCinewallPresetDetails, money } from "../lib/cinewall-configurations";

const stepDetails = [
  ["Kies een voorbeeld", "Vergelijk drie opstellingen of begin met een leeg ontwerp."],
  ["Maak het passend", "Pas de breedte, haard, nissen en extra’s aan. Je prijsindicatie verandert mee."],
  ["Vraag een offerte aan", "Stuur jouw keuzes via WhatsApp. Een foto en de exacte wandmaten helpen ons om mee te denken."],
] as const;

function WallDrawing({ shelves, hasFireplace, hasCabinet }: {
  shelves: number;
  hasFireplace: boolean;
  hasCabinet: boolean;
}) {
  return (
    <svg viewBox="0 0 300 120" className="mx-auto h-32 w-full max-w-[310px]" aria-hidden="true" focusable="false">
      <path d="M23 103h254" stroke="currentColor" strokeOpacity=".25" />
      <path d="M47 103V17h206v86" fill="none" stroke="currentColor" strokeOpacity=".7" />
      <rect x="100" y="33" width="100" height="39" rx="3" fill="currentColor" fillOpacity=".14" stroke="currentColor" />
      {shelves > 0 && (
        <path d="M59 31h28v19H59z M59 57h28v19H59z M213 31h28v19h-28z M213 57h28v19h-28z"
          fill="currentColor" fillOpacity=".10" stroke="currentColor" strokeOpacity=".7" />
      )}
      {hasFireplace && (
        <g fill="none" stroke="currentColor">
          <rect x="103" y="79" width="94" height="15" rx="2" />
          <path d="M116 88h10l4-4 4 4h15l4-4 4 4h12l4-4 4 4h7" />
        </g>
      )}
      {hasCabinet && <path d="M59 83h182v12H59z M120 83v12 M180 83v12" fill="none" stroke="currentColor" />}
    </svg>
  );
}

export default function CinewallComparison() {
  return (
    <section id="vergelijk-cinewalls" aria-labelledby="vergelijk-title"
      className="scroll-mt-24 border-y border-[#1C1A18]/10 bg-[#EEE5DA] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid items-end gap-4 lg:grid-cols-[1fr_.55fr] lg:gap-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#805236]">Keuzehulp</p>
            <h2 id="vergelijk-title" className="mt-3 text-3xl font-light tracking-[-0.04em] sm:text-5xl">
              Welke cinewall past bij jou?
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-7 text-[#51463D] sm:text-base">
            Vergelijk drie voorbeeldopstellingen met een prijsindicatie. Open je favoriet direct in de configurator en pas ’m aan jouw muur aan.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {cinewallPresets.map((preset, index) => {
            const { wall, fireplace, cabinet, price } = getCinewallPresetDetails(preset);
            const cabinetText = cabinet.id === "none" ? "Geen tv-meubel" : cabinet.name.replace("TV-meubel ", "");
            return (
              <article key={preset.id} aria-labelledby={`keuze-${preset.id}`}
                className="flex min-w-0 flex-col overflow-hidden rounded-[23px] border border-[#1C1A18]/10 bg-[#FBF8F3]">
                <div className={`relative px-5 pt-3 ${index === 1 ? "bg-[#29211C] text-[#EDBD91]" : "bg-[#E4D5C5] text-[#805236]"}`}>
                  <span className="absolute left-4 top-3 text-xs font-semibold tabular-nums">0{index + 1}</span>
                  <WallDrawing shelves={wall.shelves} hasFireplace={Boolean(fireplace)} hasCabinet={cabinet.id !== "none"} />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 id={`keuze-${preset.id}`} className="text-2xl font-medium tracking-[-0.035em]">{preset.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#51463D]">{preset.description}</p>
                  <dl className="my-5 space-y-2 border-y border-[#1C1A18]/10 py-4 text-sm">
                    <div className="flex justify-between gap-3"><dt className="text-[#65564A]">Breedte</dt><dd className="text-right font-medium">{preset.width} m</dd></div>
                    <div className="flex justify-between gap-3"><dt className="text-[#65564A]">Haard</dt><dd className="text-right font-medium">{fireplace ? `${fireplace.name} ${fireplace.size}` : "Geen haard"}</dd></div>
                    <div className="flex justify-between gap-3"><dt className="text-[#65564A]">Open nissen</dt><dd className="text-right font-medium">{wall.shelves}</dd></div>
                    <div className="flex justify-between gap-3"><dt className="text-[#65564A]">Tv-meubel</dt><dd className="text-right font-medium">{cabinetText}</dd></div>
                  </dl>
                  <div className="mt-auto">
                    <p className="text-3xl font-medium tabular-nums tracking-tight">{money(price)}</p>
                    <p className="mt-1 text-xs text-[#65564A]">Indicatie voor dit voorbeeld, incl. btw</p>
                    <Link href={`/cinewall-configurator?preset=${preset.id}`}
                      aria-label={`Pas het voorbeeld ${preset.name.toLowerCase()} aan`}
                      className="mt-4 flex min-h-12 items-center justify-between gap-3 rounded-full bg-[#211B17] px-5 py-3 text-sm font-semibold !text-white hover:bg-[#3C2C22] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#805236]">
                      Pas dit voorbeeld aan
                      <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3.5 10h12.25M11 5.25 15.75 10 11 14.75" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-4 max-w-3xl text-sm leading-6 text-[#51463D]">
          De getekende voorbeelden zijn schematisch. Afwerking, extra’s en jouw afmetingen kunnen de prijs veranderen.{" "}
          <Link href="/cinewall-kosten" className="font-semibold underline underline-offset-4">Bekijk alle basisprijzen</Link>.
        </p>

        <ol aria-label="Van voorbeeld tot offerte" className="mt-8 grid gap-5 border-t border-[#1C1A18]/15 pt-6 sm:grid-cols-3">
          {stepDetails.map(([title, copy], index) => (
            <li key={title} className="flex items-start gap-3">
              <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#DFCEBD] text-xs font-semibold text-[#573827]">{index + 1}</span>
              <div>
                <h3 className="text-sm font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-6 text-[#51463D]">{copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
