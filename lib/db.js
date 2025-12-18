import Database from 'better-sqlite3';
import path from 'path';

// Singleton pattern for DB connection in dev mode
let db;

if (!global.db) {
    const dbPath = path.join(process.cwd(), 'streamflow.db');
    global.db = new Database(dbPath);
    global.db.pragma('journal_mode = WAL');
}
db = global.db;

export async function getMovies({ page = 1, limit = 20, query = "" } = {}) {
    // Simulate network latency
    await new Promise(resolve => setTimeout(resolve, 800));

    const offset = (page - 1) * limit;

    let movies;
    let total;

    if (query) {
        const search = `%${query}%`;
        const stmt = db.prepare('SELECT * FROM movies WHERE title LIKE ? OR genre LIKE ? LIMIT ? OFFSET ?');
        movies = stmt.all(search, search, limit, offset);

        const countStmt = db.prepare('SELECT COUNT(*) as count FROM movies WHERE title LIKE ? OR genre LIKE ?');
        total = countStmt.get(search, search).count;
    } else {
        const stmt = db.prepare('SELECT * FROM movies LIMIT ? OFFSET ?');
        movies = stmt.all(limit, offset);

        const countStmt = db.prepare('SELECT COUNT(*) as count FROM movies');
        total = countStmt.get().count;
    }

    return {
        data: movies,
        total: total,
        hasMore: (offset + limit) < total
    };
}

export async function getMovieById(id) {
    const stmt = db.prepare('SELECT * FROM movies WHERE id = ?');
    return stmt.get(id);
}
