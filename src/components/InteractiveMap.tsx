"use client";

import { useEffect, useState } from "react";
import { MapViewport } from "@/components/MapViewport";
import type { MapLabel } from "@/lib/map-labels";

const LABEL_BASE_PX = 11;
const MARKET_LABEL_PX = 12;
const COUNTRY_LABEL_PX = 10.5;
const SCALE_START = 0.4;
const SCALE_RATIO = 1.25;
const MARKER_RADIUS_PX = 2.75;
const MARKER_HIT_RADIUS_PX = 9;

export type MapCountry = {
  id: string;
  name: string;
  isMarket: boolean;
  isActive: boolean;
  status?: string;
};

type Palette = {
  market: string;
  base: string;
  stroke: string;
  label: string;
  halo: string;
};

type WorldMapFile = {
  locations: { id: string; path: string }[];
};

export function InteractiveMap({
  width,
  height,
  label,
  variant,
  strings,
  colors,
  countries,
  labels,
}: {
  width: number;
  height: number;
  label: string;
  variant: "dark" | "light";
  strings: { zoomIn: string; zoomOut: string; reset: string; hint: string };
  colors: Palette;
  countries: MapCountry[];
  labels: MapLabel[];
}) {
  const [paths, setPaths] = useState<Record<string, string> | null>(null);
  const markers = labels.filter((item) => item.hasMarker);

  useEffect(() => {
    let cancelled = false;
    fetch("/world-map.json")
      .then((response) => {
        if (!response.ok) throw new Error("Map data failed to load");
        return response.json() as Promise<WorldMapFile>;
      })
      .then((data) => {
        if (cancelled) return;
        const next: Record<string, string> = {};
        for (const location of data.locations) next[location.id] = location.path;
        setPaths(next);
      })
      .catch(() => {
        if (!cancelled) setPaths({});
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <MapViewport
      width={width}
      height={height}
      label={label}
      variant={variant}
      strings={strings}
      ready={paths !== null}
    >
      <g>
        {countries.map((country) => {
          const d = paths?.[country.id];
          if (!d) return null;
          return (
            <path
              key={country.id}
              d={d}
              data-name={country.name}
              data-status={country.status}
              fill={country.isMarket ? colors.market : colors.base}
              stroke={colors.stroke}
              strokeWidth={country.isMarket ? 0.6 : 0.35}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </g>

      <g>
        {markers.map((marker) => {
          const country = countries.find((item) => item.id === marker.id);
          return (
            <g key={marker.id} data-name={marker.name} data-status={country?.status}>
              <circle
                cx={marker.x}
                cy={marker.y}
                r={MARKER_HIT_RADIUS_PX}
                data-map-marker={MARKER_HIT_RADIUS_PX}
                fill="transparent"
              />
              <circle
                cx={marker.x}
                cy={marker.y}
                r={MARKER_RADIUS_PX}
                data-map-marker={MARKER_RADIUS_PX}
                fill={colors.market}
                stroke={colors.halo}
                strokeWidth={0.75}
                vectorEffect="non-scaling-stroke"
              />
            </g>
          );
        })}
      </g>

      <g
        data-map-labels=""
        data-scale-start={SCALE_START}
        data-scale-ratio={SCALE_RATIO}
        fontSize={LABEL_BASE_PX}
        textAnchor="middle"
        pointerEvents="none"
      >
        {labels.map((item) =>
          item.minScale === null || item.isMarket ? null : (
            <text
              key={item.id}
              x={item.x}
              y={item.y}
              dy="0.35em"
              data-min-scale={item.minScale}
              data-min-zoom={item.minZoom}
              display="none"
              fill={colors.label}
              stroke={colors.halo}
              strokeWidth="0.3em"
              strokeLinejoin="round"
              fontSize={`${COUNTRY_LABEL_PX / LABEL_BASE_PX}em`}
              style={{ paintOrder: "stroke" }}
            >
              {item.name}
            </text>
          ),
        )}
        {labels
          .filter((item) => item.isMarket)
          .map((item) => (
            <g
              key={item.id}
              data-placements={item.placements.map((placement) => placement?.join(",") ?? "").join(";")}
              data-x={item.x}
              data-y={item.y}
              data-min-zoom={item.minZoom}
              display="none"
            >
              <line
                x1={item.x}
                y1={item.y}
                x2={item.x}
                y2={item.y}
                stroke={colors.label}
                strokeWidth={0.75}
                vectorEffect="non-scaling-stroke"
                display="none"
              />
              <circle cx={item.x} cy={item.y} r={0} fill={colors.label} display="none" />
              <text
                x={item.x}
                y={item.y}
                dy="0.35em"
                fill={colors.label}
                stroke={colors.halo}
                strokeWidth="0.3em"
                strokeLinejoin="round"
                fontSize={`${MARKET_LABEL_PX / LABEL_BASE_PX}em`}
                fontWeight={700}
                style={{ paintOrder: "stroke" }}
              >
                {item.name}
              </text>
            </g>
          ))}
      </g>
    </MapViewport>
  );
}
