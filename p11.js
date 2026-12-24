var express = require('express');
const session = require('express-session');

var app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Session Configuration
app.use(session({ secret: 'mySecretKey', resave: false, saveUninitialized: true })); 

// Login Route
app.get('/login', (req, res)=>{ 
  req.session.username = 'student'; 
  res.send('Login Successful. Session Created');
}); 

// Home Route – Visit Counter
app.get('/profile', (req, res) => { 
  if (req.session.username) { 
    res.send('Welcome ' + req.session.username); 
  } else { 
    res.send('Please Login First'); 
  } 
}); 
// Logout Route
app.get('/logout', (req, res) => { 
  req.session.destroy(function(err) { 
    if (err) { 
      return res.send('Error in Logout'); 
    } 
    res.send('Logout Successful. Session Destroyed'); 
  }); 
}); 

module.exports = app;
