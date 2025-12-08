"use client";

import { useState, useEffect, useCallback } from "react";
import { ImageGrid, ImageViewer, Pagination } from "@/components/gallery";
import { Button } from "@/components/ui/button";

interface ImageData {
  id: number;
  url: string;
  title?: string;
  keyword?: string;
}

interface PaginationData {
  currentPage: number;
  totalPages: number;
  totalImages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  limit: number;
}

interface ApiResponse {
  images: ImageData[];
  keywords?: string[];
  pagination: PaginationData;
  error?: string;
  message?: string;
}

const IMAGES_PER_PAGE = 12;

export default function Home() {
  const [images, setImages] = useState<ImageData[]>([]);
  const [allLoadedImages, setAllLoadedImages] = useState<ImageData[]>([]);
  const [keywords, setKeywords] = useState<string[]>([]);
  const [selectedKeyword, setSelectedKeyword] = useState<string>("");
  const [pagination, setPagination] = useState<PaginationData | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Image viewer state
  const [selectedImage, setSelectedImage] = useState<ImageData | null>(null);
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  const fetchImages = useCallback(async (page: number, keyword: string = "") => {
    setIsLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: IMAGES_PER_PAGE.toString(),
      });
      if (keyword) {
        params.set("keyword", keyword);
      }

      const response = await fetch(`/api/images?${params.toString()}`);
      const data: ApiResponse = await response.json();

      if (data.error) {
        setError(data.message || data.error);
        setImages([]);
      } else {
        setImages(data.images);
        setPagination(data.pagination);
        if (data.keywords) {
          setKeywords(data.keywords);
        }

        // Keep track of all loaded images for viewer navigation
        setAllLoadedImages((prev) => {
          const newImages = data.images.filter(
            (img) => !prev.some((p) => p.id === img.id)
          );
          return [...prev, ...newImages].sort((a, b) => a.id - b.id);
        });
      }
    } catch {
      setError("Failed to fetch images. Please try again.");
      setImages([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchImages(currentPage, selectedKeyword);
  }, [currentPage, selectedKeyword, fetchImages]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleKeywordClick = (keyword: string) => {
    setSelectedKeyword(keyword);
    setCurrentPage(1);
    setAllLoadedImages([]);
  };

  const handleImageClick = (image: ImageData) => {
    setSelectedImage(image);
    setIsViewerOpen(true);
  };

  const handleViewerClose = () => {
    setIsViewerOpen(false);
    setSelectedImage(null);
  };

  const handleViewerNavigate = (image: ImageData) => {
    setSelectedImage(image);
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto min-h-screen px-4 py-8 sm:py-12">
        {error ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12">
            <p className="mb-2 text-lg font-medium text-destructive">Error</p>
            <p className="text-center text-muted-foreground">{error}</p>
            <p className="mt-4 text-sm text-muted-foreground">
              Add an Excel file (.xlsx, .xls, or .csv) to{" "}
              <code className="rounded bg-muted px-1 py-0.5">src/app/data/</code>{" "}
              folder with a column named &quot;url&quot;, &quot;image&quot;, or &quot;src&quot;
            </p>
          </div>
        ) : (
          <>
            {/* Keyword Filter */}
            {keywords.length > 0 && (
              <div className="mb-6">
                <div className="mb-2 text-sm font-medium text-muted-foreground">
                  Filter by keyword:
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={selectedKeyword === "" ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleKeywordClick("")}
                    className="text-xs"
                  >
                    All
                  </Button>
                  {keywords.map((keyword) => (
                    <Button
                      key={keyword}
                      variant={selectedKeyword === keyword ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleKeywordClick(keyword)}
                      className="text-xs"
                    >
                      {keyword}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Stats */}
            {pagination && !isLoading && (
              <div className="mb-4 text-center text-sm text-muted-foreground">
                Showing {images.length} of {pagination.totalImages} images
                {selectedKeyword && (
                  <span className="ml-1">
                    for &quot;{selectedKeyword}&quot;
                  </span>
                )}
              </div>
            )}

            {/* Image Grid */}
            <ImageGrid
              images={images}
              isLoading={isLoading}
              onImageClick={handleImageClick}
            />

            {/* Pagination */}
            {pagination && pagination.totalPages > 1 && (
              <div className="mt-8">
                <Pagination
                  currentPage={currentPage}
                  totalPages={pagination.totalPages}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </>
        )}
      </main>

      {/* Image Viewer Modal */}
      <ImageViewer
        image={selectedImage}
        images={allLoadedImages}
        isOpen={isViewerOpen}
        onClose={handleViewerClose}
        onNavigate={handleViewerNavigate}
      />
    </div>
  );
}
