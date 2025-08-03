export interface Note {
  id: number;
  title: string;
  tags: string[];
  date: string;
  content: string;
  isArchived: boolean;
}
