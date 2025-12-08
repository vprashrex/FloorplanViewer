"use client";

import { ImageCard } from "./ImageCard";
import { Skeleton } from "@/components/ui/skeleton";

interface ImageData {
  id: number;
  url: string;
  title?: string;
  keyword?: string;
}

interface ImageGridProps {
  images: ImageData[];
  isLoading: boolean;
  onImageClick: (image: ImageData) => void;
}

export function ImageGrid({ images, isLoading, onImageClick }: ImageGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-5 lg:gap-6 xl:grid-cols-6">
        {Array.from({ length: 12 }).map((_, index) => (
          <Skeleton key={index} className="aspect-[3/4] rounded-xl" />
        ))}
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-lg border border-dashed">
        <p className="text-muted-foreground">No images found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-5 lg:gap-6 xl:grid-cols-6">
      {images.map((image) => (
        <ImageCard
          key={image.id}
          url={image.url}
          title={image.title || `Image ${image.id}`}
          keyword={image.keyword}
          onClick={() => onImageClick(image)}
        />
      ))}
    </div>
  );
}
