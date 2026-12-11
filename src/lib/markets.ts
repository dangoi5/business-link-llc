import { loc, type Loc } from "@/i18n/t";

export type MarketRegion =
  | "Americas"
  | "Caribbean"
  | "Africa"
  | "Europe"
  | "Asia-Pacific"
  | "Middle East";

export type MarketStatus = "active" | "developing";

/**
 * Add or remove markets here. `mapIds` are ISO 3166-1 alpha-2 codes
 * (lowercase) matching @svg-maps/world location ids.
 */
export type Market = {
  id: string;
  name: Loc;
  region: MarketRegion;
  status: MarketStatus;
  mapIds: string[];
};

export const markets: Market[] = [
  {
    id: "united-states",
    name: loc("United States", "Estados Unidos", "Stati Uniti"),
    region: "Americas",
    status: "active",
    mapIds: ["us"],
  },
  {
    id: "mexico",
    name: loc("Mexico", "México", "Messico"),
    region: "Americas",
    status: "active",
    mapIds: ["mx"],
  },
  {
    id: "jamaica",
    name: loc("Jamaica", "Jamaica", "Giamaica"),
    region: "Caribbean",
    status: "active",
    mapIds: ["jm"],
  },
  {
    id: "dominican-republic",
    name: loc("Dominican Republic", "República Dominicana", "Repubblica Dominicana"),
    region: "Caribbean",
    status: "active",
    mapIds: ["do"],
  },
  {
    id: "haiti",
    name: loc("Haiti", "Haití", "Haiti"),
    region: "Caribbean",
    status: "developing",
    mapIds: ["ht"],
  },
  {
    id: "trinidad-and-tobago",
    name: loc("Trinidad and Tobago", "Trinidad y Tobago", "Trinidad e Tobago"),
    region: "Caribbean",
    status: "developing",
    mapIds: ["tt"],
  },
  {
    id: "colombia",
    name: loc("Colombia", "Colombia", "Colombia"),
    region: "Americas",
    status: "active",
    mapIds: ["co"],
  },
  {
    id: "peru",
    name: loc("Peru", "Perú", "Perù"),
    region: "Americas",
    status: "active",
    mapIds: ["pe"],
  },
  {
    id: "ecuador",
    name: loc("Ecuador", "Ecuador", "Ecuador"),
    region: "Americas",
    status: "active",
    mapIds: ["ec"],
  },
  {
    id: "panama",
    name: loc("Panama", "Panamá", "Panama"),
    region: "Americas",
    status: "active",
    mapIds: ["pa"],
  },
  {
    id: "el-salvador",
    name: loc("El Salvador", "El Salvador", "El Salvador"),
    region: "Americas",
    status: "active",
    mapIds: ["sv"],
  },
  {
    id: "nicaragua",
    name: loc("Nicaragua", "Nicaragua", "Nicaragua"),
    region: "Americas",
    status: "active",
    mapIds: ["ni"],
  },
  {
    id: "guatemala",
    name: loc("Guatemala", "Guatemala", "Guatemala"),
    region: "Americas",
    status: "active",
    mapIds: ["gt"],
  },
  {
    id: "ghana",
    name: loc("Ghana", "Ghana", "Ghana"),
    region: "Africa",
    status: "active",
    mapIds: ["gh"],
  },
  {
    id: "benin",
    name: loc("Benin", "Benín", "Benin"),
    region: "Africa",
    status: "active",
    mapIds: ["bj"],
  },
  {
    id: "liberia",
    name: loc("Liberia", "Liberia", "Liberia"),
    region: "Africa",
    status: "active",
    mapIds: ["lr"],
  },
  {
    id: "cote-divoire",
    name: loc("Côte d'Ivoire", "Costa de Marfil", "Costa d'Avorio"),
    region: "Africa",
    status: "active",
    mapIds: ["ci"],
  },
  {
    id: "italy",
    name: loc("Italy", "Italia", "Italia"),
    region: "Europe",
    status: "active",
    mapIds: ["it"],
  },
  {
    id: "france",
    name: loc("France", "Francia", "Francia"),
    region: "Europe",
    status: "active",
    mapIds: ["fr"],
  },
  {
    id: "netherlands",
    name: loc("Netherlands", "Países Bajos", "Paesi Bassi"),
    region: "Europe",
    status: "active",
    mapIds: ["nl"],
  },
  {
    id: "turkiye",
    name: loc("Türkiye", "Turquía", "Turchia"),
    region: "Europe",
    status: "active",
    mapIds: ["tr"],
  },
  {
    id: "ukraine",
    name: loc("Ukraine", "Ucrania", "Ucraina"),
    region: "Europe",
    status: "active",
    mapIds: ["ua"],
  },
  {
    id: "philippines",
    name: loc("Philippines", "Filipinas", "Filippine"),
    region: "Asia-Pacific",
    status: "active",
    mapIds: ["ph"],
  },
  {
    id: "hong-kong",
    name: loc("Hong Kong", "Hong Kong", "Hong Kong"),
    region: "Asia-Pacific",
    status: "active",
    mapIds: ["hk"],
  },
  {
    id: "japan",
    name: loc("Japan", "Japón", "Giappone"),
    region: "Asia-Pacific",
    status: "active",
    mapIds: ["jp"],
  },
  {
    id: "malaysia",
    name: loc("Malaysia", "Malasia", "Malesia"),
    region: "Asia-Pacific",
    status: "developing",
    mapIds: ["my"],
  },
  {
    id: "singapore",
    name: loc("Singapore", "Singapur", "Singapore"),
    region: "Asia-Pacific",
    status: "developing",
    mapIds: ["sg"],
  },
  {
    id: "thailand",
    name: loc("Thailand", "Tailandia", "Thailandia"),
    region: "Asia-Pacific",
    status: "developing",
    mapIds: ["th"],
  },
  {
    id: "venezuela",
    name: loc("Venezuela", "Venezuela", "Venezuela"),
    region: "Americas",
    status: "developing",
    mapIds: ["ve"],
  },
  {
    id: "guyana",
    name: loc("Guyana", "Guyana", "Guyana"),
    region: "Americas",
    status: "developing",
    mapIds: ["gy"],
  },
  {
    id: "gulf-region",
    name: loc("Gulf Region", "Región del Golfo", "Regione del Golfo"),
    region: "Middle East",
    status: "developing",
    mapIds: ["ae", "sa", "kw", "qa", "bh", "om"],
  },
];

export const activeMarkets = markets.filter((market) => market.status === "active");
export const marketsInDevelopment = markets.filter((market) => market.status === "developing");

export function marketStatusByMapId(): Map<string, MarketStatus> {
  const map = new Map<string, MarketStatus>();
  for (const market of markets) {
    for (const mapId of market.mapIds) {
      // Active wins if a code somehow appears twice
      if (map.get(mapId) === "active") continue;
      map.set(mapId, market.status);
    }
  }
  return map;
}

export function marketByMapId(): Map<string, Market> {
  const map = new Map<string, Market>();
  for (const market of markets) {
    for (const mapId of market.mapIds) {
      if (!map.has(mapId) || market.status === "active") {
        map.set(mapId, market);
      }
    }
  }
  return map;
}
