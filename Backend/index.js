
const express = require('express'); // Imports the express module
const app = express(); // Creates an express application
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World! This is my backend.'); // Defines a route for the homepage
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`); // Starts the server and listens for requests
});

