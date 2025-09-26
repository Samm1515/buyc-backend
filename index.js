const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Smarth015*', 
  database: 'buyc_db'
});


db.connect(err => {
  if (err) {
    console.error('Database connection failed:', err.stack);
    return;
  }
  console.log('Connected to MySQL database ✅');
});


app.get('/api/oem-models/count', (req, res) => {
  const query = 'SELECT COUNT(*) AS count FROM OEM_Specs';
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ count: results[0].count });
  });
});


app.get('/api/oem-models/search', (req, res) => {
  const { manufacturer = 'Honda', model = 'City', year = 2015 } = req.query;

  const query = `SELECT * FROM OEM_Specs WHERE manufacturer = ? AND model = ? AND year = ?`;
  db.query(query, [manufacturer, model, year], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});


const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
