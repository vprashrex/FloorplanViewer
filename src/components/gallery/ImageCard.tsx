"use client";

import { useState } from "react";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";

interface ImageCardProps {
  url: string;
  title: string;
  keyword?: string;
  onClick: () => void;
}

export function ImageCard({ url, title, keyword, onClick }: ImageCardProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  return (
    <div className="flex flex-col gap-2">
      <div
        className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl bg-muted transition-all hover:ring-2 hover:ring-primary hover:ring-offset-2"
        onClick={onClick}
      >
        {isLoading && (
          <Skeleton className="absolute inset-0 z-10" />
        )}

        {hasError ? (
          <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
            <span className="text-sm">Failed to load</span>
          </div>
        ) : (
          <Image
            src={url}
            alt={title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
            className={`object-cover transition-transform duration-300 group-hover:scale-105 ${
              isLoading ? "opacity-0" : "opacity-100"
            }`}
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setIsLoading(false);
              setHasError(true);
            }}
            unoptimized
          />
        )}

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
          <p className="truncate text-sm font-medium text-white">{title}</p>
        </div>
      </div>
      {keyword && (
        <p className="truncate text-xs text-muted-foreground px-1">{keyword}</p>
      )}
    </div>
  );
}
