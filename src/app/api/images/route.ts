import { NextRequest, NextResponse } from "next/server";
import * as XLSX from "xlsx";
import { readFileSync, readdirSync } from "fs";
import { join } from "path";

export interface ImageData {
  id: number;
  url: string;
  title?: string;
  keyword?: string;
}

function getExcelFile(): string | null {
  const dataDir = join(process.cwd(), "src", "app", "data");
  try {
    const files = readdirSync(dataDir);
    const excelFile = files.find(
      (file) =>
        file.endsWith(".xlsx") ||
        file.endsWith(".xls") ||
        file.endsWith(".csv")
    );
    return excelFile ? join(dataDir, excelFile) : null;
  } catch {
    return null;
  }
}

function readExcelFile(filePath: string): ImageData[] {
  const fileBuffer = readFileSync(filePath);
  const workbook = XLSX.read(fileBuffer, { type: "buffer" });
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const jsonData = XLSX.utils.sheet_to_json(sheet) as Record<string, unknown>[];

  return jsonData.map((row, index) => {
    // Look for common column names for image URLs
    const urlKey = Object.keys(row).find((key) =>
      ["url", "image", "image_url", "imageurl", "src", "link", "image_url_high_quality"].includes(
        key.toLowerCase()
      )
    );
    const titleKey = Object.keys(row).find((key) =>
      ["title", "name", "description", "alt"].includes(key.toLowerCase())
    );
    const keywordKey = Object.keys(row).find((key) =>
      ["keyword", "keywords", "tag", "tags", "query"].includes(key.toLowerCase())
    );

    return {
      id: index + 1,
      url: urlKey ? String(row[urlKey]) : "",
      title: titleKey ? String(row[titleKey]) : `Image ${index + 1}`,
      keyword: keywordKey ? String(row[keywordKey]) : undefined,
    };
  }).filter((item) => item.url); // Filter out entries without URLs
}

function getUniqueKeywords(images: ImageData[]): string[] {
  const keywords = new Set<string>();
  images.forEach((img) => {
    if (img.keyword) {
      keywords.add(img.keyword);
    }
  });
  return Array.from(keywords).sort();
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "12", 10);
  const keywordFilter = searchParams.get("keyword") || "";

  try {
    const excelPath = getExcelFile();

    if (!excelPath) {
      return NextResponse.json(
        {
          error: "No Excel file found in data folder",
          message: "Please add an Excel file (.xlsx, .xls, or .csv) to the src/app/data folder",
        },
        { status: 404 }
      );
    }

    const allImages = readExcelFile(excelPath);
    const allKeywords = getUniqueKeywords(allImages);

    // Filter by keyword if provided
    const filteredImages = keywordFilter
      ? allImages.filter((img) => img.keyword === keywordFilter)
      : allImages;

    const totalImages = filteredImages.length;
    const totalPages = Math.ceil(totalImages / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const images = filteredImages.slice(startIndex, endIndex);

    return NextResponse.json({
      images,
      keywords: allKeywords,
      pagination: {
        currentPage: page,
        totalPages,
        totalImages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
        limit,
      },
    });
  } catch (error) {
    console.error("Error reading Excel file:", error);
    return NextResponse.json(
      { error: "Failed to read Excel file" },
      { status: 500 }
    );
  }
}
