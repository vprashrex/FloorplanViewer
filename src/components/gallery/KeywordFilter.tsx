"use client";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface KeywordFilterProps {
  keywords: string[];
  selectedKeyword: string;
  onKeywordChange: (keyword: string) => void;
}

export function KeywordFilter({
  keywords,
  selectedKeyword,
  onKeywordChange,
}: KeywordFilterProps) {
  return (
    <div className="mb-6">
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="keywords" className="border rounded-lg px-4">
          <AccordionTrigger className="text-sm font-medium hover:no-underline py-3">
            <div className="flex items-center gap-2">
              <span>Filter by keyword</span>
              <span className="text-xs text-muted-foreground">
                ({keywords.length})
              </span>
              {selectedKeyword && (
                <span className="ml-2 rounded-md bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                  {selectedKeyword}
                </span>
              )}
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-wrap gap-2 pb-3">
              <Button
                variant={selectedKeyword === "" ? "default" : "outline"}
                size="sm"
                onClick={() => onKeywordChange("")}
                className="h-7 text-xs"
              >
                All
              </Button>
              {keywords.map((keyword) => (
                <Button
                  key={keyword}
                  variant={selectedKeyword === keyword ? "default" : "outline"}
                  size="sm"
                  onClick={() => onKeywordChange(keyword)}
                  className="h-7 text-xs"
                >
                  {keyword}
                </Button>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* Separator */}
      <div className="mt-6 border-t" />
    </div>
  );
}
