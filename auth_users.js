const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const books = require('./booksdb.js');
const { authenticatedUser } = require('./userStore.js');

// Login
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(404).json({ message: "Error logging in" });
  }
  if (authenticatedUser(username, password)) {
    const accessToken = jwt.sign({ data: password }, 'access', { expiresIn: 60 * 60 });
    req.session.authorization = { accessToken, username };
    return res.status(200).send("User successfully logged in");
  }
  return res.status(208).json({ message: "Invalid Login. Check username and password" });
});

// Add or update own review
router.put('/auth/review/:isbn', (req, res) => {
  if (!req.session.authorization) {
    return res.status(403).json({ message: "User not logged in" });
  }
  const isbn = req.params.isbn;
  const review = req.query.review || req.body.review;
  const username = req.session.authorization.username;
  if (!books[isbn]) {
    return res.status(404).json({ message: "Book not found" });
  }
  books[isbn].reviews[username] = review;
  return res.status(200).json({ message: "Review added/updated successfully" });
});

// Delete own review
router.delete('/auth/review/:isbn', (req, res) => {
  if (!req.session.authorization) {
    return res.status(403).json({ message: "User not logged in" });
  }
  const isbn = req.params.isbn;
  const username = req.session.authorization.username;
  if (books[isbn] && books[isbn].reviews[username]) {
    delete books[isbn].reviews[username];
    return res.status(200).json({ message: "Review deleted successfully" });
  }
  return res.status(404).json({ message: "Review not found or book not found" });
});

module.exports = router;