import { fileURLToPath } from 'node:url';
import express from 'express';
import db from './db.js';

const app = express();
app.use(express.json());

const STATUSES = ['Open', 'In Progress', 'Testing', 'Resolved'];

// Database row -> the shape your React pages already use
const toBug = (row) => ({
  ...row,
  id: `BUG-${100 + row.id}`,
  assigned: row.assignedTo || 'Unassigned',
  date: new Date(row.createdAt.replace(' ', 'T') + 'Z').toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
  }),
});

// "BUG-101" -> 1
const toRowId = (bugId) => Number(bugId.replace('BUG-', '')) - 100;
const findRow = (id) => db.prepare('SELECT * FROM bugs WHERE id = ?').get(id);

app.get('/api/bugs', (req, res) => {
  const rows = db.prepare('SELECT * FROM bugs ORDER BY id DESC').all();
  res.json(rows.map(toBug));
});

app.get('/api/bugs/:id', (req, res) => {
  const row = findRow(toRowId(req.params.id));
  if (!row) return res.status(404).json({ error: 'Bug not found' });
  res.json(toBug(row));
});

app.post('/api/bugs', (req, res) => {
  const body = req.body ?? {};
  if (!body.title?.trim() || !body.project || !body.description?.trim()) {
    return res.status(400).json({ error: 'Title, project and description are required' });
  }

  const result = db.prepare(`
    INSERT INTO bugs (title, project, description, priority, severity,
      assignedTo, environment, stepsToReproduce, expectedResult, actualResult)
    VALUES (@title, @project, @description, @priority, @severity,
      @assignedTo, @environment, @stepsToReproduce, @expectedResult, @actualResult)
  `).run({
    title: body.title.trim(),
    project: body.project,
    description: body.description,
    priority: body.priority || 'Medium',
    severity: body.severity || 'Minor',
    assignedTo: body.assignedTo || '',
    environment: body.environment || '',
    stepsToReproduce: body.stepsToReproduce || '',
    expectedResult: body.expectedResult || '',
    actualResult: body.actualResult || '',
  });

  res.status(201).json(toBug(findRow(result.lastInsertRowid)));
});

app.patch('/api/bugs/:id', (req, res) => {
  const { status } = req.body ?? {};
  if (!STATUSES.includes(status)) return res.status(400).json({ error: 'Invalid status' });

  const id = toRowId(req.params.id);
  const result = db.prepare('UPDATE bugs SET status = ? WHERE id = ?').run(status, id);
  if (!result.changes) return res.status(404).json({ error: 'Bug not found' });
  res.json(toBug(findRow(id)));
});

app.delete('/api/bugs/:id', (req, res) => {
  const result = db.prepare('DELETE FROM bugs WHERE id = ?').run(toRowId(req.params.id));
  if (!result.changes) return res.status(404).json({ error: 'Bug not found' });
  res.status(204).end();
});


const dist = fileURLToPath(new URL('../dist', import.meta.url));
app.use(express.static(dist));
app.get('/{*splat}', (req, res) => res.sendFile('index.html', { root: dist }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Running on port ${PORT}`));