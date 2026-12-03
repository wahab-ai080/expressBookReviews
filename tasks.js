const axios = require('axios');
const BASE = 'http://localhost:5000';

// Task 10: Get all books — using Async/Await
async function getAllBooks() {
  try {
    const res = await axios.get(`${BASE}/`);
    console.log('=== All Books ===');
    console.log(JSON.stringify(res.data, null, 2));
  } catch (err) {
    console.error('Error fetching books:', err.message);
  }
}

// Task 11: Get book by ISBN — using Promise
function getBookByISBN(isbn) {
  return axios.get(`${BASE}/isbn/${isbn}`)
    .then(res => {
      console.log(`=== Book ISBN ${isbn} ===`);
      console.log(JSON.stringify(res.data, null, 2));
    })
    .catch(err => console.error('Error:', err.message));
}

// Task 12: Get books by author — using Promise
function getBooksByAuthor(author) {
  return axios.get(`${BASE}/author/${encodeURIComponent(author)}`)
    .then(res => {
      console.log(`=== Books by ${author} ===`);
      console.log(JSON.stringify(res.data, null, 2));
    })
    .catch(err => console.error('Error:', err.message));
}

// Task 13: Get books by title — using Promise
function getBooksByTitle(title) {
  return axios.get(`${BASE}/title/${encodeURIComponent(title)}`)
    .then(res => {
      console.log(`=== Books titled "${title}" ===`);
      console.log(JSON.stringify(res.data, null, 2));
    })
    .catch(err => console.error('Error:', err.message));
}

// Run all tasks sequentially
(async () => {
  await getAllBooks();
  await getBookByISBN(1);
  await getBooksByAuthor('Chinua Achebe');
  await getBooksByTitle('Fairy tales');
})();