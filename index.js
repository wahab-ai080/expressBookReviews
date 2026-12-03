const express = require('express');
const session = require('express-session');
const jwt = require('jsonwebtoken');
const app = express();

app.use(express.json());
app.use(session({ secret: "fingerprint", resave: true, saveUninitialized: true }));

// Public routes
const general = require('./router/general.js');
app.use('/', general);

// Auth middleware — MUST come before auth_users is mounted
app.use("/customer/auth", function auth(req, res, next) {
  if (req.session.authorization) {
    const token = req.session.authorization['accessToken'];
    jwt.verify(token, "access", (err, user) => {
      if (!err) {
        req.user = user;
        next();
      } else {
        return res.status(403).json({ message: "User not authenticated" });
      }
    });
  } else {
    return res.status(403).json({ message: "User not logged in" });
  }
});

// Auth routes (login public, review routes gated above)
const auth_users = require('./router/auth_users.js');
app.use('/customer', auth_users);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));