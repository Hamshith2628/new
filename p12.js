const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
const JWT_SECRET = 'myJWTSecretKey';

app.use(express.json());

// Login Route - Generate JWT Token
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (username === 'student' && password === '1234') {
        const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });

        res.json({ message: 'Login Successful', token });
    } else {
        res.status(401).send('Invalid Username or Password');
    }
});

// Middleware - Verify JWT Token
function verifyToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token)
        return res.status(401).send('Access Denied. Token Missing');

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err)
            return res.status(403).send('Invalid or Expired Token');

        req.user = decoded;
        next();
    });
}

// Protected Profile Route
app.get('/profile', verifyToken, (req, res) => {
    res.send('Welcome ' + req.user.username);
});

module.exports = app;
