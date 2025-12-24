import { authors } from "../db/authors.store.js";
import type { Author } from "../models/authors.model.js";

export const authorService = {
  getAll: () => authors,

  getById: (id: number) => authors.find(a => a.id === id),

  create: (data: Author) => {
    // Validation: birthYear < năm hiện tại [cite: 24]
    if (data.birthYear >= new Date().getFullYear()) {
      throw new Error("Birth year must be less than current year");
    }
    authors.push(data);
    return data;
  },

  update: (id: number, data: Partial<Author>) => {
    const index = authors.findIndex(a => a.id === id);
    if (index === -1) return null;
    
    if (data.birthYear && data.birthYear >= new Date().getFullYear()) {
      throw new Error("Invalid birth year");
    }
    
    authors[index] = { ...authors[index], ...data } as Author;
    return authors[index];
  },

  delete: (id: number) => {
    const index = authors.findIndex(a => a.id === id);
    if (index !== -1) {
      authors.splice(index, 1);
      return true;
    }
    return false;
  }
};