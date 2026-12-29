import { createClient } from '@libsql/client';

// Turso keys na hon to local file use hogi
const db = createClient({
  url: process.env.TURSO_DATABASE_URL || new URL('./app.db', import.meta.url).href,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

await db.execute(`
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

// Purani table me screenshot column jodo
const { rows: columns } = await db.execute('PRAGMA table_info(bugs)');
if (!columns.some((c) => c.name === 'screenshot')) {
  await db.execute('ALTER TABLE bugs ADD COLUMN screenshot TEXT');
}

export default db;