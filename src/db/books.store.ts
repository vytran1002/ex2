import type { Book } from "../models/books.model.js";
import { authors } from "./authors.store.js";

export const db = {
  nextId: 1,
  books: [] as Book[],
};

db.books.push(
  {
    id: db.nextId++,
    title: "NodeJS - Part 1",
    authorId: 1,
    author: authors.find(a => a.id === 1)!,
    description: "Learn NodeJS Basic Syntax",
    year: 2009,
  },
  {
    id: db.nextId++,
    title: "NodeJS - Part 2",
    authorId: 1,
    author: authors.find(a => a.id === 1)!,
    description: "Learn NodeJS Advanced Syntax",
    year: 2010,
  }
);
