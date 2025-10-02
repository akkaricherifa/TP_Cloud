// index.js
const express = require("express");
const app = express();

// ⚠️ Pour Azure, toujours utiliser process.env.PORT
const PORT = process.env.PORT || 3000;

app.use(express.json());

// --- Données en mémoire ---
let users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];

let nextId = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;

/**
 * ROUTES CRUD
 */

// Healthcheck
app.get("/health", (_req, res) => res.json({ status: "ok" }));

// Liste
app.get("/users", (_req, res) => {
  res.json(users);
});

// Détail
app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ message: "ID invalide" });

  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });

  res.json(user);
});

// Création
app.post("/users", (req, res) => {
  const { name } = req.body || {};
  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({ message: "Le champ 'name' est requis" });
  }

  const newUser = { id: nextId++, name: name.trim() };
  users.push(newUser);
  res.status(201).json(newUser);
});

// Mise à jour
app.put("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ message: "ID invalide" });

  const { name } = req.body || {};
  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({ message: "Le champ 'name' est requis" });
  }

  const idx = users.findIndex(u => u.id === id);
  if (idx === -1) return res.status(404).json({ message: "Utilisateur non trouvé" });

  users[idx] = { ...users[idx], name: name.trim() };
  res.json(users[idx]);
});

// Suppression
app.delete("/users/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ message: "ID invalide" });

  const before = users.length;
  users = users.filter(u => u.id !== id);

  if (users.length === before) {
    return res.status(404).json({ message: "Utilisateur non trouvé" });
  }
  res.json({ message: "Utilisateur supprimé" });
});

/**
 * Lancement du serveur
 */
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});
