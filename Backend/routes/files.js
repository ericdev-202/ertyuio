const express = require('express');
const router = express.Router();
const db = require('./db'); // adjust path to your MySQL connection

// Get unread file count
router.get('/unread-count', (req, res) => {
  db.query('SELECT COUNT(*) AS count FROM process WHERE is_read = FALSE', (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ count: result[0].count });
  });
});

// Get latest 5 files (regardless of read status)
router.get('/latest', (req, res) => {
  db.query('SELECT id, search AS file_name, created_at FROM process ORDER BY created_at DESC LIMIT 5', (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result);
  });
});

// Mark all files as read
router.put('/mark-as-read', (req, res) => {
  db.query('UPDATE process SET is_read = TRUE WHERE is_read = FALSE', (err) => {
    if (err) return res.status(500).json({ error: err });
    res.sendStatus(200);
  });
});

module.exports = router;
