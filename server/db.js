import Database from 'better-sqlite3';
import { fileURLToPath } from 'node:url';

// The database file is created automatically inside the server folder
const db = new Database(fileURLToPath(new URL('./app.db', import.meta.url)));

db.exec(`
  CREATE TABLE IF NOT EXISTS bugs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    project TEXT NOT NULL,
    description TEXT NOT NULL,
    priority TEXT NOT NULL DEFAULT 'Medium',
    severity TEXT NOT NULL DEFAULT 'Minor',
    status TEXT NOT NULL DEFAULT 'Open',
    assignedTo TEXT,
    environment TEXT,
    stepsToReproduce TEXT,
    expectedResult TEXT,
    actualResult TEXT,
    createdAt TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);

export default db;