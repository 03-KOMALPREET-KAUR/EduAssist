import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ chapterId: string }> }
) {
  const { chapterId } = await params;
  const match = chapterId.match(/^class5-evs-chapter([1-9]|10)$/);

  if (!match) {
    return NextResponse.json({ error: "Invalid Class 5 EVS chapter ID." }, { status: 400 });
  }

  const filePath = path.join(process.cwd(), "data", "learning", "class5", "evs", `chapter-${match[1]}.json`);

  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: "Chapter data not found." }, { status: 404 });
  }

  try {
    const chapter = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    if (chapter.id !== chapterId) {
      return NextResponse.json({ error: "Chapter ID does not match the data." }, { status: 404 });
    }
    return NextResponse.json(chapter);
  } catch {
    return NextResponse.json({ error: "Unable to read chapter data." }, { status: 500 });
  }
}
