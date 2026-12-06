import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { PracticalReport, UserProfile } from "./types";

export function exportPracticalReportPDF(
  report: PracticalReport,
  user: UserProfile | null
) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const marginX = 16;
  let y = 18;

  // Header
  doc.setFillColor(21, 61, 53);
  doc.rect(0, 0, 210, 26, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("PHARMLAB — LAPORAN PRAKTIKUM FARMASI", marginX, 12);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(
    `Learn. Simulate. Experiment. | Status Data: ${
      report.isSimulatedData ? "DATA SIMULASI VIRTUAL (EDUKATIF)" : "DATA PRAKTIKUM AKTUAL"
    }`,
    marginX,
    19
  );

  y = 35;
  doc.setTextColor(37, 51, 47);

  autoTable(doc, {
    startY: y,
    head: [["Identitas Mahasiswa & Mata Kuliah", "Keterangan"]],
    body: [
      ["Nama Mahasiswa", user?.fullName ?? "-"],
      ["NIM / NIDN", user?.nimOrNidn ?? "-"],
      ["Perguruan Tinggi & Prodi", `${user?.university ?? "-"} (${user?.studyProgram ?? "-"})`],
      ["Semester", `Semester ${user?.currentSemester ?? "-"}`],
      ["Mata Kuliah", report.courseName],
      ["Judul Praktikum", report.title],
      [
        "Klasifikasi Data",
        report.isSimulatedData
          ? "Simulasi Laboratorium Virtual (Bukan data uji laboratorium basah/klinis)"
          : "Data Eksperimen Laboratorium Aktual",
      ],
    ],
    theme: "grid",
    headStyles: { fillColor: [21, 61, 53] },
    styles: { fontSize: 9, cellPadding: 2.5 },
    margin: { left: marginX, right: marginX },
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  y = ((doc as any).lastAutoTable?.finalY ?? 95) + 8;

  const sections: [string, string][] = [
    ["1. Tujuan Praktikum", report.objective],
    ["2. Landasan Teori", report.theoreticalBackground],
    ["3. Alat dan Bahan", report.materialsEquipment],
    ["4. Prosedur Kerja", report.procedureText],
    ["5. Data Pengamatan Eksperimen", report.experimentalData],
    ["6. Perhitungan", report.calculationsText],
    ["7. Hasil Praktikum", report.resultsText],
    ["8. Pembahasan", report.discussion],
    ["9. Kesimpulan", report.conclusion],
  ];

  if (report.lecturerFeedback) {
    sections.push(["10. Catatan / Umpan Balik Dosen", report.lecturerFeedback]);
  }

  for (const [heading, content] of sections) {
    if (y > 265) {
      doc.addPage();
      y = 18;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(21, 61, 53);
    doc.text(heading, marginX, y);
    y += 5;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(37, 51, 47);
    const lines = doc.splitTextToSize(content || "—", 178);
    for (const line of lines) {
      if (y > 278) {
        doc.addPage();
        y = 18;
      }
      doc.text(line, marginX, y);
      y += 4.6;
    }
    y += 3;
  }

  const safeSlug = report.title.replace(/[^a-zA-Z0-9_-]+/g, "_").slice(0, 40);
  doc.save(`PHARMLAB_Laporan_${safeSlug || "Praktikum"}.pdf`);
}
