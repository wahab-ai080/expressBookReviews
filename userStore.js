const users = [];

const doesExist = (username) => users.some(u => u.username === username);

const authenticatedUser = (username, password) =>
  users.some(u => u.username === username && u.password === password);

module.exports = { users, doesExist, authenticatedUser };