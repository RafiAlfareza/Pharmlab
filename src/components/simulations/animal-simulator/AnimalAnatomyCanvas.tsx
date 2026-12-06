"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Eye,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SkipForward,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  ANIMAL_ROUTES,
  AnimalRouteSpec,
  AnimalSpeciesModel,
  AnimalViewAngle,
  RouteId,
} from "@/data/animalRoutes";
import { Badge, Button } from "@/components/ui/Primitives";

interface AnimalAnatomyCanvasProps {
  species: AnimalSpeciesModel;
  onSpeciesChange: (s: AnimalSpeciesModel) => void;
  viewAngle: AnimalViewAngle;
  onViewAngleChange: (v: AnimalViewAngle) => void;
  selectedRoute: AnimalRouteSpec;
  onSelectRoute: (routeId: RouteId) => void;
  stageIndex: number;
  isPlaying: boolean;
  speed: number;
  onTogglePlay: () => void;
  onReplay: () => void;
  onNextStage: () => void;
  onSpeedChange: (spd: number) => void;
  zoom: number;
  onZoomChange: (z: number) => void;
  tiltDeg: number;
  onTiltChange: (deg: number) => void;
}

export function AnimalAnatomyCanvas({
  species,
  onSpeciesChange,
  viewAngle,
  onViewAngleChange,
  selectedRoute,
  onSelectRoute,
  stageIndex,
  isPlaying,
  speed,
  onTogglePlay,
  onReplay,
  onNextStage,
  onSpeedChange,
  zoom,
  onZoomChange,
  tiltDeg,
  onTiltChange,
}: AnimalAnatomyCanvasProps) {
  const stage = selectedRoute.animationStages[stageIndex] ?? selectedRoute.animationStages[0];
  const isMouse = species === "mouse";
  const bodyScale = isMouse ? 0.92 : 1.0;

  // Determine pulse intensity during administration stage (stage 2 or 3)
  const isDeliveryStage = stageIndex >= 2;
  const hotspot = selectedRoute.hotspotPos[viewAngle];
  const animDuration = 1.6 / speed;

  return (
    <div className="rounded-2xl border border-brand-border bg-white shadow-card overflow-hidden">
      {/* Top Toolbar */}
      <div className="border-b border-brand-border bg-brand-bg/70 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-brand-primary">Model Hewan:</span>
          <Button
            size="sm"
            variant={species === "rat" ? "primary" : "outline"}
            onClick={() => onSpeciesChange("rat")}
          >
            Tikus (Rattus norvegicus)
          </Button>
          <Button
            size="sm"
            variant={species === "mouse" ? "primary" : "outline"}
            onClick={() => onSpeciesChange("mouse")}
          >
            Mencit (Mus musculus)
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "lateral", label: "Lateral (Samping)" },
              { id: "anterior", label: "Anterior / Ventral" },
              { id: "posterior", label: "Posterior / Dorsal" },
              { id: "closeup", label: "Close-Up Target" },
            ] as const
          ).map((v) => (
            <Button
              key={v.id}
              size="sm"
              variant={viewAngle === v.id ? "secondary" : "outline"}
              onClick={() => onViewAngleChange(v.id)}
            >
              <Eye className="h-3 w-3" />
              {v.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Main Anatomical Viewport */}
      <div className="relative lab-grid-bg bg-[#FCFDFB] p-4 min-h-[370px] flex flex-col items-center justify-center overflow-hidden">
        {/* Top Overlay Badges */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-2 z-10">
          <div className="flex items-center gap-2">
            <Badge variant="mint">
              {species === "rat" ? "Rattus norvegicus (200 g)" : "Mus musculus (25 g)"}
            </Badge>
            <Badge variant="outline">
              Target: {selectedRoute.targetCompartment}
            </Badge>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <Button
              size="sm"
              variant="outline"
              onClick={() => onZoomChange(Math.max(0.8, Number((zoom - 0.15).toFixed(2))))}
              aria-label="Zoom Out"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </Button>
            <span className="font-mono text-[11px] px-1.5 text-brand-primary font-semibold">
              {Math.round(zoom * 100)}%
            </span>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onZoomChange(Math.min(1.6, Number((zoom + 0.15).toFixed(2))))}
              aria-label="Zoom In"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {/* 3D Perspective Container */}
        <div
          className="w-full flex justify-center items-center transition-transform duration-300"
          style={{
            perspective: "1100px",
          }}
        >
          <div
            className="w-full max-w-[620px] transition-transform duration-300"
            style={{
              transform: `scale(${zoom * bodyScale}) rotateY(${tiltDeg}deg)`,
            }}
          >
            {viewAngle === "lateral" && (
              <svg viewBox="0 0 540 280" className="w-full h-auto drop-shadow-xs">
                <defs>
                  <linearGradient id="ratFur" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F4F5F2" />
                    <stop offset="100%" stopColor="#E1E6E2" />
                  </linearGradient>
                  <linearGradient id="tailTone" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#E7CFCB" />
                    <stop offset="100%" stopColor="#DFBEBA" />
                  </linearGradient>
                </defs>

                {/* Anatomical Axis Compass */}
                <g opacity="0.65" fontSize="9" fill="#5C6D67" fontFamily="monospace">
                  <line x1="30" y1="24" x2="90" y2="24" stroke="#5C6D67" strokeWidth="1" />
                  <text x="30" y="19">← Kranial (Anterior)</text>
                  <text x="415" y="19">Kaudal (Posterior) →</text>
                  <text x="16" y="105">Dorsal</text>
                  <text x="16" y="210">Ventral</text>
                </g>

                {/* Tail (Longer and thicker in rat, slender in mouse) */}
                <path
                  d={
                    isMouse
                      ? "M336 168 Q405 182 475 210 Q505 220 518 214"
                      : "M342 172 Q415 190 488 220 Q512 228 525 224"
                  }
                  fill="none"
                  stroke="url(#tailTone)"
                  strokeWidth={isMouse ? "5.5" : "9"}
                  strokeLinecap="round"
                />
                {/* Lateral Tail Vein Overlay */}
                <path
                  d={
                    isMouse
                      ? "M344 169 Q410 183 475 210"
                      : "M350 173 Q418 190 486 219"
                  }
                  fill="none"
                  stroke={selectedRoute.id === "iv" ? "#2563EB" : "#6B90B8"}
                  strokeWidth={selectedRoute.id === "iv" ? "2.4" : "1.2"}
                  strokeDasharray={selectedRoute.id === "iv" ? "none" : "4 2"}
                />

                {/* Hindlimb & Forelimb */}
                <path
                  d="M272 176 Q285 215 268 232 L298 234 Q312 214 316 180 Z"
                  fill="#DFE4E0"
                  stroke="#364A43"
                  strokeWidth="1.6"
                />
                <path
                  d="M168 178 Q162 216 146 230 L172 232 Q185 212 190 182 Z"
                  fill="#DFE4E0"
                  stroke="#364A43"
                  strokeWidth="1.6"
                />

                {/* Main Anatomically Proportioned Rodent Body */}
                <path
                  d="M72 132 C84 114 112 104 142 102 C172 98 210 92 256 96 C305 100 342 128 346 166 C348 184 328 196 296 196 C255 196 205 194 158 188 C126 184 102 162 84 148 C72 142 66 138 72 132 Z"
                  fill="url(#ratFur)"
                  stroke="#25332F"
                  strokeWidth="2"
                />

                {/* Ear (Pinna) - larger relative proportion on mouse */}
                <ellipse
                  cx={isMouse ? 132 : 136}
                  cy={isMouse ? 93 : 97}
                  rx={isMouse ? 16 : 13}
                  ry={isMouse ? 18 : 14}
                  transform="rotate(-18 134 96)"
                  fill="#EBD4D0"
                  stroke="#364A43"
                  strokeWidth="1.5"
                />
                {/* Eye */}
                <circle cx="103" cy="122" r="4.5" fill="#1F2926" />
                <circle cx="101.5" cy="120.5" r="1.4" fill="#FFFFFF" />
                {/* Nose & Vibrissae */}
                <circle cx="69" cy="133" r="3" fill="#D48D8D" />
                <g stroke="#6D7D77" strokeWidth="0.8" opacity="0.75">
                  <line x1="70" y1="133" x2="46" y2="126" />
                  <line x1="70" y1="135" x2="45" y2="136" />
                  <line x1="70" y1="137" x2="48" y2="145" />
                </g>

                {/* Internal Anatomical Guides (Subtle Translucent Scientific Overlays) */}
                {/* Esophagus + Stomach */}
                <path
                  d="M90 138 Q135 140 165 142 Q196 144 206 154"
                  fill="none"
                  stroke={selectedRoute.id === "po" || selectedRoute.id === "gavage" ? "#153D35" : "#B5C7BC"}
                  strokeWidth={selectedRoute.id === "gavage" ? "3" : "1.6"}
                  strokeDasharray="3 2"
                />
                <ellipse
                  cx="208"
                  cy="153"
                  rx="16"
                  ry="10"
                  fill={selectedRoute.id === "gavage" ? "#A8C3B0" : "#E6ECE8"}
                  stroke="#4B695D"
                  strokeWidth="1.2"
                  opacity="0.85"
                />
                {/* Lungs (Inhalation) */}
                <ellipse
                  cx="182"
                  cy="128"
                  rx="20"
                  ry="13"
                  fill={selectedRoute.id === "inhalation" ? "#BFE3D2" : "#EAEEF0"}
                  stroke={selectedRoute.id === "inhalation" ? "#153D35" : "#9AA8A2"}
                  strokeWidth="1.2"
                  opacity="0.8"
                />
                {/* Peritoneal Cavity + Exclusion Liver */}
                <ellipse
                  cx="248"
                  cy="168"
                  rx="36"
                  ry="19"
                  fill={selectedRoute.id === "ip" ? "#C5E3D0" : "transparent"}
                  stroke={selectedRoute.id === "ip" ? "#153D35" : "#C5D0CA"}
                  strokeWidth="1.3"
                  strokeDasharray="4 3"
                />
                {/* Hindlimb Muscle Group (IM) */}
                <ellipse
                  cx="296"
                  cy="192"
                  rx="18"
                  ry="13"
                  fill={selectedRoute.id === "im" ? "#E8B4B4" : "#E5D3D3"}
                  stroke={selectedRoute.id === "im" ? "#8E2E2E" : "#9F8787"}
                  strokeWidth="1.3"
                  opacity="0.75"
                />
                {/* Subcutaneous Nuchal Scruff Fold (SC) */}
                <path
                  d="M172 100 Q206 86 244 96"
                  fill="none"
                  stroke={selectedRoute.id === "sc" ? "#D99B26" : "#A8C3B0"}
                  strokeWidth={selectedRoute.id === "sc" ? "4" : "1.5"}
                  strokeDasharray="3 2"
                />

                {/* Interactive Route Hotspots */}
                {ANIMAL_ROUTES.map((rt) => {
                  const pt = rt.hotspotPos.lateral;
                  const active = rt.id === selectedRoute.id;
                  return (
                    <g
                      key={rt.id}
                      onClick={() => onSelectRoute(rt.id)}
                      className="cursor-pointer"
                    >
                      {active && (
                        <motion.circle
                          cx={pt.x}
                          cy={pt.y}
                          r={16}
                          fill="rgba(21, 61, 53, 0.18)"
                          stroke="#153D35"
                          strokeWidth="1.5"
                          animate={{ r: isPlaying ? [12, 20, 12] : 16 }}
                          transition={{ repeat: Infinity, duration: animDuration }}
                        />
                      )}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={active ? 8 : 5.5}
                        fill={active ? "#153D35" : "#FFFFFF"}
                        stroke="#153D35"
                        strokeWidth="1.8"
                      />
                      <text
                        x={pt.x}
                        y={pt.y - 12}
                        textAnchor="middle"
                        fontSize="9"
                        fontWeight={active ? "bold" : "normal"}
                        fill={active ? "#153D35" : "#5C6D67"}
                      >
                        {rt.shortCode}
                      </text>
                    </g>
                  );
                })}

                {/* Conceptual Animated Administration Indicator */}
                {isDeliveryStage && (
                  <motion.g
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 / speed }}
                  >
                    <circle
                      cx={hotspot.x}
                      cy={hotspot.y}
                      r={4}
                      fill="#1F6E58"
                    />
                    <motion.circle
                      cx={hotspot.x}
                      cy={hotspot.y}
                      r={10}
                      fill="none"
                      stroke="#1F6E58"
                      strokeWidth="2"
                      animate={{ r: [4, 22], opacity: [0.9, 0] }}
                      transition={{ repeat: Infinity, duration: 1.4 / speed }}
                    />
                  </motion.g>
                )}
              </svg>
            )}

            {viewAngle === "anterior" && (
              <svg viewBox="0 0 320 270" className="w-full max-w-[340px] mx-auto h-auto">
                <text x="160" y="18" textAnchor="middle" fontSize="10" fill="#5C6D67" fontFamily="monospace">
                  Tampak Ventral / Anterior (Abdomen &amp; Rongga Mulut)
                </text>
                {/* Ventral silhouette */}
                <path
                  d="M125 48 C125 32 195 32 195 48 C212 68 228 118 226 176 C224 214 196 232 160 232 C124 232 96 214 94 176 C92 118 108 68 125 48 Z"
                  fill="#F1F4F1"
                  stroke="#25332F"
                  strokeWidth="2"
                />
                {/* Tail */}
                <path d="M160 232 L160 264" stroke="#DFBEBA" strokeWidth="7" strokeLinecap="round" />
                {/* Midline Linea Alba */}
                <line x1="160" y1="115" x2="160" y2="225" stroke="#9AA8A2" strokeDasharray="3 3" strokeWidth="1.2" />
                <line x1="100" y1="168" x2="220" y2="168" stroke="#9AA8A2" strokeDasharray="3 3" strokeWidth="1.2" />
                {/* Liver (Cranial Exclusion Zone) */}
                <path d="M118 126 Q160 112 202 126 Q188 148 160 144 Q132 148 118 126 Z" fill="#E8B8B8" stroke="#A63E3E" strokeWidth="1.3" opacity="0.75" />
                <text x="160" y="133" textAnchor="middle" fontSize="8" fill="#8C2D2D">Zona Eksklusi: Hati</text>
                {/* Cecum (Left Abdomen of Animal) */}
                <ellipse cx="185" cy="186" rx="22" ry="14" fill="#E5DEC2" stroke="#8A7635" strokeWidth="1.2" opacity="0.8" />
                <text x="185" y="189" textAnchor="middle" fontSize="7.5" fill="#6E5A1E">Sekum</text>
                {/* Bladder (Caudal Midline Exclusion) */}
                <circle cx="160" cy="212" r="10" fill="#F2D79B" stroke="#8A5B09" strokeWidth="1.2" opacity="0.85" />
                <text x="160" y="215" textAnchor="middle" fontSize="7" fill="#6E4907">K.Kemih</text>
                {/* Safe Conceptual IP Quadrant (Animal's Lower Right = viewer's left) */}
                <circle
                  cx={135}
                  cy={190}
                  r={18}
                  fill={selectedRoute.id === "ip" ? "rgba(31, 110, 88, 0.25)" : "rgba(168, 195, 176, 0.25)"}
                  stroke="#153D35"
                  strokeWidth="1.8"
                  strokeDasharray="3 2"
                />
                <text x="135" y="193" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#153D35">
                  Kuadran Kanan Bawah
                </text>

                {/* Active Route Marker */}
                <motion.circle
                  cx={hotspot.x}
                  cy={hotspot.y}
                  r={10}
                  fill="rgba(21, 61, 53, 0.25)"
                  stroke="#153D35"
                  strokeWidth="2"
                  animate={{ r: [8, 15, 8] }}
                  transition={{ repeat: Infinity, duration: animDuration }}
                />
                <circle cx={hotspot.x} cy={hotspot.y} r="5" fill="#153D35" />
              </svg>
            )}

            {viewAngle === "posterior" && (
              <svg viewBox="0 0 320 290" className="w-full max-w-[340px] mx-auto h-auto">
                <text x="160" y="18" textAnchor="middle" fontSize="10" fill="#5C6D67" fontFamily="monospace">
                  Tampak Dorsal / Posterior (Tengkuk SC, Punggung ID/TOP, Ekor IV)
                </text>
                {/* Dorsal Body */}
                <path
                  d="M128 45 C135 28 185 28 192 45 C215 72 224 135 216 196 C210 226 188 238 160 238 C132 238 110 226 104 196 C96 135 105 72 128 45 Z"
                  fill="#EDF0EC"
                  stroke="#25332F"
                  strokeWidth="2"
                />
                {/* Ears */}
                <ellipse cx="122" cy="54" rx="11" ry="8" fill="#EBD4D0" stroke="#364A43" strokeWidth="1.3" />
                <ellipse cx="198" cy="54" rx="11" ry="8" fill="#EBD4D0" stroke="#364A43" strokeWidth="1.3" />
                {/* Tail + Lateral Tail Veins */}
                <path d="M160 238 L160 284" stroke="#E7CFCB" strokeWidth="11" strokeLinecap="round" />
                <line x1="155" y1="242" x2="155" y2="282" stroke="#2563EB" strokeWidth="2" />
                <line x1="165" y1="242" x2="165" y2="282" stroke="#2563EB" strokeWidth="2" />
                <text x="208" y="272" fontSize="8.5" fill="#1D4ED8">Vena Lateralis Ekor (IV)</text>
                {/* Interscapular SC Zone */}
                <ellipse cx="160" cy="105" rx="24" ry="15" fill="#FBE9B7" stroke="#D99B26" strokeWidth="1.4" opacity="0.85" />
                <text x="160" y="108" textAnchor="middle" fontSize="8" fill="#8A5B09">Tengkuk (SC)</text>
                {/* Shaved Dorsal Skin Zone (ID & Topical) */}
                <rect x="132" y="128" width="56" height="44" rx="8" fill="#F3D9C6" stroke="#9E6C48" strokeWidth="1.2" opacity="0.8" />
                <text x="160" y="152" textAnchor="middle" fontSize="8" fill="#6E4428">Dermis (ID) / Topikal</text>

                {/* Active Route Marker */}
                <motion.circle
                  cx={hotspot.x}
                  cy={hotspot.y}
                  r={10}
                  fill="rgba(21, 61, 53, 0.25)"
                  stroke="#153D35"
                  strokeWidth="2"
                  animate={{ r: [8, 15, 8] }}
                  transition={{ repeat: Infinity, duration: animDuration }}
                />
                <circle cx={hotspot.x} cy={hotspot.y} r="5" fill="#153D35" />
              </svg>
            )}

            {viewAngle === "closeup" && (
              <svg viewBox="0 0 380 240" className="w-full max-w-[440px] mx-auto h-auto rounded-xl border border-brand-border bg-white p-2">
                <text x="190" y="18" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#153D35" fontFamily="monospace">
                  CLOSE-UP ANATOMIS: {selectedRoute.name.toUpperCase()}
                </text>

                {(selectedRoute.id === "po" || selectedRoute.id === "gavage") && (
                  <>
                    {/* Oral cavity -> Esophagus (dorsal) vs Trachea (ventral) -> Stomach */}
                    <path d="M40 85 L125 85 L165 72 L270 72" fill="none" stroke="#8CA89A" strokeWidth="18" strokeLinecap="round" opacity="0.45" />
                    <path d="M125 98 L165 130 L240 138" fill="none" stroke="#CBD5E1" strokeWidth="14" strokeDasharray="4 3" />
                    <text x="180" y="154" fontSize="9" fill="#475569">Trakea (Ventral — HINDARI)</text>
                    <text x="195" y="57" fontSize="9" fill="#153D35" fontWeight="bold">Esofagus (Dorsal)</text>
                    <ellipse cx="305" cy="95" rx="46" ry="30" fill="#DCEDE2" stroke="#153D35" strokeWidth="2" />
                    <text x="305" y="98" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#153D35">Lumen Lambung</text>
                    {selectedRoute.id === "po" ? (
                      <motion.g animate={{ x: isPlaying ? [0, 35, 0] : 15 }} transition={{ repeat: Infinity, duration: animDuration }}>
                        <line x1="25" y1="85" x2="78" y2="85" stroke="#153D35" strokeWidth="4" />
                        <circle cx="88" cy="85" r="4" fill="#1F6E58" />
                        <text x="58" y="72" fontSize="8.5" fill="#153D35">Tetes Oral (PO)</text>
                      </motion.g>
                    ) : (
                      <motion.g animate={{ x: isPlaying ? [0, 85, 85] : 85 }} transition={{ repeat: Infinity, duration: animDuration * 1.4 }}>
                        <path d="M30 85 L175 72 L195 72" fill="none" stroke="#153D35" strokeWidth="3.5" />
                        <circle cx="198" cy="72" r="5" fill="#D99B26" stroke="#153D35" strokeWidth="1.5" />
                        <text x="115" y="64" fontSize="8.5" fill="#153D35">Kanula Ujung Bola (Gavage)</text>
                      </motion.g>
                    )}
                  </>
                )}

                {selectedRoute.id === "iv" && (
                  <>
                    {/* Tail cross-section & lateral vein diagram */}
                    <circle cx="115" cy="128" r="62" fill="#F2E4E1" stroke="#364A43" strokeWidth="2" />
                    <circle cx="115" cy="128" r="14" fill="#E2E8F0" stroke="#64748B" />
                    <text x="115" y="131" textAnchor="middle" fontSize="7.5">Vertebra</text>
                    <circle cx="65" cy="128" r="10" fill="#3B82F6" />
                    <circle cx="165" cy="128" r="10" fill="#3B82F6" />
                    <circle cx="115" cy="80" r="8" fill="#60A5FA" />
                    <circle cx="115" cy="176" r="8" fill="#EF4444" />
                    <text x="115" y="206" textAnchor="middle" fontSize="9" fill="#153D35">Penampang Ekor: Vena Lateralis (Biru)</text>
                    {/* Longitudinal vessel flow */}
                    <rect x="215" y="108" width="135" height="36" rx="18" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
                    <motion.circle
                      cx={230}
                      cy={126}
                      r={6}
                      fill="#1D4ED8"
                      animate={{ cx: [230, 335] }}
                      transition={{ repeat: Infinity, duration: animDuration }}
                    />
                    <text x="282" y="96" textAnchor="middle" fontSize="9" fill="#1D4ED8" fontWeight="bold">Aliran Intravaskular (F = 100%)</text>
                  </>
                )}

                {(selectedRoute.id === "sc" || selectedRoute.id === "id" || selectedRoute.id === "topical") && (
                  <>
                    <rect x="35" y="55" width="310" height="22" fill="#F6DFC9" stroke="#C29B7B" />
                    <text x="50" y="70" fontSize="9" fill="#6E4428">Epidermis &amp; Stratum Korneum {selectedRoute.id === "topical" ? "← TARGET TOPIKAL" : ""}</text>
                    <rect x="35" y="77" width="310" height="34" fill="#F0C4A5" stroke="#B47E58" />
                    <text x="50" y="98" fontSize="9" fill="#5A341A">Dermis {selectedRoute.id === "id" ? "← TARGET INTRADERMAL (Bleb)" : ""}</text>
                    <rect x="35" y="111" width="310" height="48" fill="#FBE9B7" stroke="#D99B26" />
                    <text x="50" y="138" fontSize="9" fill="#8A5B09">Jaringan Subkutan / Hipodermis {selectedRoute.id === "sc" ? "← TARGET SUBKUTAN" : ""}</text>
                    <rect x="35" y="159" width="310" height="45" fill="#E8B4B4" stroke="#A63E3E" />
                    <text x="50" y="185" fontSize="9" fill="#7B2828">Fasia &amp; Otot Rangka</text>
                    <motion.circle
                      cx={280}
                      cy={selectedRoute.id === "topical" ? 55 : selectedRoute.id === "id" ? 94 : 135}
                      r={10}
                      fill="rgba(21, 61, 53, 0.35)"
                      stroke="#153D35"
                      strokeWidth="2"
                      animate={{ r: [6, 14, 6] }}
                      transition={{ repeat: Infinity, duration: animDuration }}
                    />
                  </>
                )}

                {(selectedRoute.id === "ip" || selectedRoute.id === "im" || selectedRoute.id === "inhalation") && (
                  <>
                    <rect x="40" y="55" width="300" height="32" rx="6" fill="#F3D9C6" stroke="#B47E58" />
                    <text x="55" y="75" fontSize="9.5" fill="#5A341A">Kulit &amp; Subkutan</text>
                    <rect x="40" y="92" width="300" height="45" rx="6" fill="#E8B4B4" stroke="#A63E3E" />
                    <text x="55" y="118" fontSize="9.5" fill="#7B2828">
                      {selectedRoute.id === "im" ? "Otot Rangka Paha ← TARGET IM (Jauhi Saraf Skiatik)" : "Dinding Otot Abdomen"}
                    </text>
                    <rect x="40" y="142" width="300" height="62" rx="8" fill="#DCEDE2" stroke="#153D35" strokeWidth="1.5" />
                    <text x="55" y="176" fontSize="9.5" fontWeight="bold" fill="#153D35">
                      {selectedRoute.id === "ip"
                        ? "Rongga Peritoneum ← TARGET IP (Kapiler Mesenterika)"
                        : selectedRoute.id === "inhalation"
                        ? "Epitel Alveoli Paru ← TARGET INHALASI (Pertukaran Gas)"
                        : "Jaringan Lebih Dalam / Struktur Saraf"}
                    </text>
                    <motion.circle
                      cx={285}
                      cy={selectedRoute.id === "im" ? 114 : 172}
                      r={10}
                      fill="rgba(21, 61, 53, 0.3)"
                      stroke="#153D35"
                      strokeWidth="2"
                      animate={{ r: [7, 16, 7] }}
                      transition={{ repeat: Infinity, duration: animDuration }}
                    />
                  </>
                )}
              </svg>
            )}
          </div>
        </div>

        {/* 3D Rotation Slider + Hotspot Guide */}
        <div className="w-full mt-3 pt-3 border-t border-brand-border flex flex-wrap items-center justify-between gap-3 text-xs">
          <label className="flex items-center gap-2">
            <RotateCw className="h-3.5 w-3.5 text-brand-primary" />
            <span className="font-medium text-brand-muted">Rotasi Sudut 3D-Style:</span>
            <input
              type="range"
              min={-25}
              max={25}
              step={1}
              value={tiltDeg}
              onChange={(e) => onTiltChange(Number(e.target.value))}
              className="w-28 accent-brand-primary"
            />
            <span className="font-mono text-brand-primary">{tiltDeg}°</span>
          </label>
          <span className="text-[11px] text-brand-muted">
            Klik titik penanda (PO, GAV, IV, IP, IM, SC, ID, TOP, INH) pada ilustrasi untuk beralih rute.
          </span>
        </div>
      </div>

      {/* Animation Stage Controller Bar */}
      <div className="border-t border-brand-border bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Button size="sm" onClick={onTogglePlay}>
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlaying ? "Jeda" : "Putar"}
            </Button>
            <Button size="sm" variant="outline" onClick={onReplay}>
              <RotateCcw className="h-3.5 w-3.5" />
              Ulangi
            </Button>
            <Button size="sm" variant="secondary" onClick={onNextStage}>
              Tahap Berikutnya
              <SkipForward className="h-3.5 w-3.5" />
            </Button>
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-brand-muted">Kecepatan:</span>
            {[0.5, 1, 1.5, 2].map((sp) => (
              <button
                key={sp}
                onClick={() => onSpeedChange(sp)}
                className={`rounded-lg px-2 py-1 text-[11px] font-mono border ${
                  speed === sp
                    ? "border-brand-primary bg-brand-primary text-white"
                    : "border-brand-border text-brand-text hover:bg-brand-bg"
                }`}
              >
                {sp}×
              </button>
            ))}
          </div>
        </div>

        {/* Sequential Stage Info Box */}
        <div className="rounded-xl border border-brand-secondary/70 bg-brand-bg/75 p-3.5 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Badge variant="default">
                Tahap {stage.stageNumber}/5 • {stage.stageCategory}
              </Badge>
              <strong className="text-xs sm:text-sm text-brand-primary">{stage.title}</strong>
            </div>
            <Badge variant="mint">{stage.anatomicalLabel}</Badge>
          </div>
          <p className="text-xs text-brand-text">{stage.shortDescription}</p>
          <p className="text-[11px] text-brand-muted">
            <strong>Penjelasan Ilmiah:</strong> {stage.scientificExplanation}
          </p>
          <p className="text-[11px] text-[#8A5B09] bg-brand-warning-bg border border-[#E9C985] rounded-lg px-2.5 py-1.5">
            <strong>Pertimbangan Keselamatan:</strong> {stage.safetyConsideration}
          </p>
        </div>
      </div>
    </div>
  );
}
