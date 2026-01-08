const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
    clientName: { type: String, required: true },
    clientEmail: { type: String, required: false },
    clientPhone: { type: String, required: true },
    clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    date: { type: Date, required: true },
    timeSlot: { type: String, required: true },
    service: { type: String, required: true },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'rejected', 'cancelled'],
        default: 'pending'
    },
    notes: { type: String },
    address: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Reservation', reservationSchema);
