const express = require("express");
const dbLoader = require("better-sqlite3");

const app = express();
const db = dbLoader("database.db");

app.use(express.json());

db.prepare(`
    CREATE TABLE IF NOT EXISTS items (
        id INTEGER PRIMARY KEY,
        name TEXT,
        description TEXT
    )
`).run();

// GET all items
app.get("/api/items", (req, res) => {
    const items = db.prepare("SELECT * FROM items").all();
    res.json(items);
});

// GET one item
app.get("/api/items/:id", (req, res) => {
    const item = db
        .prepare("SELECT * FROM items WHERE id = ?")
        .get(req.params.id);

    res.json(item);
});

// POST create item
app.post("/api/items", (req, res) => {
    db.prepare(
        "INSERT INTO items (name, description) VALUES (?, ?)"
    ).run(req.body.name, req.body.description);

    res.json({ message: "Item created" });
});

// PUT update item
app.put("/api/items/:id", (req, res) => {
    db.prepare(
        "UPDATE items SET name = ?, description = ? WHERE id = ?"
    ).run(req.body.name, req.body.description, req.params.id);

    res.json({ message: "Item updated" });
});

// DELETE item
app.delete("/api/items/:id", (req, res) => {
    db.prepare(
        "DELETE FROM items WHERE id = ?"
    ).run(req.params.id);

    res.json({ message: "Item deleted" });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});