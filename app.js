// app.js

const express = require('express');
const app = express();
const port = 3000;

// Sample games data
const games = [
    { id: 1, name: 'Game1', description: 'Description for Game1' },
    { id: 2, name: 'Game2', description: 'Description for Game2' },
    { id: 3, name: 'Game3', description: 'Description for Game3' },
];

// Middleware for parsing JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Display all games
app.get('/games', (req, res) => {
    res.json(games);
});

// Search for a game by name
app.get('/games/search', (req, res) => {
    const { query } = req;
    const filteredGames = games.filter(game => game.name.toLowerCase().includes(query.name.toLowerCase()));
    res.json(filteredGames);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});