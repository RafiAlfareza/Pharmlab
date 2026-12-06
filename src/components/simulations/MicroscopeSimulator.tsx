"use client";

import React, { useState } from "react";
import {
  BookmarkCheck,
  CheckCircle2,
  Eye,
  Microscope,
  Move,
  RotateCcw,
  Sun,
  ZoomIn,
} from "lucide-react";
import { Badge, Button, Card, ScientificNotice, Select } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";

interface FragmentHotspot {
  id: string;
  label: string;
  category: string;
  clue: string;
  x: number;
  y: number;
}

interface SpecimenSpec {
  id: string;
  name: string;
  latinName: string;
  recommendedReagent: string;
  optimalFocus: number;
  summary: string;
  fragments: FragmentHotspot[];
}

const SPECIMENS: SpecimenSpec[] = [
  {
    id: "psidii-folium",
    name: "Psidii Folium (Daun Jambu Biji)",
    latinName: "Psidium guajava L.",
    recommendedReagent: "Kloralhidrat",
    optimalFocus: 68,
    summary:
      "Serbuk hijau keabu-abuan dengan fragmen pengenal khas rambut penutup uniseluler, stomata anomositik, kristal Ca-oksalat roset, dan kelenjar minyak lisigen.",
    fragments: [
      {
        id: "f1",
        label: "Rambut Penutup (Trikoma)",
        category: "Trikoma",
        clue: "Berbentuk sel tunggal memanjang runcing dengan dinding sel tebal.",
        x: 95,
        y: 85,
      },
      {
        id: "f2",
        label: "Stomata Tipe Anomositik",
        category: "Stomata & Epidermis",
        clue: "Celah stomata dikelilingi sel tetangga yang seragam dengan sel epidermis lain.",
        x: 205,
        y: 110,
      },
      {
        id: "f3",
        label: "Kristal Kalsium Oksalat Roset",
        category: "Kristal Kalsium Oksalat",
        clue: "Hablur berbentuk bintang/bunga (roset) yang tersebar di jaringan mesofil.",
        x: 130,
        y: 195,
      },
      {
        id: "f4",
        label: "Kelenjar Minyak Lisigen",
        category: "Rongga Sekretori",
        clue: "Rongga bulat besar berisi tetes minyak atsiri berwarna kuning pucat.",
        x: 220,
        y: 205,
      },
    ],
  },
  {
    id: "curcumae-rhizoma",
    name: "Curcumae Xanthorrhizae Rhizoma (Temulawak)",
    latinName: "Curcuma xanthorrhiza Roxb.",
    recommendedReagent: "Akuades / Iodin",
    optimalFocus: 74,
    summary:
      "Rimpang kaya butir amilum oval-lonjong dengan hilus eksentrik dan lamela konsentris, jaringan parenkim berisi kurkuminoid kuning, serta berkas pembuluh spiral.",
    fragments: [
      {
        id: "c1",
        label: "Butir Amilum Eksentrik",
        category: "Butir Pati (Amylum)",
        clue: "Bentuk oval memanjang seperti tetes air dengan hilus di ujung sempit.",
        x: 110,
        y: 115,
      },
      {
        id: "c2",
        label: "Sel Parenkim Kurkuminoid",
        category: "Parenkim",
        clue: "Sel poligonal berisi massa berwarna kuning jingga.",
        x: 205,
        y: 100,
      },
      {
        id: "c3",
        label: "Pembuluh Kayu Penebalan Spiral",
        category: "Jaringan Pembuluh",
        clue: "Pembuluh trakea memanjang dengan penebalan dinding melingkar/spiral.",
        x: 165,
        y: 210,
      },
    ],
  },
  {
    id: "cinnamomi-cortex",
    name: "Cinnamomi Cortex (Kulit Kayu Manis)",
    latinName: "Cinnamomum burmannii",
    recommendedReagent: "Kloralhidrat",
    optimalFocus: 62,
    summary:
      "Khas dengan sel batu (sklereida) berdinding tebal berbentuk huruf U, serabut sklerenkim berujung runcing, dan kristal Ca-oksalat bentuk jarum (rafida).",
    fragments: [
      {
        id: "k1",
        label: "Sel Batu Penebalan Huruf U",
        category: "Sklereida",
        clue: "Sel isodiametrik dengan tiga sisi dinding menebal menyerupai huruf U.",
        x: 120,
        y: 105,
      },
      {
        id: "k2",
        label: "Serabut Sklerenkim",
        category: "Serabut",
        clue: "Serat panjang berdinding sangat tebal dengan lumen sempit.",
        x: 210,
        y: 155,
      },
      {
        id: "k3",
        label: "Kristal Ca-Oksalat Jarum (Rafida)",
        category: "Kristal Kalsium Oksalat",
        clue: "Kumpulan jarum halus di dalam sel parenkim korteks.",
        x: 115,
        y: 205,
      },
    ],
  },
];

export function MicroscopeSimulator({
  courseId,
  courseName,
  moduleId,
  moduleTitle,
}: {
  courseId: string;
  courseName: string;
  moduleId: string;
  moduleTitle: string;
}) {
  const { saveSimulationResult } = useLabData();
  const [specimenId, setSpecimenId] = useState(SPECIMENS[0].id);
  const specimen = SPECIMENS.find((s) => s.id === specimenId) ?? SPECIMENS[0];

  const [reagent, setReagent] = useState("Kloralhidrat");
  const [magnification, setMagnification] = useState<4 | 10 | 40 | 100>(40);
  const [focus, setFocus] = useState(66);
  const [light, setLight] = useState(80);
  const [stageX, setStageX] = useState(0);
  const [stageY, setStageY] = useState(0);
  const [identifiedIds, setIdentifiedIds] = useState<string[]>([]);
  const [activeClue, setActiveClue] = useState<FragmentHotspot | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const blurPx = Math.abs(focus - specimen.optimalFocus) * 0.22;
  const zoomScale =
    magnification === 4 ? 0.55 : magnification === 10 ? 0.78 : magnification === 40 ? 1.0 : 1.32;

  const handleSelectFragment = (frag: FragmentHotspot) => {
    setActiveClue(frag);
    if (!identifiedIds.includes(frag.id)) {
      setIdentifiedIds((prev) => [...prev, frag.id]);
    }
  };

  const handleSave = () => {
    saveSimulationResult({
      courseId,
      courseName,
      moduleId,
      moduleTitle,
      simulationType: "microscope",
      parameters: {
        Simplisia: specimen.name,
        Reagen: reagent,
        Perbesaran: `${magnification}0× (Objektif ${magnification}×)`,
        "Fokus (%)": focus,
      },
      materialsUsed: [specimen.name, reagent, "Mikroskop Binokuler"],
      calculationResults: {
        "Fragmen Teridentifikasi": `${identifiedIds.length} / ${specimen.fragments.length}`,
      },
      outcomeSummary: `Pengamatan mikroskopik ${specimen.name}: berhasil mengidentifikasi ${identifiedIds.length} dari ${specimen.fragments.length} fragmen diagnostik.`,
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-5">
      <ScientificNotice variant="info" title="Simulator Mikroskop Farmakognosi">
        Atur lensa objektif, fokus kasar/halus, pencahayaan kondensor, dan posisi meja preparat, lalu klik fragmen pengenal di dalam lapang pandang untuk mengidentifikasinya.
      </ScientificNotice>

      <div className="grid lg:grid-cols-12 gap-5">
        {/* Controls */}
        <Card className="lg:col-span-5 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-brand-primary flex items-center gap-2">
              <Microscope className="h-4 w-4" />
              Kendali Mikroskop Virtual
            </h3>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setFocus(specimen.optimalFocus);
                setStageX(0);
                setStageY(0);
                setMagnification(40);
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Auto-Center
            </Button>
          </div>

          <Select
            label="Pilih Serbuk Simplisia"
            value={specimenId}
            onChange={(e) => {
              setSpecimenId(e.target.value);
              setIdentifiedIds([]);
              setActiveClue(null);
              setSavedNotice(false);
            }}
          >
            {SPECIMENS.map((sp) => (
              <option key={sp.id} value={sp.id}>
                {sp.name}
              </option>
            ))}
          </Select>

          <Select
            label="Reagen Penetes Preparat"
            value={reagent}
            onChange={(e) => setReagent(e.target.value)}
          >
            <option value="Kloralhidrat">Larutan Kloralhidrat (Penjernih)</option>
            <option value="Akuades">Akuades</option>
            <option value="Iodin">Larutan Iodin 0,1 N (Uji Amilum)</option>
          </Select>

          <div className="space-y-2">
            <p className="text-xs font-medium flex items-center gap-1.5">
              <ZoomIn className="h-3.5 w-3.5 text-brand-primary" />
              Lensa Objektif (Perbesaran Total {magnification * 10}×)
            </p>
            <div className="grid grid-cols-4 gap-2">
              {([4, 10, 40, 100] as const).map((m) => (
                <Button
                  key={m}
                  size="sm"
                  variant={magnification === m ? "primary" : "outline"}
                  onClick={() => setMagnification(m)}
                >
                  {m}×
                </Button>
              ))}
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <label className="block space-y-1">
              <div className="flex justify-between font-medium">
                <span>Sekrup Fokus (Kasar / Halus)</span>
                <span className="font-mono text-brand-primary">
                  {blurPx < 0.8 ? "Fokus Tajam" : "Buram — Sesuaikan Fokus"}
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={100}
                value={focus}
                onChange={(e) => setFocus(Number(e.target.value))}
                className="w-full accent-brand-primary"
              />
            </label>

            <label className="block space-y-1">
              <div className="flex justify-between font-medium">
                <span className="flex items-center gap-1">
                  <Sun className="h-3.5 w-3.5" /> Iluminasi Kondensor
                </span>
                <span className="font-mono">{light}%</span>
              </div>
              <input
                type="range"
                min={30}
                max={100}
                value={light}
                onChange={(e) => setLight(Number(e.target.value))}
                className="w-full accent-brand-primary"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="flex items-center gap-1 font-medium">
                  <Move className="h-3 w-3" /> Geser Meja X ({stageX})
                </span>
                <input
                  type="range"
                  min={-40}
                  max={40}
                  value={stageX}
                  onChange={(e) => setStageX(Number(e.target.value))}
                  className="w-full accent-brand-primary"
                />
              </label>
              <label className="block space-y-1">
                <span className="flex items-center gap-1 font-medium">
                  <Move className="h-3 w-3" /> Geser Meja Y ({stageY})
                </span>
                <input
                  type="range"
                  min={-40}
                  max={40}
                  value={stageY}
                  onChange={(e) => setStageY(Number(e.target.value))}
                  className="w-full accent-brand-primary"
                />
              </label>
            </div>
          </div>

          <div className="rounded-xl bg-brand-bg p-3 text-xs space-y-1">
            <p className="font-semibold text-brand-primary">{specimen.latinName}</p>
            <p className="text-brand-muted">{specimen.summary}</p>
          </div>
        </Card>

        {/* Right: Circular Ocular Field of View */}
        <Card className="lg:col-span-7 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-brand-primary flex items-center gap-2">
                <Eye className="h-4 w-4" />
                Lapang Pandang Okuler ({magnification * 10}×)
              </h3>
              <p className="text-xs text-brand-muted">
                Klik fragmen sel di dalam lingkaran mikroskop untuk mengidentifikasi struktur.
              </p>
            </div>
            <Badge variant="mint">
              Teridentifikasi: {identifiedIds.length}/{specimen.fragments.length}
            </Badge>
          </div>

          <div className="flex justify-center">
            <div
              className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full border-8 border-[#25332F] shadow-inner overflow-hidden"
              style={{
                backgroundColor:
                  reagent === "Iodin" ? "#EFE5B8" : "#F5F8E8",
                filter: `brightness(${light / 85}) blur(${blurPx.toFixed(1)}px)`,
              }}
            >
              <svg
                viewBox="0 0 320 320"
                className="w-full h-full transition-transform duration-150"
                style={{
                  transform: `translate(${stageX}px, ${stageY}px) scale(${zoomScale})`,
                }}
              >
                {/* Faint cellular grid texture */}
                <circle cx="160" cy="160" r="145" fill="none" stroke="#CAD8C8" strokeDasharray="4 4" />
                <line x1="160" y1="10" x2="160" y2="310" stroke="#DCE5DA" strokeWidth="0.7" />
                <line x1="10" y1="160" x2="310" y2="160" stroke="#DCE5DA" strokeWidth="0.7" />

                {/* Specimen-specific scientific SVG structures */}
                {specimen.id === "psidii-folium" && (
                  <>
                    {/* Trichome */}
                    <path d="M72 105 Q95 55 118 65 Q98 85 88 108 Z" fill="#D2E0C4" stroke="#3F6248" strokeWidth="2" />
                    {/* Anomocytic Stomata */}
                    <ellipse cx="205" cy="110" rx="22" ry="15" fill="#DCE9CF" stroke="#4D6E55" strokeWidth="1.5" />
                    <ellipse cx="205" cy="110" rx="8" ry="4" fill="#25332F" />
                    {/* Rosette crystal */}
                    <polygon points="130,178 136,190 148,194 137,202 140,214 130,206 120,214 123,202 112,194 124,190" fill="#B5CEB8" stroke="#153D35" strokeWidth="1.5" />
                    {/* Lysigenous oil gland */}
                    <circle cx="220" cy="205" r="21" fill="#F2D77E" opacity="0.7" stroke="#9B7A18" strokeWidth="1.8" />
                  </>
                )}

                {specimen.id === "curcumae-rhizoma" && (
                  <>
                    {/* Eccentric starch grain */}
                    <ellipse
                      cx="110"
                      cy="115"
                      rx="26"
                      ry="15"
                      fill={reagent === "Iodin" ? "#4F5EA8" : "#E5EBD6"}
                      stroke="#394B3F"
                      strokeWidth="1.8"
                    />
                    <circle cx="92" cy="115" r="2.5" fill="#153D35" />
                    {/* Curcumin parenchyma */}
                    <rect x="184" y="80" width="42" height="38" rx="6" fill="#E9B949" opacity="0.8" stroke="#8C6310" strokeWidth="1.8" />
                    {/* Spiral xylem vessel */}
                    <path d="M125 210 Q140 198 155 210 T185 210 T210 210" fill="none" stroke="#536E5A" strokeWidth="4" />
                  </>
                )}

                {specimen.id === "cinnamomi-cortex" && (
                  <>
                    {/* U-shaped stone cells */}
                    <path d="M104 90 L136 90 L136 122 L104 122" fill="none" stroke="#6E4E2E" strokeWidth="8" />
                    {/* Sclerenchyma fiber */}
                    <rect x="180" y="148" width="64" height="12" rx="6" fill="#C9B48C" stroke="#5E4627" strokeWidth="1.5" />
                    {/* Raphide needles */}
                    <g stroke="#2F4F3E" strokeWidth="1.5">
                      <line x1="95" y1="205" x2="135" y2="195" />
                      <line x1="98" y1="210" x2="138" y2="200" />
                      <line x1="96" y1="200" x2="136" y2="190" />
                    </g>
                  </>
                )}

                {/* Clickable hotspots */}
                {specimen.fragments.map((frag) => {
                  const found = identifiedIds.includes(frag.id);
                  return (
                    <g
                      key={frag.id}
                      onClick={() => handleSelectFragment(frag)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={frag.x}
                        cy={frag.y}
                        r={16}
                        fill="transparent"
                        stroke={found ? "#1F6E58" : "#D99B26"}
                        strokeWidth={found ? 2 : 1.5}
                        strokeDasharray={found ? "none" : "3 3"}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {activeClue ? (
            <div className="rounded-xl border border-brand-secondary bg-brand-accent/45 p-3.5 text-xs space-y-1">
              <div className="flex items-center justify-between">
                <strong className="text-brand-primary">{activeClue.label}</strong>
                <Badge variant="mint">{activeClue.category}</Badge>
              </div>
              <p className="text-brand-text">{activeClue.clue}</p>
            </div>
          ) : (
            <p className="text-center text-xs text-brand-muted">
              Ketuk lingkaran penanda pada lapang pandang untuk memeriksa nama fragmen dan ciri diagnostiknya.
            </p>
          )}

          <div className="flex justify-end">
            <Button onClick={handleSave}>
              {savedNotice ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Hasil Mikroskopi Tersimpan
                </>
              ) : (
                <>
                  <BookmarkCheck className="h-4 w-4" />
                  Simpan Pengamatan ke Canvas
                </>
              )}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
