import world from "@svg-maps/world";
import { InteractiveMap, type MapCountry } from "@/components/InteractiveMap";
import type { Locale } from "@/i18n/config";
import { t } from "@/i18n/t";
import { ui } from "@/i18n/ui";
import { buildMapLabels } from "@/lib/map-labels";
import { marketByMapId, marketStatusByMapId } from "@/lib/markets";

const palette = {
  dark: { market: "#e5a82b", base: "#2a3a5c", stroke: "#0a1630", label: "#ffffff", halo: "#0a1630" },
  light: { market: "#1a4590", base: "#d9dfeb", stroke: "#ffffff", label: "#0a1630", halo: "#ffffff" },
} as const;

const [, , WORLD_WIDTH, WORLD_HEIGHT] = world.viewBox.split(" ").map(Number);

function countryName(locale: Locale, id: string, fallback: string) {
  // The map also has non-ISO ids (e.g. "um-dq") that Intl.DisplayNames rejects.
  if (locale === "en" || !/^[a-z]{2}$/.test(id)) return fallback;
  return new Intl.DisplayNames([locale], { type: "region", fallback: "none" }).of(id.toUpperCase()) ?? fallback;
}

export function MarketsMap({
  locale,
  variant = "dark",
}: {
  locale: Locale;
  variant?: "dark" | "light";
}) {
  const colors = palette[variant];
  const statusById = marketStatusByMapId();
  const marketLookup = marketByMapId();
  const copy = ui.marketsPage;

  const statusLabel = (id: string) => {
    const status = statusById.get(id);
    if (!status) return undefined;
    return t(locale, status === "active" ? copy.mapStatusActive : copy.mapStatusDeveloping);
  };

  const labeled = world.locations.map((location) => {
    const market = marketLookup.get(location.id);
    return {
      ...location,
      // A market spanning several countries (Gulf Region) still names each one.
      name:
        market?.mapIds.length === 1
          ? t(locale, market.name)
          : countryName(locale, location.id, location.name),
      isMarket: Boolean(market),
      isActive: market?.status === "active",
    };
  });
  const labels = buildMapLabels(labeled);
  const countries: MapCountry[] = labeled.map((country) => ({
    id: country.id,
    name: country.name,
    isMarket: country.isMarket,
    isActive: country.isActive,
    status: statusLabel(country.id),
  }));

  return (
    <div
      className={`overflow-hidden rounded-xl lg:mx-auto lg:w-[min(1120px,76.5vw)] lg:max-w-none ${
        variant === "dark" ? "mx-auto max-w-3xl bg-ink" : "w-full"
      }`}
    >
      {variant === "dark" ? (
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3 md:px-5">
          <span className="h-2 w-2 rounded-full" style={{ background: colors.market }} />
          <p className="text-[11px] font-semibold tracking-wider text-white/60 uppercase">
            {t(locale, copy.mapLabel)}
          </p>
        </div>
      ) : null}

      <div className="px-2 pb-2 pt-1 md:px-3 md:pb-3">
        <InteractiveMap
          width={WORLD_WIDTH}
          height={WORLD_HEIGHT}
          label={t(locale, copy.mapAlt)}
          variant={variant}
          strings={{
            zoomIn: t(locale, copy.mapZoomIn),
            zoomOut: t(locale, copy.mapZoomOut),
            reset: t(locale, copy.mapReset),
            hint: t(locale, copy.mapHint),
          }}
          colors={colors}
          countries={countries}
          labels={labels}
        />
      </div>
    </div>
  );
}
