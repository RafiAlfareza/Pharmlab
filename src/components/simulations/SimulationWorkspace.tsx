"use client";

import React from "react";
import { PracticalModule } from "@/lib/types";
import { TitrationSimulator } from "./TitrationSimulator";
import { InstrumentChromatogramSimulator } from "./InstrumentChromatogramSimulator";
import { MicroscopeSimulator } from "./MicroscopeSimulator";
import { PrescriptionCompoundingSimulator } from "./PrescriptionCompoundingSimulator";
import { PhysicalPharmacySimulator } from "./PhysicalPharmacySimulator";
import { MicrobiologyLabSimulator } from "./MicrobiologyLabSimulator";
import { FormulationPackagingSimulator } from "./FormulationPackagingSimulator";
import { PharmacologySimulator } from "./PharmacologySimulator";
import { PharmacokineticsSimulator } from "./PharmacokineticsSimulator";
import { PhytochemistrySimulator } from "./PhytochemistrySimulator";
import { BasicAnalysisLab } from "./BasicAnalysisLab";

export function SimulationWorkspace({
  courseId,
  courseName,
  mod,
}: {
  courseId: string;
  courseName: string;
  mod: PracticalModule;
}) {
  const common = {
    courseId,
    courseName,
    moduleId: mod.id,
    moduleTitle: mod.title,
    preset: mod.simulationPreset,
  };

  switch (mod.simulationType) {
    case "titration":
      return <TitrationSimulator {...common} />;
    case "instrument":
      return <InstrumentChromatogramSimulator {...common} />;
    case "microscope":
      return <MicroscopeSimulator {...common} />;
    case "prescription":
      return <PrescriptionCompoundingSimulator {...common} />;
    case "physical_pharmacy":
      return <PhysicalPharmacySimulator {...common} />;
    case "microbiology":
      return <MicrobiologyLabSimulator {...common} />;
    case "formulation":
      return <FormulationPackagingSimulator {...common} />;
    case "pharmacology":
      return <PharmacologySimulator {...common} />;
    case "pharmacokinetics":
      return <PharmacokineticsSimulator {...common} />;
    case "phytochemistry":
      return <PhytochemistrySimulator {...common} />;
    case "basic_analysis":
    default:
      return <BasicAnalysisLab {...common} />;
  }
}
