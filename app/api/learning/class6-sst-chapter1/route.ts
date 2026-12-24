import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const filePath = path.join(
      process.cwd(),
      "data",
      "learning",
      "class6",
      "sst",
      "chapter-1.json"
    );

    const chapter = JSON.parse(
      fs.readFileSync(filePath, "utf8")
    );

    return NextResponse.json(chapter);
  } catch {
    return NextResponse.json(
      { error: "Unable to load Class 6 Social Science Chapter 1." },
      { status: 500 }
    );
  }
}
