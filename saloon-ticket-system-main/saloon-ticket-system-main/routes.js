const express = require('express');
const db = require('./db');
const router = express.Router();

// Generate a unique ticket ID
const generateTicketId = () => {
  return 'TICKET-' + Math.random().toString(36).substr(2, 9).toUpperCase();
};

// Get all tickets
router.get('/tickets', (req, res) => {
  db.all('SELECT * FROM tickets', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Create a new ticket
router.post('/tickets', (req, res) => {
  const { services, total_amount } = req.body;
  const ticket_id = generateTicketId();

  db.run(
    'INSERT INTO tickets (ticket_id, services, total_amount) VALUES (?, ?, ?)',
    [ticket_id, JSON.stringify(services), total_amount],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ ticket_id, services, total_amount });
    }
  );
});

module.exports = router;