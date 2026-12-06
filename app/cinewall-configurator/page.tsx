import CinewallConfigurator from "./configurator";
import { resolveCinewallPreset } from "../lib/cinewall-configurations";

export default async function ConfiguratorPage({
  searchParams,
}: {
  searchParams: Promise<{
    preset?: string | string[];
    design?: string | string[];
  }>;
}) {
  const { preset: requestedPreset, design } = await searchParams;
  const preset = resolveCinewallPreset(requestedPreset);
  const inspirationDesign =
    typeof design === "string" && /^\d{1,2}$/.test(design)
      ? design.padStart(2, "0")
      : "";

  return (
    <CinewallConfigurator
      key={`${preset?.id ?? "default"}:${inspirationDesign}`}
      preset={preset}
      inspirationDesign={inspirationDesign}
    />
  );
}
