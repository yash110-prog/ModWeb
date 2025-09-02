const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'mods.json');

app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(express.static(__dirname));

// Helpers
function readMods() {
  try {
    const text = fs.readFileSync(DATA_FILE, 'utf8');
    const data = JSON.parse(text || '[]');
    return Array.isArray(data) ? data : [];
  } catch (e) {
    return [];
  }
}

function writeMods(mods) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(mods, null, 2), 'utf8');
}

// API
app.get('/api/mods', (req, res) => {
  res.json(readMods());
});

app.post('/api/mods', (req, res) => {
  const mods = readMods();
  const incoming = req.body;
  const nextId = (mods.at(-1)?.id || 0) + 1;
  const newMod = { id: nextId, price: 0, gallery: [], ...incoming };
  mods.push(newMod);
  writeMods(mods);
  res.status(201).json(newMod);
});

app.put('/api/mods/:id', (req, res) => {
  const id = Number(req.params.id);
  const mods = readMods();
  const idx = mods.findIndex(m => m.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  mods[idx] = { ...mods[idx], ...req.body, id };
  writeMods(mods);
  res.json(mods[idx]);
});

app.delete('/api/mods/:id', (req, res) => {
  const id = Number(req.params.id);
  const mods = readMods();
  const next = mods.filter(m => m.id !== id);
  writeMods(next);
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});


