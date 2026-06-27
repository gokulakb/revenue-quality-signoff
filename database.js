const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const dbPath = path.join(__dirname, 'quality.db');
let dbInstance = null;

// Create a single shared SQLite connection for the app.
function connectDb() {
  if (!dbInstance) {
    dbInstance = new sqlite3.Database(dbPath, (error) => {
      if (error) {
        console.error('Database connection failed', error);
      }
    });
  }
  return dbInstance;
}

// Initialize the schema and seed sample metrics if the database is empty.
function initializeDatabase() {
  return new Promise((resolve, reject) => {
    const db = connectDb();

    db.serialize(() => {
      db.run(`
        CREATE TABLE IF NOT EXISTS quality_metrics (
          id INTEGER PRIMARY KEY,
          model TEXT,
          precision REAL,
          recall REAL,
          false_positive_rate REAL,
          accuracy REAL,
          status TEXT,
          created_at DATETIME
        )
      `, (error) => {
        if (error) {
          reject(error);
          return;
        }

        db.get('SELECT COUNT(*) AS count FROM quality_metrics', (countError, row) => {
          if (countError) {
            reject(countError);
            return;
          }

          if (row.count === 0) {
            seedDatabase(db, resolve, reject);
          } else {
            resolve();
          }
        });
      });
    });
  });
}

function seedDatabase(db, resolve, reject) {
  const baseline = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'baseline.json'), 'utf8'));
  const monetized = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'monetized.json'), 'utf8'));
  const createdAt = new Date().toISOString();

  const records = [
    { ...baseline, created_at: createdAt },
    { ...monetized, created_at: createdAt }
  ];

  db.run('BEGIN');
  records.forEach((record) => {
    db.run(
      `INSERT INTO quality_metrics (model, precision, recall, false_positive_rate, accuracy, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)` ,
      [record.model, record.precision, record.recall, record.false_positive_rate, record.accuracy, record.status, record.created_at],
      (insertError) => {
        if (insertError) {
          db.run('ROLLBACK');
          reject(insertError);
        }
      }
    );
  });

  db.run('COMMIT', (commitError) => {
    if (commitError) {
      reject(commitError);
      return;
    }
    resolve();
  });
}

// Close the database connection during shutdown.
function closeDatabase() {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}

module.exports = {
  connectDb,
  initializeDatabase,
  closeDatabase
};
