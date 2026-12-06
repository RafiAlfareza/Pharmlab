"use client";

import React from "react";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import {
  AnimalRouteSpec,
  TISSUE_LAYERS,
  TissueLayerId,
} from "@/data/animalRoutes";
import { Badge, Card, ScientificNotice } from "@/components/ui/Primitives";

export function TissueCrossSectionViewer({
  selectedLayer,
  onSelectLayer,
  selectedRoute,
}: {
  selectedLayer: TissueLayerId;
  onSelectLayer: (layer: TissueLayerId) => void;
  selectedRoute: AnimalRouteSpec;
}) {
  const activeLayerObj =
    TISSUE_LAYERS.find((l) => l.id === selectedLayer) ?? TISSUE_LAYERS[0];
  const isMatched = activeLayerObj.routesTargeting.includes(selectedRoute.id);

  return (
    <Card className="p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-brand-primary flex items-center gap-2">
            <Layers className="h-4 w-4" />
            Visualisasi Penampang Jaringan &amp; Kompartemen Anatomis
          </h3>
          <p className="text-xs text-brand-muted">
            Beralih antar 7 lapisan jaringan untuk memahami kompartemen tujuan tiap rute pemberian.
          </p>
        </div>
        <Badge variant={isMatched ? "success" : "outline"}>
          {isMatched
            ? `Sesuai Target ${selectedRoute.shortCode}`
            : `Target ${selectedRoute.shortCode}: ${selectedRoute.targetCompartment}`}
        </Badge>
      </div>

      {/* 7 Layer Switcher Buttons */}
      <div className="flex flex-wrap gap-1.5">
        {TISSUE_LAYERS.map((layer) => {
          const active = layer.id === selectedLayer;
          const isRouteTarget = layer.id === selectedRoute.targetLayer;
          return (
            <button
              key={layer.id}
              onClick={() => onSelectLayer(layer.id)}
              className={`rounded-xl border px-3 py-1.5 text-xs transition-all flex items-center gap-1.5 ${
                active
                  ? "border-brand-primary bg-brand-primary text-white font-semibold"
                  : isRouteTarget
                  ? "border-brand-secondary bg-brand-accent/60 text-brand-primary font-medium"
                  : "border-brand-border bg-white text-brand-text hover:bg-brand-bg"
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full border border-black/15 shrink-0"
                style={{ backgroundColor: layer.color }}
              />
              <span>{layer.label}</span>
            </button>
          );
        })}
      </div>

      {/* Layered Cross-Section Diagram */}
      <div className="grid lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-7 rounded-2xl border border-brand-border bg-[#FCFDFB] p-3">
          <svg viewBox="0 0 420 250" className="w-full h-auto">
            {/* Epidermis */}
            <rect
              x="20"
              y="18"
              width="380"
              height="26"
              rx="4"
              fill="#F3D9C6"
              stroke={selectedLayer === "skin_cross_section" || selectedLayer === "external" ? "#153D35" : "#C9A88E"}
              strokeWidth={selectedLayer === "skin_cross_section" ? "2.5" : "1"}
              onClick={() => onSelectLayer("skin_cross_section")}
              className="cursor-pointer"
            />
            <text x="32" y="35" fontSize="10" fontWeight="bold" fill="#5A341A">
              1. Epidermis &amp; Stratum Korneum (Rute Topikal / Transdermal)
            </text>

            {/* Dermis */}
            <rect
              x="20"
              y="46"
              width="380"
              height="32"
              rx="4"
              fill="#EAC0A2"
              stroke={selectedLayer === "skin_cross_section" ? "#153D35" : "#B88463"}
              strokeWidth={selectedLayer === "skin_cross_section" ? "2.5" : "1"}
              onClick={() => onSelectLayer("skin_cross_section")}
              className="cursor-pointer"
            />
            <text x="32" y="66" fontSize="10" fontWeight="bold" fill="#4D2A13">
              2. Dermis — Jaringan Kolagen &amp; Sel Imun (Target Intradermal / ID)
            </text>

            {/* Subcutaneous */}
            <rect
              x="20"
              y="80"
              width="380"
              height="38"
              rx="4"
              fill="#FBE9B7"
              stroke={selectedLayer === "subcutaneous" ? "#153D35" : "#D4B363"}
              strokeWidth={selectedLayer === "subcutaneous" ? "2.5" : "1"}
              onClick={() => onSelectLayer("subcutaneous")}
              className="cursor-pointer"
            />
            <text x="32" y="103" fontSize="10" fontWeight="bold" fill="#704B08">
              3. Jaringan Subkutan / Hipodermis Longgar (Target Subkutan / SC)
            </text>

            {/* Skeletal Muscle + Embedded Blood Vessel */}
            <rect
              x="20"
              y="120"
              width="380"
              height="46"
              rx="4"
              fill="#E8B4B4"
              stroke={selectedLayer === "skeletal_muscle" ? "#153D35" : "#B87A7A"}
              strokeWidth={selectedLayer === "skeletal_muscle" ? "2.5" : "1"}
              onClick={() => onSelectLayer("skeletal_muscle")}
              className="cursor-pointer"
            />
            <text x="32" y="140" fontSize="10" fontWeight="bold" fill="#6E2020">
              4. Otot Rangka (Skeletal Muscle — Target Intramuskular / IM)
            </text>

            {/* Blood Vessel Layer Representation */}
            <rect
              x="32"
              y="148"
              width="356"
              height="14"
              rx="7"
              fill="#DBEAFE"
              stroke={selectedLayer === "blood_vessels" ? "#1D4ED8" : "#60A5FA"}
              strokeWidth={selectedLayer === "blood_vessels" ? "2.5" : "1.2"}
              onClick={() => onSelectLayer("blood_vessels")}
              className="cursor-pointer"
            />
            <text x="210" y="158" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#1E40AF">
              5. Kompartemen Vaskular / Vena Lateralis (Target Intravena / IV)
            </text>

            {/* Peritoneal Cavity */}
            <rect
              x="20"
              y="168"
              width="380"
              height="36"
              rx="4"
              fill="#DCECE2"
              stroke={selectedLayer === "peritoneal_cavity" ? "#153D35" : "#8BB09B"}
              strokeWidth={selectedLayer === "peritoneal_cavity" ? "2.5" : "1"}
              onClick={() => onSelectLayer("peritoneal_cavity")}
              className="cursor-pointer"
            />
            <text x="32" y="190" fontSize="10" fontWeight="bold" fill="#153D35">
              6. Rongga Peritoneum &amp; Kapiler Mesenterika (Target Intraperitoneal / IP)
            </text>

            {/* GI Tract & Pulmonary */}
            <rect
              x="20"
              y="206"
              width="380"
              height="32"
              rx="4"
              fill="#F2E2CC"
              stroke={selectedLayer === "gi_tract" ? "#153D35" : "#C5A87E"}
              strokeWidth={selectedLayer === "gi_tract" ? "2.5" : "1"}
              onClick={() => onSelectLayer("gi_tract")}
              className="cursor-pointer"
            />
            <text x="32" y="226" fontSize="10" fontWeight="bold" fill="#5B4423">
              7. Lumen GI (PO / Gavage) &amp; Epitel Alveoli Paru (Inhalasi)
            </text>

            {/* Animated Diffusion Indicator on Active Layer */}
            <motion.circle
              cx={365}
              cy={
                selectedLayer === "skin_cross_section" || selectedLayer === "external"
                  ? 55
                  : selectedLayer === "subcutaneous"
                  ? 99
                  : selectedLayer === "skeletal_muscle"
                  ? 136
                  : selectedLayer === "blood_vessels"
                  ? 155
                  : selectedLayer === "peritoneal_cavity"
                  ? 186
                  : 222
              }
              r={9}
              fill="rgba(21, 61, 53, 0.25)"
              stroke="#153D35"
              strokeWidth="2"
              animate={{ r: [5, 13, 5] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            />
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-xl border border-brand-border bg-brand-bg p-4 space-y-2">
            <Badge variant="mint">{activeLayerObj.label}</Badge>
            <p className="text-xs text-brand-text leading-relaxed">
              {activeLayerObj.description}
            </p>
            <p className="text-[11px] text-brand-muted">
              Rute terkait pada lapisan ini:{" "}
              <strong className="text-brand-primary">
                {activeLayerObj.routesTargeting.map((r) => r.toUpperCase()).join(", ")}
              </strong>
            </p>
          </div>
          <ScientificNotice variant="warning" title="Batas Visualisasi Edukatif">
            Diagram penampang menunjukkan kompartemen jaringan tujuan secara konseptual dan tidak menggantikan pelatihan praktis berizin untuk penempatan jarum (ukuran jarum, sudut, kedalaman wajib mengikuti SOP/IACUC institusi).
          </ScientificNotice>
        </div>
      </div>
    </Card>
  );
}
