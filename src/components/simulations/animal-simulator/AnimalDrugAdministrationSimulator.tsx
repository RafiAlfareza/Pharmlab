"use client";

import React, { useEffect, useState } from "react";
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  NotebookPen,
  ShieldAlert,
} from "lucide-react";
import {
  ANIMAL_ROUTES,
  AnimalSpeciesModel,
  AnimalViewAngle,
  RouteId,
  TissueLayerId,
} from "@/data/animalRoutes";
import { Badge, Button, Card, ScientificNotice } from "@/components/ui/Primitives";
import { useAuth } from "@/context/AuthContext";
import { useLabData } from "@/context/LabDataContext";
import { AnimalAnatomyCanvas } from "./AnimalAnatomyCanvas";
import { TissueCrossSectionViewer } from "./TissueCrossSectionViewer";
import { RouteLearningPanel } from "./RouteLearningPanel";
import { RouteLearningActivities } from "./RouteLearningActivities";

const routeProgressStorageKey = (userId: string) =>
  `pharmlab_farkol_routes_v1_${userId}`;

export function AnimalDrugAdministrationSimulator({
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
  const { user } = useAuth();
  const {
    saveSimulationResult,
    saveNote,
    toggleBookmark,
    isBookmarked,
  } = useLabData();

  const [species, setSpecies] = useState<AnimalSpeciesModel>("rat");
  const [selectedRouteId, setSelectedRouteId] = useState<RouteId>("po");
  const [viewAngle, setViewAngle] = useState<AnimalViewAngle>("lateral");
  const [selectedLayer, setSelectedLayer] = useState<TissueLayerId>("gi_tract");
  const [stageIndex, setStageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [zoom, setZoom] = useState(1.0);
  const [tiltDeg, setTiltDeg] = useState(0);
  const [guidedStep, setGuidedStep] = useState(1);

  const [completedRoutes, setCompletedRoutes] = useState<RouteId[]>([]);
  const [savedToast, setSavedToast] = useState<string | null>(null);

  const selectedRoute =
    ANIMAL_ROUTES.find((r) => r.id === selectedRouteId) ?? ANIMAL_ROUTES[0];

  // Restore saved route progress for current user
  useEffect(() => {
    if (!user) return;
    try {
      const raw = localStorage.getItem(routeProgressStorageKey(user.id));
      if (raw) {
        const parsed = JSON.parse(raw) as {
          completedRoutes?: RouteId[];
          lastRoute?: RouteId;
          lastGuidedStep?: number;
        };
        if (parsed.completedRoutes) setCompletedRoutes(parsed.completedRoutes);
        if (parsed.lastRoute) {
          const rt = ANIMAL_ROUTES.find((r) => r.id === parsed.lastRoute);
          if (rt) {
            setSelectedRouteId(rt.id);
            setSelectedLayer(rt.targetLayer);
          }
        }
        if (parsed.lastGuidedStep) setGuidedStep(parsed.lastGuidedStep);
      }
    } catch {
      // ignore storage read error
    }
  }, [user]);

  const persistProgress = (
    nextCompleted: RouteId[],
    nextRoute: RouteId,
    nextStep: number
  ) => {
    if (!user) return;
    try {
      localStorage.setItem(
        routeProgressStorageKey(user.id),
        JSON.stringify({
          completedRoutes: nextCompleted,
          lastRoute: nextRoute,
          lastGuidedStep: nextStep,
        })
      );
    } catch {
      // ignore
    }
  };

  // Auto-advance animation stages when playing
  useEffect(() => {
    if (!isPlaying) return;
    const intervalMs = Math.round(3500 / speed);
    const timer = setInterval(() => {
      setStageIndex((prev) =>
        prev + 1 >= selectedRoute.animationStages.length ? 0 : prev + 1
      );
    }, intervalMs);
    return () => clearInterval(timer);
  }, [isPlaying, speed, selectedRoute.animationStages.length]);

  const handleSelectRoute = (routeId: RouteId) => {
    const rt = ANIMAL_ROUTES.find((r) => r.id === routeId) ?? ANIMAL_ROUTES[0];
    setSelectedRouteId(rt.id);
    setSelectedLayer(rt.targetLayer);
    setStageIndex(0);
    setGuidedStep(1);
    setSavedToast(null);
    persistProgress(completedRoutes, rt.id, 1);
  };

  const handleMarkRouteCompleted = (routeId: RouteId) => {
    const nextCompleted = completedRoutes.includes(routeId)
      ? completedRoutes
      : [...completedRoutes, routeId];
    setCompletedRoutes(nextCompleted);
    persistProgress(nextCompleted, selectedRouteId, guidedStep);

    const rt = ANIMAL_ROUTES.find((r) => r.id === routeId) ?? selectedRoute;
    saveSimulationResult({
      courseId,
      courseName,
      moduleId,
      moduleTitle,
      simulationType: "pharmacology",
      parameters: {
        Hewan: species === "rat" ? "Tikus (Rattus norvegicus)" : "Mencit (Mus musculus)",
        Rute: rt.name,
        Kompartemen: rt.targetCompartment,
      },
      materialsUsed: [rt.equipmentConcept],
      calculationResults: {
        "Tahap Animasi Diamati": "5/5 Tahap",
        "Progres Rute": `${nextCompleted.length}/${ANIMAL_ROUTES.length} Rute`,
      },
      outcomeSummary: `Menyelesaikan simulasi anatomi & evaluasi rute ${rt.name} pada ${
        species === "rat" ? "Tikus" : "Mencit"
      }.`,
    });
    setSavedToast(`Rute ${rt.shortCode} disimpan ke Personal Lab Canvas!`);
  };

  const handleSaveRouteNote = () => {
    saveNote({
      courseId,
      moduleId,
      title: `Catatan Farmakologi — Rute ${selectedRoute.name}`,
      heading: `${selectedRoute.indonesianName} (${species === "rat" ? "Tikus" : "Mencit"})`,
      content: `Definisi: ${selectedRoute.learningPanel.definition}\n\nLokasi Anatomis: ${selectedRoute.learningPanel.anatomicalLocation}`,
      observations: `Onset: ${selectedRoute.pkProfile.onsetSummary} | Bioavailabilitas: ${selectedRoute.pkProfile.bioavailabilityRange}`,
      conclusions: `Kesejahteraan Hewan (3Rs): ${selectedRoute.learningPanel.animalWelfare}`,
      formulas: [],
      tableRows: [],
    });
    setSavedToast("Catatan pembelajaran rute tersimpan ke My Laboratory Notes!");
  };

  const bookmarked = isBookmarked("module", `${moduleId}-${selectedRoute.id}`);

  return (
    <div className="space-y-5">
      {/* Safety & Animal Ethics Banner */}
      <ScientificNotice
        variant="warning"
        title="Simulasi Anatomi Edukatif & Kesejahteraan Hewan (3Rs)"
      >
        <div className="flex items-start gap-2">
          <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
          <span>
            Simulator ini adalah media visualisasi anatomi dan prinsip farmakokinetik berbasis panduan Turner et al. (2011), CCAC (2022), NC3Rs, dan Penuntun Praktikum Farmakologi FFUI. <strong>Bukan otorisasi tindakan pada hewan hidup</strong> — seluruh prosedur invasif nyata wajib mengikuti SOP institusi, protokol etik (IACUC), dan supervisi ahli.
          </span>
        </div>
      </ScientificNotice>

      {/* Route Selection Menu (9 Routes + Progress Tracker) */}
      <Card className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-brand-primary">
              Pilih Rute Pemberian Obat (9 Modul Interaktif)
            </h3>
            <p className="text-xs text-brand-muted">
              Progres penyelesaian rute: <strong>{completedRoutes.length}/{ANIMAL_ROUTES.length}</strong> rute selesai
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={bookmarked ? "secondary" : "outline"}
              onClick={() =>
                toggleBookmark({
                  itemType: "module",
                  itemId: `${moduleId}-${selectedRoute.id}`,
                  title: `Anatomi ${selectedRoute.name}`,
                  subtitle: "Farmakologi — Simulator Hewan Uji",
                  href: "/courses/farmakologi",
                })
              }
            >
              <Bookmark className="h-3.5 w-3.5" />
              {bookmarked ? "Ilustrasi Di-bookmark" : "Bookmark Rute"}
            </Button>
            <Button size="sm" variant="outline" onClick={handleSaveRouteNote}>
              <NotebookPen className="h-3.5 w-3.5" />
              Simpan Catatan ke Canvas
            </Button>
            <Button
              size="sm"
              onClick={() => handleMarkRouteCompleted(selectedRoute.id)}
            >
              <BookmarkCheck className="h-3.5 w-3.5" />
              Simpan Rute ke Canvas
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-1.5">
          {ANIMAL_ROUTES.map((rt) => {
            const active = rt.id === selectedRouteId;
            const done = completedRoutes.includes(rt.id);
            return (
              <button
                key={rt.id}
                onClick={() => handleSelectRoute(rt.id)}
                className={`rounded-xl border px-2.5 py-2 text-left transition-all ${
                  active
                    ? "border-brand-primary bg-brand-primary text-white shadow-sm"
                    : done
                    ? "border-brand-secondary bg-brand-accent/55 text-brand-primary"
                    : "border-brand-border bg-white text-brand-text hover:bg-brand-bg"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] font-bold">{rt.shortCode}</span>
                  {done && <CheckCircle2 className="h-3 w-3 shrink-0" />}
                </div>
                <p className="text-[10px] opacity-85 line-clamp-1 mt-0.5">
                  {rt.indonesianName.replace("Administrasi ", "")}
                </p>
              </button>
            );
          })}
        </div>

        {savedToast && (
          <div className="rounded-xl bg-brand-success-bg border border-brand-success/30 px-3 py-2 text-xs text-brand-success flex items-center justify-between">
            <span>✓ {savedToast}</span>
            <Badge variant="success">Personal Canvas Sinkron</Badge>
          </div>
        )}
      </Card>

      {/* Main Interactive Animal Anatomy & Animation Stage */}
      <AnimalAnatomyCanvas
        species={species}
        onSpeciesChange={setSpecies}
        viewAngle={viewAngle}
        onViewAngleChange={setViewAngle}
        selectedRoute={selectedRoute}
        onSelectRoute={handleSelectRoute}
        stageIndex={stageIndex}
        isPlaying={isPlaying}
        speed={speed}
        onTogglePlay={() => setIsPlaying((p) => !p)}
        onReplay={() => {
          setStageIndex(0);
          setIsPlaying(true);
        }}
        onNextStage={() =>
          setStageIndex((prev) =>
            prev + 1 >= selectedRoute.animationStages.length ? 0 : prev + 1
          )
        }
        onSpeedChange={setSpeed}
        zoom={zoom}
        onZoomChange={setZoom}
        tiltDeg={tiltDeg}
        onTiltChange={setTiltDeg}
      />

      {/* Interactive 7-Layer Tissue Cross-Section */}
      <TissueCrossSectionViewer
        selectedLayer={selectedLayer}
        onSelectLayer={setSelectedLayer}
        selectedRoute={selectedRoute}
      />

      {/* Guided 7-Step Sequence + 8-Section Learning Panel */}
      <RouteLearningPanel
        route={selectedRoute}
        species={species}
        guidedStep={guidedStep}
        onGuidedStepChange={(st) => {
          setGuidedStep(st);
          persistProgress(completedRoutes, selectedRouteId, st);
        }}
      />

      {/* Interactive Activities & Route Assessments */}
      <RouteLearningActivities
        courseId={courseId}
        courseName={courseName}
        moduleId={moduleId}
        moduleTitle={moduleTitle}
        selectedRoute={selectedRoute}
        completedRoutes={completedRoutes}
        onMarkRouteCompleted={handleMarkRouteCompleted}
      />
    </div>
  );
}
