import { connectDB } from "@/lib/mongodb";
import Child from "@/lib/models/Child";
import ClassModel from "@/lib/models/Class";

export type Grade = 5 | 6 | 7 | 8;
export const GRADES: Grade[] = [5, 6, 7, 8];

export const readGrade = (value: unknown): Grade | null => {
  const n = Number(value);
  return n === 5 || n === 6 || n === 7 || n === 8 ? n : null;
};

/**
 * The one class (5-8) a child may study: the class the teacher set on the
 * classroom the child is approved in. Null when the child is not in an
 * approved classroom yet, or the teacher has not set the classroom's class.
 */
export async function gradeForChild(childId: string): Promise<Grade | null> {
  await connectDB();
  const child = await Child.findOne({ childId }, { classId: 1, status: 1 }).lean();
  if (!child?.classId || child.status !== "approved") return null;
  const cls = await ClassModel.findById(child.classId, { grade: 1 }).lean().catch(() => null);
  return readGrade(cls?.grade);
}

/**
 * Which class a learning URL belongs to, or null for pages shared by all
 * classes (the learning home, games, stories...).
 */
export function gradeOfLearningPath(pathname: string, search: URLSearchParams): Grade | null {
  if (!pathname.startsWith("/child/learn/")) return null;
  const direct = pathname.match(/^\/child\/learn\/class([5-8])\//);
  if (direct) return readGrade(direct[1]);

  // Class 7 and 8 lessons: /child/learn/lesson/class7-science-chapter3?class=7
  const lesson = pathname.match(/^\/child\/learn\/lesson\/class([5-8])-/);
  if (lesson) return readGrade(lesson[1]);
  if (pathname.startsWith("/child/learn/lesson/")) return readGrade(search.get("class")) ?? 8;

  // Class 8 "chapter complete" page (served by the Class 8 learning service)
  if (pathname.startsWith("/child/learn/chapter-complete/")) return 8;

  // Subject and chapter lists: ?class=N (Class 8 when missing); Class 8 chapter pages: /subject/chapter/N
  if (pathname.startsWith("/child/learn/subject")) {
    if (/^\/child\/learn\/subject\/chapter\/\d+/.test(pathname)) return 8;
    return readGrade(search.get("class")) ?? 8;
  }
  return null;
}
