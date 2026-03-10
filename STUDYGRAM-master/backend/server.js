const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Initialize SQLite database
const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      fullName TEXT NOT NULL,
      contactNumber TEXT,
      gender TEXT,
      age TEXT,
      password TEXT NOT NULL,
      credits INTEGER DEFAULT 0,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
    }
});

// Endpoint: Sign up
app.post('/api/signup', (req, res) => {
    const { email, fullName, contactNumber, gender, age, password, credits } = req.body;

    if (!email || !fullName || !password) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const sql = `INSERT INTO users (email, fullName, contactNumber, gender, age, password, credits)
               VALUES (?, ?, ?, ?, ?, ?, ?)`;
    const params = [email, fullName, contactNumber, gender, age, password, credits || 100];

    db.run(sql, params, function (err) {
        if (err) {
            if (err.message.includes('UNIQUE constraint failed')) {
                return res.status(409).json({ error: 'Account with this email already exists' });
            }
            return res.status(500).json({ error: 'Database error', details: err.message });
        }

        // Fetch the newly created user without the password
        db.get(`SELECT id, email, fullName, contactNumber, gender, age, credits FROM users WHERE id = ?`, [this.lastID], (err, row) => {
            if (err) {
                return res.status(500).json({ error: 'Error fetching created user' });
            }
            res.status(201).json({ message: 'Account created successfully', user: row });
        });
    });
});

// Endpoint: Log in
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }

    const sql = `SELECT id, email, fullName, contactNumber, gender, age, password, credits FROM users WHERE email = ?`;

    db.get(sql, [email], (err, user) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        if (!user) {
            return res.status(404).json({ error: 'Account not found. Please sign up.' });
        }

        if (user.password !== password) {
            return res.status(401).json({ error: 'Incorrect password' });
        }

        // Don't send the password back to the client
        const { password: _, ...userWithoutPassword } = user;
        res.status(200).json({ message: 'Login successful', user: userWithoutPassword });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
