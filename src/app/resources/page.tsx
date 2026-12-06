"use client";

import React, { useMemo, useState } from "react";
import { Bookmark, ExternalLink, FolderOpen, Search } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, Card, Input, ScientificNotice, Select } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";

export default function ResourcesPage() {
  const { courses, driveResources, toggleBookmark, isBookmarked } = useLabData();
  const [search, setSearch] = useState("");
  const [courseId, setCourseId] = useState("all");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return driveResources.filter((r) => {
      const matchCourse = courseId === "all" || r.courseId === courseId;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q);
      return matchCourse && matchSearch;
    });
  }, [driveResources, courseId, search]);

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Badge variant="mint">Integrasi Google Drive</Badge>
            <h1 className="mt-1 text-2xl font-bold text-brand-primary flex items-center gap-2">
              <FolderOpen className="h-6 w-6" />
              Learning Materials & Practical References
            </h1>
            <p className="text-sm text-brand-muted">
              Akses terpusat ke folder dan berkas PDF praktikum Database Prak FFUI per mata kuliah.
            </p>
          </div>
          <a
            href="https://drive.google.com/drive/folders/1sU2jzRZgC1I3I-gsx52wvk-b71Ps0lnX?usp=share_link"
            target="_blank"
            rel="noreferrer"
          >
            <Button variant="outline" size="sm">
              <ExternalLink className="h-3.5 w-3.5" />
              Buka Folder Induk Drive
            </Button>
          </a>
        </div>

        <ScientificNotice variant="info" title="Akses Berkas Berbasis Izin Google Drive">
          Pratinjau sematan tampil langsung untuk berkas/folder yang memiliki izin publik atau akses browser aktif. Apabila Google Drive membatasi sematan, klik tombol &ldquo;Buka di Google Drive&rdquo; untuk mengakses dengan akun Google Anda.
        </ScientificNotice>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="h-4 w-4 text-brand-muted absolute left-3 top-3" />
            <Input
              placeholder="Cari judul PDF, folder, atau materi..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={courseId} onChange={(e) => setCourseId(e.target.value)}>
            <option value="all">Semua 15 Mata Kuliah</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
        </div>

        {previewUrl && (
          <Card className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-brand-primary">Pratinjau Sematan Google Drive</p>
              <Button size="sm" variant="ghost" onClick={() => setPreviewUrl(null)}>
                Tutup
              </Button>
            </div>
            <iframe
              src={previewUrl}
              className="w-full h-[460px] rounded-xl border border-brand-border"
              title="Pratinjau Google Drive"
            />
          </Card>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((res) => {
            const cName = courses.find((c) => c.id === res.courseId)?.name ?? "Umum";
            const saved = isBookmarked("resource", res.id);
            return (
              <Card key={res.id} className="p-4 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="mint">{res.resourceType.toUpperCase()}</Badge>
                    <button
                      onClick={() =>
                        toggleBookmark({
                          itemType: "resource",
                          itemId: res.id,
                          title: res.title,
                          subtitle: cName,
                          href: "/resources",
                        })
                      }
                      className="text-brand-primary hover:opacity-75"
                      title="Bookmark materi"
                    >
                      <Bookmark className={`h-4 w-4 ${saved ? "fill-brand-primary" : ""}`} />
                    </button>
                  </div>
                  <p className="text-[11px] font-medium text-brand-muted">{cName}</p>
                  <h3 className="text-sm font-bold text-brand-primary">{res.title}</h3>
                  <p className="text-xs text-brand-muted line-clamp-2">{res.description}</p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-brand-border/70">
                  {res.embedUrl && (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => setPreviewUrl(res.embedUrl!)}
                    >
                      Pratinjau
                    </Button>
                  )}
                  <a href={res.driveUrl} target="_blank" rel="noreferrer">
                    <Button size="sm" variant="outline">
                      <ExternalLink className="h-3.5 w-3.5" />
                      Buka di Drive
                    </Button>
                  </a>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
