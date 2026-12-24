import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { getSession } from "@/lib/session";
import { recordDirectTask } from "@/lib/taskService";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ chapterId: string }> }
) {
  const { chapterId } = await params;
  const url = new URL(request.url);
  const session = await getSession();

  if (url.searchParams.get("class") !== "7") {
    await recordDirectTask({
      userId: session?.sub || "anonymous",
      userRole: session?.role || "child",
      taskType: "academic_module",
      taskName: `Class 7 Science: ${chapterId}`,
      status: "failure",
      errorCategory: "INVALID_CLASS_PARAM",
    }).catch(() => {});

    return NextResponse.json(
      { error: "This route is reserved for Class 7 Science." },
      { status: 400 }
    );
  }

  const match = chapterId.match(/^class7-science-chapter(\d+)$/);

  if (!match) {
    await recordDirectTask({
      userId: session?.sub || "anonymous",
      userRole: session?.role || "child",
      taskType: "academic_module",
      taskName: `Class 7 Science: ${chapterId}`,
      status: "failure",
      errorCategory: "INVALID_CHAPTER_ID",
    }).catch(() => {});

    return NextResponse.json(
      { error: "Invalid Class 7 chapter ID." },
      { status: 400 }
    );
  }

  const chapterNumber = Number(match[1]);
  const filePath = path.join(
    process.cwd(),
    "data",
    "learning",
    "class7",
    "science",
    `chapter-${chapterNumber}.json`
  );

  if (!fs.existsSync(filePath)) {
    await recordDirectTask({
      userId: session?.sub || "anonymous",
      userRole: session?.role || "child",
      taskType: "academic_module",
      taskName: `Class 7 Science Chapter ${chapterNumber}`,
      status: "failure",
      errorCategory: "FILE_NOT_FOUND",
    }).catch(() => {});

    return NextResponse.json(
      { error: "Chapter data not found." },
      { status: 404 }
    );
  }

  try {
    const chapter = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    if (chapter.id !== chapterId) {
      await recordDirectTask({
        userId: session?.sub || "anonymous",
        userRole: session?.role || "child",
        taskType: "academic_module",
        taskName: `Class 7 Science Chapter ${chapterNumber}`,
        status: "failure",
        errorCategory: "ID_MISMATCH",
      }).catch(() => {});

      return NextResponse.json(
        { error: "Chapter ID does not match the data." },
        { status: 404 }
      );
    }

    await recordDirectTask({
      userId: session?.sub || "anonymous",
      userRole: session?.role || "child",
      taskType: "academic_module",
      taskName: `Class 7 Science: ${chapter.title || `Chapter ${chapterNumber}`}`,
      status: "success",
      metadata: { chapterId, class: 7, chapterNumber },
    }).catch(() => {});

    return NextResponse.json(chapter);
  } catch {
    await recordDirectTask({
      userId: session?.sub || "anonymous",
      userRole: session?.role || "child",
      taskType: "academic_module",
      taskName: `Class 7 Science Chapter ${chapterNumber}`,
      status: "failure",
      errorCategory: "READ_ERROR",
    }).catch(() => {});

    return NextResponse.json(
      { error: "Unable to read chapter data." },
      { status: 500 }
    );
  }
}
