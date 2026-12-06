"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Shuffle,
} from "lucide-react";
import { FlashcardItem } from "@/lib/types";
import { Badge, Button, Card } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";

export function FlashcardDeck({
  cards,
  title = "Flashcard Interaktif",
}: {
  cards: FlashcardItem[];
  title?: string;
}) {
  const { flashcardReviews, setFlashcardStatus, toggleBookmark, isBookmarked } =
    useLabData();
  const [reviewOnlyUnmastered, setReviewOnlyUnmastered] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo(() => {
    let list = reviewOnlyUnmastered
      ? cards.filter((c) => flashcardReviews[c.id]?.status !== "understood")
      : cards;
    if (shuffleSeed > 0) {
      list = [...list].sort(
        (a, b) =>
          ((a.id.charCodeAt(3) * shuffleSeed) % 13) -
          ((b.id.charCodeAt(3) * shuffleSeed) % 13)
      );
    }
    return list;
  }, [cards, reviewOnlyUnmastered, shuffleSeed, flashcardReviews]);

  const current = deck[index] ?? deck[0];
  const understoodCount = cards.filter(
    (c) => flashcardReviews[c.id]?.status === "understood"
  ).length;

  if (!current) {
    return (
      <Card className="p-6 text-center space-y-3">
        <CheckCircle2 className="h-8 w-8 text-brand-success mx-auto" />
        <p className="text-sm font-bold text-brand-primary">
          Seluruh kartu pada mode ulasan telah ditandai Dipahami!
        </p>
        <Button size="sm" variant="outline" onClick={() => setReviewOnlyUnmastered(false)}>
          Tampilkan Semua Kartu
        </Button>
      </Card>
    );
  }

  const status = flashcardReviews[current.id]?.status ?? "new";
  const bookmarked = isBookmarked("flashcard", current.id);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-brand-primary">{title}</h3>
          <p className="text-xs text-brand-muted">
            Dikuasai: {understoodCount}/{cards.length} kartu • Klik kartu untuk membalik
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={reviewOnlyUnmastered ? "primary" : "outline"}
            onClick={() => {
              setReviewOnlyUnmastered((r) => !r);
              setIndex(0);
              setFlipped(false);
            }}
          >
            Mode Review ({cards.length - understoodCount})
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setShuffleSeed((s) => s + 1);
              setIndex(0);
              setFlipped(false);
            }}
          >
            <Shuffle className="h-3.5 w-3.5" /> Acak
          </Button>
        </div>
      </div>

      {/* 3D Flip Card */}
      <div
        className="perspective-1000 cursor-pointer"
        onClick={() => setFlipped((f) => !f)}
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.45 }}
          className="relative min-h-[250px] w-full preserve-3d"
        >
          {/* Front */}
          <Card className="absolute inset-0 backface-hidden p-6 flex flex-col justify-between border-brand-secondary/70">
            <div className="flex items-center justify-between">
              <Badge variant="mint">{current.category}</Badge>
              <Badge variant={status === "understood" ? "success" : "outline"}>
                {status === "understood" ? "Sudah Dipahami" : "Perlu Dipelajari"}
              </Badge>
            </div>
            <div className="text-center space-y-2 my-auto">
              <h4 className="text-xl font-bold text-brand-primary">{current.frontTitle}</h4>
              <p className="text-xs text-brand-muted">{current.frontSubtitle}</p>
            </div>
            <p className="text-center text-[11px] text-brand-muted flex items-center justify-center gap-1">
              <RotateCw className="h-3 w-3" /> Ketuk kartu untuk melihat penjelasan ilmiah
            </p>
          </Card>

          {/* Back */}
          <Card className="absolute inset-0 backface-hidden rotate-y-180 p-6 flex flex-col justify-between bg-[#F3F8F5] border-brand-primary/40">
            <div className="flex items-center justify-between">
              <Badge variant="default">Penjelasan Materi</Badge>
              <span className="text-[11px] text-brand-muted">
                Kartu {index + 1} / {deck.length}
              </span>
            </div>
            <div className="space-y-2 my-auto text-xs sm:text-sm text-brand-text whitespace-pre-line leading-relaxed">
              <p>{current.backContent}</p>
              <p className="rounded-lg bg-white/80 px-3 py-2 text-[11px] text-brand-primary border border-brand-border">
                <strong>Catatan Diagnostik:</strong> {current.diagnosticNotes}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {current.tags.map((t) => (
                <Badge key={t} variant="outline" className="text-[10px]">
                  #{t}
                </Badge>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setIndex((i) => (i - 1 + deck.length) % deck.length);
              setFlipped(false);
            }}
          >
            <ChevronLeft className="h-4 w-4" /> Sebelumnya
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setIndex((i) => (i + 1) % deck.length);
              setFlipped(false);
            }}
          >
            Berikutnya <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex gap-2">
          <Button
            size="sm"
            variant={bookmarked ? "secondary" : "outline"}
            onClick={() =>
              toggleBookmark({
                itemType: "flashcard",
                itemId: current.id,
                title: current.frontTitle,
                subtitle: current.category,
                href: "/practice",
              })
            }
          >
            <Bookmark className="h-3.5 w-3.5" />
            {bookmarked ? "Tersimpan" : "Bookmark"}
          </Button>
          <Button
            size="sm"
            variant={status === "understood" ? "secondary" : "primary"}
            onClick={() =>
              setFlashcardStatus(
                current.id,
                status === "understood" ? "learning" : "understood"
              )
            }
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {status === "understood" ? "Dipahami ✓" : "Tandai Dipahami"}
          </Button>
        </div>
      </div>
    </div>
  );
}
