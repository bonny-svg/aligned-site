"use client";

import { useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";
import { propertyPins, activeStates } from "@/content/map";

const geoUrl = "https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json";

const stateNameMap: Record<string, string> = {
  "48": "Texas",
  "40": "Oklahoma",
  "05": "Arkansas",
  "41": "Oregon",
  "08": "Colorado",
};

export default function PropertiesMap() {
  const [tooltip, setTooltip] = useState<{ city: string; state: string } | null>(null);

  return (
    <div className="relative w-full max-w-3xl mx-auto">
      <ComposableMap
        projection="geoAlbersUsa"
        projectionConfig={{ scale: 900 }}
        className="w-full h-auto"
      >
        <Geographies geography={geoUrl}>
          {({ geographies }: { geographies: any[] }) =>
            geographies.map((geo) => {
              const stateId = geo.id?.toString().padStart(2, "0");
              const stateName = stateNameMap[stateId];
              const isActive = stateName && activeStates.includes(stateName);
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={isActive ? "rgba(107,127,92,0.15)" : "rgba(229,223,211,0.3)"}
                  stroke="#E5DFD3"
                  strokeWidth={0.5}
                  style={{ default: { outline: "none" }, hover: { outline: "none" }, pressed: { outline: "none" } }}
                />
              );
            })
          }
        </Geographies>

        {propertyPins.map((pin) => (
          <Marker
            key={`${pin.city}-${pin.state}`}
            coordinates={pin.coordinates}
            onMouseEnter={() => setTooltip({ city: pin.city, state: pin.state })}
            onMouseLeave={() => setTooltip(null)}
          >
            <circle
              r={6}
              fill="#3F4F38"
              stroke="#FAF7F2"
              strokeWidth={1.5}
              className="cursor-pointer hover:r-8 transition-all"
            />
          </Marker>
        ))}
      </ComposableMap>

      {tooltip && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#2A2A2A] text-white text-xs px-3 py-1.5 rounded-lg pointer-events-none">
          {tooltip.city}, {tooltip.state}
        </div>
      )}
    </div>
  );
}
