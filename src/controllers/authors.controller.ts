import { Router } from "express";
import { authorService } from "../services/authors.service.js";

export const authorsRouter = Router();

authorsRouter.get("/authors", (req, res) => {
  res.json(authorService.getAll());
});

authorsRouter.get("/authors/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id) || id <= 0) return res.status(400).json({ message: "ID must be integer > 0" });

  const author = authorService.getById(id);
  if (!author) return res.status(404).json({ message: "Author not found" }); // [cite: 21]
  res.json(author);
});

authorsRouter.post("/authors", (req, res) => {
  try {
    const newAuthor = authorService.create(req.body);
    res.status(201).json(newAuthor);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});


authorsRouter.patch("/authors/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const updated = authorService.update(id, req.body);
  if (!updated) return res.status(404).json({ message: "Author not found" });
  res.json(updated);
});

authorsRouter.delete("/authors/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const success = authorService.delete(id);
  if (success) return res.sendStatus(204);
  res.status(404).json({ message: "Author not found" });
});