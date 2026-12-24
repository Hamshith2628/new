var express = require('express');
var passport = require('passport');

var app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(passport.initialize());

// Custom Local Authentication Strategy
const strategy = {
  name: "local",

  authenticate(req) {
    const { user, password } = req.body;

    if (!password || !user) {
      return this.fail(400);
    }

    if (user === "student" && password === "12345") {
      return this.success({ username: user });
    }

    return this.fail(401);
  }
};

passport.use(strategy);

// Login Route
app.post("/login", passport.authenticate("local", {
  session: false
}), (req, res) => {
  res.status(200).send("Login Successful! Welcome Student.");
});

module.exports = app;
