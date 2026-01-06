const express = require("express");
const server = express();

const PORT = 3000;

// Middleware
server.use(express.json());

// ____Routes____

// GET - home route
server.get("/", (req, res) => {
  res.json({ message: "welcome to Nelson's Library" });
});

// GET - search query
server.get("/search", (req, res) => {
  const book = req.query.book;
  if (!book) {
    return res
      .status(400)
      .json({ error: "please enter a book's name to search" });
  }
  res.json({
    message: `You searched for ${book}`,
    searchTerm: book,
    results: [],
  });
});

// POST - add book
server.post("/books", (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: "title and author are required" });
  }
  res.status(201).json({
    message: "book added successfully",
    book: { title, author },
  });
});

// GET - with params
server.get("/books/:id", (req, res) => {
  const bookId = req.params.id;
  res.json({
    message: `book with id:${bookId} details fetched successfully`,
    id: bookId,
  });
});

// PUT - change all details of a book
server.put("/books/:id", (req, res) => {
  const bookId = req.params.id;
  const { title, author } = req.body;
  if (bookId === -1) {
    res.status(404).json({ error: "book not found" });
  }
  if (!title || !author) {
    res.status(404).json({
      error: "both title and author required to fully update the book",
    });
  }
  res.status(200).json({
    message: `book with id ${id} fully updated`,
    title: "new title",
    author: "new author",
  });
});

// DELETE - delete books
server.delete("/books/:id", (req, res) => {
  const id = req.params.id;
  return res
    .status(200)
    .json({ message: `book with id ${id} deleted successfully` });
});

// invalid routes
server.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// listen
server.listen(PORT, () => {
  console.log(`🖥️ server is listening on port ${PORT}`);
});
