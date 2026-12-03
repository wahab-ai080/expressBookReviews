const express = require('express');
const router = express.Router();
const books = require('./booksdb.js');
const { users, doesExist } = require('./userStore.js');

// Task 1: Get all books
router.get('/', (req, res) => {
  res.send(JSON.stringify(books, null, 4));
});

// Task 2: Get book by ISBN
router.get('/isbn/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    res.send(JSON.stringify(books[isbn], null, 4));
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

// Task 3: Get books by author
router.get('/author/:author', (req, res) => {
  const author = req.params.author;
  const result = {};
  Object.keys(books).forEach(isbn => {
    if (books[isbn].author === author) result[isbn] = books[isbn];
  });
  res.send(JSON.stringify(result, null, 4));
});

// Task 4: Get books by title
router.get('/title/:title', (req, res) => {
  const title = req.params.title;
  const result = {};
  Object.keys(books).forEach(isbn => {
    if (books[isbn].title === title) result[isbn] = books[isbn];
  });
  res.send(JSON.stringify(result, null, 4));
});

// Task 5: Get reviews for a book
router.get('/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    res.send(JSON.stringify(books[isbn].reviews, null, 4));
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

// Task 6: Register a new user
router.post('/register', (req, res) => {
  const { username, password } = req.body;
  if (username && password) {
    if (!doesExist(username)) {
      users.push({ username, password });
      return res.status(200).json({ message: "User successfully registered. Now you can login" });
    } else {
      return res.status(404).json({ message: "User already exists!" });
    }
  }
  return res.status(404).json({ message: "Unable to register user." });
});

module.exports = router;