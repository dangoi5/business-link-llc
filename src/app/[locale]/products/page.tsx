import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductCatalogSection } from "@/components/ProductCatalogSection";
import { PageHero, TextLink } from "@/components/ui";
import { isLocale, localeAlternates, localizedHref, type Locale } from "@/i18n/config";
import { brandSelections } from "@/lib/content";
import { t } from "@/i18n/t";
import { ui } from "@/i18n/ui";

export async function generateMetadata({ params }: PageProps<"/[locale]/products">): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  return {
    title: t(locale, ui.catalog.metaTitle),
    description: t(locale, ui.catalog.metaDescription),
    alternates: localeAlternates("/products"),
  };
}

export default async function ProductsPage({ params, searchParams }: PageProps<"/[locale]/products">) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const { brand } = await searchParams;
  const selection = typeof brand === "string" ? brandSelections.get(brand) : undefined;

  return (
    <>
      <PageHero
        label={t(locale, ui.catalog.heroLabel)}
        title={t(locale, ui.catalog.heroTitle)}
        description={t(locale, ui.catalog.heroDescription)}
      />

      <section className="bg-[#f6f4ef]">
        <div className="mx-auto max-w-[96rem] px-5 py-10 md:px-8 md:py-14">
          {brand === "ameriqual" && (
            <TextLink href={localizedHref(locale, "/portfolio/ameriqual-military")}>
              {t(locale, ui.ameriqualMilitary.bannerTitle)}
            </TextLink>
          )}
          <ProductCatalogSection locale={locale} selection={selection} />
        </div>
      </section>
    </>
  );
}
