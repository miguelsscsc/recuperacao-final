import sqlite3 from "sqlite3";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const databasePath = join(__dirname, "..", "tarefas.db");

sqlite3.verbose();

export const db = new sqlite3.Database(databasePath);

export function initializeDatabase() {
  db.run(`
    CREATE TABLE IF NOT EXISTS tarefas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      criada_em DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
}
