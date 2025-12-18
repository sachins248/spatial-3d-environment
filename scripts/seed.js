const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dbPath = path.join(process.cwd(), 'streamflow.db');
const db = new Database(dbPath);

console.log('Seeding database at:', dbPath);

// Create table
db.exec(`
  CREATE TABLE IF NOT EXISTS movies (
    id TEXT PRIMARY KEY,
    title TEXT,
    description TEXT,
    rating REAL,
    match INTEGER,
    duration TEXT,
    year INTEGER,
    genre TEXT,
    image TEXT
  )
`);

// Mock Data
const BASE_TITLES = [
    "Cyberdyne Legacy", "Neon Horizon", "Artificial Soul", "The Circuit",
    "Data Storm", "Protocol 7", "Binary Sunset", "Void Walker",
    "System Shock", "Neural Network", "Mainframe Breach", "Glitch City",
    "Silicon Dreams", "Digital Ghosts", "Proxy Server", "Firewall Down"
];

const GENRES = ["Sci-Fi", "Action", "Cyberpunk", "Thriller", "Drama"];

const insert = db.prepare(`
  INSERT OR REPLACE INTO movies (id, title, description, rating, match, duration, year, genre, image)
  VALUES (@id, @title, @description, @rating, @match, @duration, @year, @genre, @image)
`);

const run = db.transaction(() => {
    for (let i = 0; i < 150; i++) {
        const title = BASE_TITLES[i % BASE_TITLES.length] + (i > 15 ? ` ${Math.floor(i / 16) + 1}` : "");
        insert.run({
            id: `mv-${i}`,
            title,
            description: `A futuristic tale of ${title} where technology meets destiny.`,
            rating: (Math.random() * 2 + 8).toFixed(1),
            match: Math.floor(Math.random() * 20 + 80),
            duration: `${Math.floor(Math.random() * 2 + 1)}h ${Math.floor(Math.random() * 59)}m`,
            year: 2020 + Math.floor(Math.random() * 30),
            genre: GENRES[i % GENRES.length],
            // Fallback to hero.png since we have quota limits on generation
            image: "/images/hero.png"
        });
    }
});

run();
console.log('Database seeded successfully!');
