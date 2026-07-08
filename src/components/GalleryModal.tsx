"use client";

import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: string;
}

interface GalleryModalProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function GalleryModal({
  items,
  currentIndex,
  onClose,
  onNavigate,
}: GalleryModalProps) {
  if (currentIndex === null || !items[currentIndex]) return null;

  const current = items[currentIndex];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prev = currentIndex === 0 ? items.length - 1 : currentIndex - 1;
    onNavigate(prev);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = currentIndex === items.length - 1 ? 0 : currentIndex + 1;
    onNavigate(next);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white hover:text-[#77ED02] p-2 rounded-full bg-black/50 z-10"
        aria-label="Close modal"
      >
        <X className="w-8 h-8" />
      </button>

      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-[#77ED02] p-2 rounded-full bg-black/50 z-10"
        aria-label="Previous image"
      >
        <ChevronLeft className="w-8 h-8" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-[#77ED02] p-2 rounded-full bg-black/50 z-10"
        aria-label="Next image"
      >
        <ChevronRight className="w-8 h-8" />
      </button>

      <div
        className="relative max-w-4xl max-h-[85vh] w-full h-full flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full h-[65vh] rounded-lg overflow-hidden shadow-2xl">
          <Image
            src={current.src}
            alt={current.title}
            fill
            className="object-contain"
            unoptimized
          />
        </div>
        <div className="mt-4 text-center text-white">
          <h3 className="text-xl font-bold uppercase tracking-wider text-[#77ED02]">
            {current.title}
          </h3>
          <p className="text-xs text-gray-300 mt-1 uppercase tracking-widest">
            {current.category} • Image {currentIndex + 1} of {items.length}
          </p>
        </div>
      </div>
    </div>
  );
}
