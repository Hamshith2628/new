var express = require('express');
var app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Role-Based Middleware
function checkRole(role) {
  return (req, res, next) => {
    if (req.query.role === role) {
      next();
    } else {
      res.status(403).send("Access Denied");
    }
  };
}

// Home Route
app.get("/", (req, res) => {
  res.send("Welcome to Home Page");
});

// Admin Route
app.get("/admin", checkRole("admin"), (req, res) => {
  res.send("Welcome Admin");
});

// User Route
app.get("/user", checkRole("user"), (req, res) => {
  res.send("Welcome User");
});

module.exports = app;

//http://localhost:3000/	                Welcome to Home Page
//http://localhost:3000/admin?role=admin	Welcome Admin
//http://localhost:3000/admin?role=user	  Access Denied
//http://localhost:3000/user?role=user	  Welcome User
//http://localhost:3000/user?role=admin	  Access Denied
