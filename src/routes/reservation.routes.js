const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/reservation.controller');

const authMiddleware = require('../middleware/auth.middleware');

// GET all reservations
router.get('/', reservationController.getAllReservations);

// GET my reservations
router.get('/my', authMiddleware, reservationController.getMyReservations);

// GET availability (public/protected)
router.get('/availability', authMiddleware, reservationController.getAvailability);

// POST a new reservation
router.post('/', reservationController.createReservation);

// PUT update status
router.put('/:id/status', reservationController.updateReservationStatus);

// PUT update entire reservation
router.put('/:id', reservationController.updateReservation);

// DELETE a reservation
router.delete('/:id', reservationController.deleteReservation);

module.exports = router;
