
export type Level = 'elementary' | 'intermediate' | 'secondary';

export interface Grade {
  id: string;
  name: string;
  level: Level;
}

export interface Subject {
  id: string;
  gradeId: string;
  name: string;
  icon: string;
}

export interface Resource {
  id: string;
  subjectId: string;
  title: string;
  type: 'book' | 'solution' | 'exam';
  fileUrl: string;
  semester: 1 | 2 | 3;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
