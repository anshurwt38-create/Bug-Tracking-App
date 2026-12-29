import { fileURLToPath } from 'node:url';
import express from 'express';
import db from './db.js';

const app = express();
app.use(express.json({ limit: '2mb' }));

const STATUSES = ['Open', 'In Progress', 'Testing', 'Resolved'];

// Database row -> the shape your React pages already use
const toBug = ({ screenshot, ...row }) => ({
  ...row,
  hasScreenshot: Boolean(screenshot || row.hasScreenshot),
  id: `BUG-${100 + row.id}`,
  assigned: row.assignedTo || 'Unassigned',
  date: new Date(row.createdAt.replace(' ', 'T') + 'Z').toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
  }),
});

// "BUG-101" -> 1
const toRowId = (bugId) => Number(bugId.replace('BUG-', '')) - 100;
const findRow = async (id) =>
  (await db.execute({ sql: 'SELECT * FROM bugs WHERE id = ?', args: [id] })).rows[0];

app.get('/api/bugs', async (req, res) => {
  const { rows } = await db.execute(`
    SELECT id, title, project, description, priority, severity, status, assignedTo,
      environment, stepsToReproduce, expectedResult, actualResult, createdAt,
      screenshot IS NOT NULL AND screenshot != '' AS hasScreenshot
    FROM bugs ORDER BY id DESC`);
  res.json(rows.map(toBug));
});

app.get('/api/bugs/:id', async (req, res) => {
  const row = await findRow(toRowId(req.params.id));
  if (!row) return res.status(404).json({ error: 'Bug not found' });
  res.json({ ...toBug(row), screenshot: row.screenshot });
});

app.post('/api/bugs', async (req, res) => {
  const body = req.body ?? {};
  if (!body.title?.trim() || !body.project || !body.description?.trim()) {
    return res.status(400).json({ error: 'Title, project and description are required' });
  }

  const screenshot = body.screenshot || '';
  if (screenshot && !screenshot.startsWith('data:image/')) {
    return res.status(400).json({ error: 'Screenshot must be an image' });
  }

  const result = await db.execute({ sql: `
    INSERT INTO bugs (title, project, description, priority, severity,
      assignedTo, environment, stepsToReproduce, expectedResult, actualResult, screenshot)
    VALUES (@title, @project, @description, @priority, @severity,
      @assignedTo, @environment, @stepsToReproduce, @expectedResult, @actualResult, @screenshot)
  `, args: {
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
    screenshot,
  } });

  res.status(201).json(toBug(await findRow(Number(result.lastInsertRowid))));
});

app.patch('/api/bugs/:id', async (req, res) => {
  const { status } = req.body ?? {};
  if (!STATUSES.includes(status)) return res.status(400).json({ error: 'Invalid status' });

  const id = toRowId(req.params.id);
  const result = await db.execute({ sql: 'UPDATE bugs SET status = ? WHERE id = ?', args: [status, id] });
  if (!result.rowsAffected) return res.status(404).json({ error: 'Bug not found' });
  res.json(toBug(await findRow(id)));
});

app.delete('/api/bugs/:id', async (req, res) => {
  const result = await db.execute({ sql: 'DELETE FROM bugs WHERE id = ?', args: [toRowId(req.params.id)] });
  if (!result.rowsAffected) return res.status(404).json({ error: 'Bug not found' });
  res.status(204).end();
});


const dist = fileURLToPath(new URL('../dist', import.meta.url));
app.use(express.static(dist));
app.get('/{*splat}', (req, res) => res.sendFile('index.html', { root: dist }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Running on port ${PORT}`));