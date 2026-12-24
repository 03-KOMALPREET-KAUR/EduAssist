import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ chapterId: string }> }
) {
  const { chapterId } = await params;

  // Validate chapter ID
  const match = chapterId.match(/^class6-sst-chapter(\d+)$/);

  if (!match) {
    return NextResponse.json(
      { error: "Invalid Class 6 SST chapter ID." },
      { status: 400 }
    );
  }

  const chapterNumber = Number(match[1]);

  // Validate chapter number
  if (chapterNumber < 1 || chapterNumber > 14) {
    return NextResponse.json(
      { error: "Class 6 SST chapter number is out of range." },
      { status: 400 }
    );
  }

  // Locate chapter data
  const filePath = path.join(
    process.cwd(),
    "data",
    "learning",
    "class6",
    "sst",
    `chapter-${chapterNumber}.json`
  );

  // Check if chapter file exists
  if (!fs.existsSync(filePath)) {
    return NextResponse.json(
      { error: "Chapter data not found." },
      { status: 404 }
    );
  }

  try {
    // Load chapter data
    const chapter = JSON.parse(
      fs.readFileSync(filePath, "utf8")
    );

    // Validate chapter information
    if (
      chapter.id !== chapterId ||
      chapter.class !== 6 ||
      chapter.subject !== "Social Science" ||
      chapter.chapterNumber !== chapterNumber
    ) {
      return NextResponse.json(
        { error: "Chapter data does not match the requested chapter." },
        { status: 404 }
      );
    }

    // Return chapter content
    return NextResponse.json(chapter);

  } catch (error) {
    console.error("Class 6 SST chapter loading error:", error);

    return NextResponse.json(
      { error: "Unable to read Class 6 SST chapter data." },
      { status: 500 }
    );
  }
}