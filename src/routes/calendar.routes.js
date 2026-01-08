const express = require('express');
const router = express.Router();

// Mocking calendar config/locked dates since they are currently in localStorage
// We might want to move them to MongoDB later
router.get('/config', (req, res) => {
    res.json({
        closedDays: [0, 1], // Sunday, Monday
        makeupStyles: [],
        timeSlots: []
    });
});

module.exports = router;
