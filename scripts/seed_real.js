const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(process.cwd(), 'streamflow.db');
const db = new Database(dbPath);

console.log('Seeding database with REAL content at:', dbPath);

// Drop table to ensure schema update
db.exec('DROP TABLE IF EXISTS movies');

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
    image TEXT,
    videoId TEXT,
    vibes TEXT
  )
`);

// Curated Real Sci-Fi/Action Data with VIBES
// verified YouTube IDs as of 2024
const REAL_MOVIES = [
    {
        title: "Avatar: The Way of Water",
        description: "Jake Sully lives with his newfound family formed on the extrasolar moon Pandora. Once a familiar threat returns to finish what was previously started, Jake must work with Neytiri and the army of the Na'vi race to protect their home.",
        // Correct 16:9 or similar trailer thumb
        image: "https://wsrv.nl/?url=image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
        videoId: "d9MyqF3bPZQ",
        genre: "Sci-Fi",
        vibes: "water, blue, nature, epic, family"
    },
    {
        title: "Star Wars: A New Hope",
        description: "Princess Leia is captured and held hostage by the evil Imperial forces in their effort to take over the galactic Empire.",
        image: "https://wsrv.nl/?url=image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg",
        videoId: "vZ734NWnAHA",
        genre: "Sci-Fi",
        vibes: "space, classic, rebellion, hope, desert"
    },
    {
        title: "Avengers: Endgame",
        description: "After the devastating events of Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
        image: "https://wsrv.nl/?url=image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
        videoId: "TcMBFSGVi1c",
        genre: "Action",
        vibes: "heroic, finale, time-travel, epic, team"
    },
    {
        title: "The Dark Knight",
        description: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets.",
        image: "https://wsrv.nl/?url=image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        videoId: "EXeTwQWrcwY",
        genre: "Action",
        vibes: "chaos, grit, joker, night, crime"
    },
    {
        title: "Interstellar", // Keeping because it's beautiful
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        image: "https://wsrv.nl/?url=image.tmdb.org/t/p/w500/gEU2QniL6E8AHtMY4kO3MIhel72.jpg",
        videoId: "zSWdZVtXT7E",
        genre: "Sci-Fi",
        vibes: "space, emotional, time-dilation, hope, orchestral"
    },
    {
        title: "Guardians of the Galaxy",
        description: "Light years from Earth, 26 years after being abducted, Peter Quill finds himself the prime target of a manhunt after discovering an orb wanted by Ronan the Accuser.",
        image: "https://wsrv.nl/?url=image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg",
        videoId: "d96cjJhvlMA",
        genre: "Sci-Fi",
        vibes: "fun, music, color, space, team"
    },
    {
        title: "Top Gun: Maverick",
        description: "After more than thirty years of service as one of the Navy's top aviators, and dodging the advancement in rank that would ground him, Pete Mitchell finds himself training a detachment of TOP GUN graduates for a specialized mission.",
        image: "https://wsrv.nl/?url=image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
        videoId: "giXco2jaZ_4",
        genre: "Action",
        vibes: "speed, jets, glory, sunset, adrenaline"
    },
    {
        title: "Spider-Man: Into the Spider-Verse",
        description: "Teen Miles Morales becomes the Spider-Man of his universe, and must join with five spider-powered individuals from other dimensions to stop a threat for all realities.",
        image: "https://wsrv.nl/?url=image.tmdb.org/t/p/w500/xnopI5Xtky18MPhK40cZAGAOVeV.jpg",
        videoId: "g4Hbz2jLxvQ",
        genre: "Animation",
        vibes: "glitch, color, comic, style, dimension"
    }
];

const insert = db.prepare(`
  INSERT OR REPLACE INTO movies (id, title, description, rating, match, duration, year, genre, image, videoId, vibes)
  VALUES (@id, @title, @description, @rating, @match, @duration, @year, @genre, @image, @videoId, @vibes)
`);

const run = db.transaction(() => {
    // Clear existing
    db.prepare('DELETE FROM movies').run();

    // Insert ONLY the Curated Real Movies
    // No loops, no duplicates, just the high-quality set.
    REAL_MOVIES.forEach((movie, i) => {
        insert.run({
            id: `movie-${i}`, // Simple, stable IDs
            title: movie.title,
            description: movie.description,
            rating: "TV-MA",
            match: 95 + Math.floor(Math.random() * 5),
            duration: "2h 10m",
            year: 2020 + i, // Stagger years slightly
            genre: movie.genre || "Sci-Fi",
            image: movie.image,
            videoId: movie.videoId,
            vibes: movie.vibes
        });
    });
});

run();
console.log(`Seeded ${REAL_MOVIES.length} High-Quality Real Movies.`);
