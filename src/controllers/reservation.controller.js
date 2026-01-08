const Reservation = require('../models/reservation.model');

// Get all reservations
exports.getAllReservations = async (req, res) => {
    try {
        const reservations = await Reservation.find().sort({ date: 1 });
        res.json(reservations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get reservations for logged in user
exports.getMyReservations = async (req, res) => {
    try {
        const reservations = await Reservation.find({ clientId: req.user.id }).sort({ date: -1 });
        res.json(reservations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a new reservation
exports.createReservation = async (req, res) => {
    try {
        const newReservation = new Reservation(req.body);
        const savedReservation = await newReservation.save();
        res.status(201).json(savedReservation);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update reservation status
exports.updateReservationStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const updatedReservation = await Reservation.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );
        if (!updatedReservation) return res.status(404).json({ message: 'Reservation not found' });
        res.json(updatedReservation);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update an entire reservation
exports.updateReservation = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedReservation = await Reservation.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );
        if (!updatedReservation) return res.status(404).json({ message: 'Reservation not found' });
        res.json(updatedReservation);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete a reservation
exports.deleteReservation = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedReservation = await Reservation.findByIdAndDelete(id);
        if (!deletedReservation) return res.status(404).json({ message: 'Reservation not found' });
        res.json({ message: 'Reservation deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get availability (publicly safe data)
exports.getAvailability = async (req, res) => {
    try {
        // Find all active reservations
        const reservations = await Reservation.find({
            status: { $in: ['confirmed', 'pending'] }
        }).select('date timeSlot -_id'); // Only return date and timeSlot

        res.json(reservations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
