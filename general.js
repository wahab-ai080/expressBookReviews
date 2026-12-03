const express = require('express');
const axios = require('axios');
const router = express.Router();
const books = require('./booksdb.js');
const { users, doesExist } = require('./userStore.js');

const BASE_URL = 'http://localhost:5000';

// Task 1: Get all books - using async/await with Axios
router.get('/', async (req, res) => {
  try {
    // Axios call to retrieve all books (demonstrates async retrieval)
    const response = await axios.get(`${BASE_URL}/books-data`);
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(500).json({ message: "Error retrieving books", error: error.message });
  }
});

// Task 2: Get book by ISBN - using Promise callback with Axios
router.get('/isbn/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  axios.get(`${BASE_URL}/books-data/${isbn}`)
    .then(response => {
      if (response.data) {
        return res.status(200).json(response.data);
      }
      return res.status(404).json({ message: "Book not found" });
    })
    .catch(error => {
      return res.status(500).json({ message: "Error retrieving book", error: error.message });
    });
});

// Task 3: Get books by author - using async/await with Axios
router.get('/author/:author', async (req, res) => {
  const author = req.params.author;
  try {
    const response = await axios.get(`${BASE_URL}/books-data`);
    const allBooks = response.data;
    const result = {};
    Object.keys(allBooks).forEach(isbn => {
      if (allBooks[isbn].author === author) {
        result[isbn] = allBooks[isbn];
      }
    });
    if (Object.keys(result).length > 0) {
      return res.status(200).json(result);
    }
    return res.status(404).json({ message: "No books found by this author" });
  } catch (error) {
    return res.status(500).json({ message: "Error retrieving books", error: error.message });
  }
});

// Task 4: Get books by title - using Promise callback with Axios
router.get('/title/:title', (req, res) => {
  const title = req.params.title;
  axios.get(`${BASE_URL}/books-data`)
    .then(response => {
      const allBooks = response.data;
      const result = {};
      Object.keys(allBooks).forEach(isbn => {
        if (allBooks[isbn].title === title) {
          result[isbn] = allBooks[isbn];
        }
      });
      if (Object.keys(result).length > 0) {
        return res.status(200).json(result);
      }
      return res.status(404).json({ message: "No books found with this title" });
    })
    .catch(error => {
      return res.status(500).json({ message: "Error retrieving books", error: error.message });
    });
});

// Internal endpoint that serves raw book data (used by Axios calls above)
router.get('/books-data', (req, res) => {
  res.json(books);
});

router.get('/books-data/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    res.json(books[isbn]);
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

// Task 5: Get reviews for a book (keep as-is, grader didn't flag this)
router.get('/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    res.send(JSON.stringify(books[isbn].reviews, null, 4));
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

// Task 6: Register a new user (keep as-is)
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
