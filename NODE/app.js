// app.js
const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

// Define a basic GET route (covered in more detail next)
app.get("/", (req, res) => {
  res.send("Hello World from Express!");
});

// 1. Configure Express to serve static files from the 'public' folder
app.use(express.static("public"));

// GET route to fetch users
app.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
  ]);
});

app.get("/users/:id", (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
  ];
  res.json(users.find((user) => user.id === userId) || {});
});

// 2. Update the profile route to serve the index.html file
app.get("/profile", (req, res) => {
  // Uses path.join to create an absolute path to the file
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
