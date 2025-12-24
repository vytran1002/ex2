import type { Author } from "./authors.model.js";

export interface Book {
  authorId: number;
  id: number;
  title: string;
  author: Author;
  description: string;
  year: number;
}
