const express = require('express');

const mysql = require('mysql');

const path = require('path');

const app = express();

const port = 3000;



app.use(express.json());



const connection = mysql.createConnection({

host: 'localhost',

user: 'root',

password: '',

database: 'puconnect_db'

});



connection.connect(error => {

if (error) {

 console.error('Error connecting to the database: ' + error.stack);

 return;

}

console.log('Connected to MySQL database with ID ' + connection.threadId);

});



// Serve the main landing page at the root URL

app.get('/', (req, res) => {

res.sendFile(path.join(__dirname, 'home', 'landing-page.html'));

});



// Serve other static files

app.use(express.static(path.join(__dirname, 'home')));

app.use('/login', express.static(path.join(__dirname, 'login')));

app.use('/signUp', express.static(path.join(__dirname, 'signUp')));

app.use('/firebase', express.static(path.join(__dirname, 'firebase')));

app.use('/profile', express.static(path.join(__dirname, 'profile')));

app.use('/departments', express.static(path.join(__dirname, 'departments')));

app.use('/announcements', express.static(path.join(__dirname, 'announcements')));

app.use(express.static(__dirname)); // Serve files from root directory



// API endpoint to create a new post

app.post('/api/posts', (req, res) => {

const { author_email, content, image_url } = req.body;

const sql = 'INSERT INTO posts (author_email, content, image_url) VALUES (?, ?, ?)';

connection.query(sql, [author_email, content, image_url], (error, results) => {

 if (error) {

 console.error('Error inserting post: ' + error.message);

 return res.status(500).json({ error: 'Database error: ' + error.message });

 }

 console.log('Post created with ID: ' + results.insertId);

 res.status(201).json({ id: results.insertId, message: 'Post created successfully.' });

});

});



// API endpoint to get all posts

app.get('/api/posts', (req, res) => {

const sql = 'SELECT * FROM posts ORDER BY created_at DESC';

connection.query(sql, (error, results) => {

 if (error) {

 console.error('Error fetching posts: ' + error.message);

 return res.status(500).json({ error: 'Database error: ' + error.message });

 }

 res.json(results);

});

});



// API endpoint to create a new comment

app.post('/api/comments', (req, res) => {

const { post_id, author_email, content } = req.body;

const sql = 'INSERT INTO comments (post_id, author_email, content) VALUES (?, ?, ?)';

connection.query(sql, [post_id, author_email, content], (error, results) => {

 if (error) {

 console.error('Error inserting comment: ' + error.message);

 return res.status(500).json({ error: 'Database error: ' + error.message });

 }

 res.status(201).json({ id: results.insertId, message: 'Comment created successfully.' });

});

});



// API endpoint to get comments for a post

app.get('/api/comments/:id', (req, res) => {

const postId = req.params.id;

const sql = 'SELECT * FROM comments WHERE post_id = ? ORDER BY created_at ASC';

connection.query(sql, [postId], (error, results) => {

 if (error) {

 console.error('Error fetching comments: ' + error.message);

 return res.status(500).json({ error: 'Database error: ' + error.message });

 }

 res.json(results);

});

});



// API endpoint to get a unique list of departments

app.get('/api/departments', (req, res) => {

 const sql = 'SELECT DISTINCT department FROM users WHERE department IS NOT NULL';

 connection.query(sql, (error, results) => {

  if (error) {

   console.error('Error fetching departments: ' + error.message);

   return res.status(500).json({ error: 'Failed to fetch departments.' });

  }

  res.json(results);

 });

});



// NEW: API endpoint to get all announcements

app.get('/api/announcements', (req, res) => {

 const sql = 'SELECT * FROM announcements ORDER BY created_at DESC';

 connection.query(sql, (error, results) => {

  if (error) {

   console.error('Error fetching announcements: ' + error.message);

   return res.status(500).json({ error: 'Failed to fetch announcements.' });

  }

  res.json(results);

 });

});





app.listen(port, () => {

 console.log(`Server listening at http://localhost:${port}`);

});