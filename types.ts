
export interface Book {
  name: string;
  chapters: number;
  category: string;
  testament: 'VT' | 'NT';
}

export interface Verse {
  bookname: string;
  chapter: string;
  verse: string;
  text: string;
  reference: string;
}

export interface ChapterContent {
  bookname: string;
  chapter: number;
  verses: Verse[];
}
