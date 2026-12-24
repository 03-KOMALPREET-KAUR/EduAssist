export type ContentType =
  | "concept"
  | "visual"
  | "activity"
  | "table"
  | "question";

export interface LearningSection {
  id: string;
  title: string;
  contentType: ContentType;
}

export interface LearningChapter {
  id: string;
  class: number;
  subject: string;
  chapterNumber: number;
  title: string;

  source: {
    book: string;
    type: string;
  };

  sections: LearningSection[];

  quiz: {
    enabled: boolean;
    questionCount: number;
    generationMode: string;
  };
}