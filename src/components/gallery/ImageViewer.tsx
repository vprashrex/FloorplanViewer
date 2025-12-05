"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface ImageData {
  id: number;
  url: string;
  title?: string;
}

interface ImageViewerProps {
  image: ImageData | null;
  images: ImageData[];
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (image: ImageData) => void;
}

export function ImageViewer({
  image,
  images,
  isOpen,
  onClose,
  onNavigate,
}: ImageViewerProps) {
  const [isLoading, setIsLoading] = useState(true);

  if (!image) return null;

  const currentIndex = images.findIndex((img) => img.id === image.id);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < images.length - 1;

  const goToPrev = () => {
    if (hasPrev) {
      setIsLoading(true);
      onNavigate(images[currentIndex - 1]);
    }
  };

  const goToNext = () => {
    if (hasNext) {
      setIsLoading(true);
      onNavigate(images[currentIndex + 1]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") goToPrev();
    if (e.key === "ArrowRight") goToNext();
    if (e.key === "Escape") onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-[95vw] max-h-[95vh] w-full h-full p-0 border-none bg-black/95"
        onKeyDown={handleKeyDown}
      >
        <DialogTitle className="sr-only">
          {image.title || `Image ${image.id}`}
        </DialogTitle>

        {/* Close button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute right-2 top-2 z-50 h-10 w-10 rounded-full bg-black/50 text-white hover:bg-black/70"
        >
          <X className="h-5 w-5" />
        </Button>

        {/* Navigation buttons */}
        {hasPrev && (
          <Button
            variant="ghost"
            size="icon"
            onClick={goToPrev}
            className="absolute left-2 top-1/2 z-50 h-12 w-12 -translate-y-1/2 rounded-full bg-black/50 text-white hover:bg-black/70"
          >
            <ChevronLeft className="h-8 w-8" />
          </Button>
        )}

        {hasNext && (
          <Button
            variant="ghost"
            size="icon"
            onClick={goToNext}
            className="absolute right-2 top-1/2 z-50 h-12 w-12 -translate-y-1/2 rounded-full bg-black/50 text-white hover:bg-black/70"
          >
            <ChevronRight className="h-8 w-8" />
          </Button>
        )}

        {/* Image container */}
        <div className="relative flex h-full w-full items-center justify-center p-4">
          {isLoading && (
            <Skeleton className="absolute h-3/4 w-3/4 rounded-lg" />
          )}
          <Image
            src={image.url}
            alt={image.title || `Image ${image.id}`}
            fill
            sizes="95vw"
            className={`object-contain transition-opacity duration-300 ${
              isLoading ? "opacity-0" : "opacity-100"
            }`}
            onLoad={() => setIsLoading(false)}
            onError={() => setIsLoading(false)}
            unoptimized
          />
        </div>

        {/* Image title and counter */}
        <div className="absolute bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-full bg-black/70 px-4 py-2">
          <p className="text-center text-sm text-white">
            <span className="font-medium">{image.title}</span>
            <span className="mx-2 opacity-50">|</span>
            <span className="opacity-75">
              {currentIndex + 1} / {images.length}
            </span>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
