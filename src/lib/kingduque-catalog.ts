import { loc, type Loc } from "@/i18n/t";
import type { PortfolioProduct } from "@/lib/content";

// https://www.kingduquechocolate.com/our-products/
// Both sizes share one card per variety. The manufacturer photos show the 200 g packs.
function chocolate(variety: string, name: Loc, description: Loc): PortfolioProduct {
  return {
    slug: `kingduque-${variety}`,
    name,
    description,
    image: `/products/kingduque/${variety}.jpg`,
    imageFit: "contain",
    details: [
      loc("KingDuque", "KingDuque", "KingDuque"),
      loc("75 g / 200 g", "75 g / 200 g", "75 g / 200 g"),
    ],
  };
}

export const kingDuqueProducts = [
  chocolate(
    "almond",
    loc("Chocolate-Covered Almonds", "Almendras con chocolate", "Mandorle ricoperte di cioccolato"),
    loc(
      "KingDuque chocolate-covered almonds in 75 g and 200 g packs.",
      "Almendras cubiertas de chocolate KingDuque en paquetes de 75 g y 200 g.",
      "Mandorle ricoperte di cioccolato KingDuque in confezioni da 75 g e 200 g.",
    ),
  ),
  chocolate(
    "banana",
    loc("Chocolate-Covered Banana", "Banana con chocolate", "Banana ricoperta di cioccolato"),
    loc(
      "Dried banana coated in dark chocolate.",
      "Banana deshidratada cubierta de chocolate negro.",
      "Banana essiccata ricoperta di cioccolato fondente.",
    ),
  ),
  chocolate(
    "coffee",
    loc("Chocolate-Covered Coffee Beans", "Granos de café con chocolate", "Chicchi di caffè ricoperti di cioccolato"),
    loc(
      "Roasted coffee beans coated in dark chocolate.",
      "Granos de café tostados cubiertos de chocolate negro.",
      "Chicchi di caffè tostati ricoperti di cioccolato fondente.",
    ),
  ),
  chocolate(
    "orange",
    loc("Chocolate-Covered Orange", "Naranja con chocolate", "Arancia ricoperta di cioccolato"),
    loc(
      "Orange peel coated in dark chocolate.",
      "Cáscara de naranja cubierta de chocolate negro.",
      "Scorza d’arancia ricoperta di cioccolato fondente.",
    ),
  ),
  chocolate(
    "pineapple",
    loc("Chocolate-Covered Pineapple", "Piña con chocolate", "Ananas ricoperto di cioccolato"),
    loc(
      "Dried pineapple coated in dark chocolate.",
      "Piña deshidratada cubierta de chocolate negro.",
      "Ananas essiccato ricoperto di cioccolato fondente.",
    ),
  ),
];
