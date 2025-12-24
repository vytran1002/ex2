import { Router } from "express";
import updateBook, { createBook, deleteBook, getAllBooks, getBookById, } from "../services/books.service.js";
export const booksRouter = Router();
booksRouter.get("/books", getAllBooks);
booksRouter.post("/books", createBook);
booksRouter.get("/books/:bookId", getBookById);
booksRouter.put("/books/:id", updateBook);
booksRouter.delete("/books/:id", deleteBook);
//# sourceMappingURL=books.controller.js.map