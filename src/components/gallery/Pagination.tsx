"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const VISIBLE_PAGES = 5;

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  // Calculate the start page for the visible range
  const getPageRange = () => {
    // Calculate which "group" of pages we're in (0-indexed)
    const groupIndex = Math.floor((currentPage - 1) / VISIBLE_PAGES);
    const startPage = groupIndex * VISIBLE_PAGES + 1;
    const endPage = Math.min(startPage + VISIBLE_PAGES - 1, totalPages);

    const pages: number[] = [];
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return { pages, startPage, endPage };
  };

  const { pages, startPage, endPage } = getPageRange();

  const canGoPrevGroup = startPage > 1;
  const canGoNextGroup = endPage < totalPages;

  const goToPrevGroup = () => {
    const newPage = startPage - VISIBLE_PAGES;
    onPageChange(Math.max(1, newPage));
  };

  const goToNextGroup = () => {
    const newPage = endPage + 1;
    onPageChange(Math.min(totalPages, newPage));
  };

  return (
    <div className="flex items-center justify-center gap-1 sm:gap-2">
      {/* Previous Group Arrow */}
      <Button
        variant="outline"
        size="icon"
        onClick={goToPrevGroup}
        disabled={!canGoPrevGroup}
        className="h-8 w-8 sm:h-10 sm:w-10"
        aria-label="Previous page group"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      {/* Page Numbers */}
      <div className="flex items-center gap-1">
        {pages.map((page) => (
          <Button
            key={page}
            variant={currentPage === page ? "default" : "outline"}
            size="sm"
            onClick={() => onPageChange(page)}
            className="h-8 w-8 sm:h-10 sm:w-10 p-0 text-xs sm:text-sm"
          >
            {page}
          </Button>
        ))}
      </div>

      {/* Next Group Arrow */}
      <Button
        variant="outline"
        size="icon"
        onClick={goToNextGroup}
        disabled={!canGoNextGroup}
        className="h-8 w-8 sm:h-10 sm:w-10"
        aria-label="Next page group"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
