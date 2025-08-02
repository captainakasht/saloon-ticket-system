const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./saloon.db');

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS tickets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ticket_id TEXT NOT NULL,
      services TEXT NOT NULL,
      total_amount INTEGER NOT NULL
    )
  `);
});

module.exports = db;