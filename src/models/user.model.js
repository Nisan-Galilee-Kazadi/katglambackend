const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    role: { type: String, enum: ['admin', 'client'], default: 'client' },
    address: { type: String },
    allergies: { type: String },
    notes: { type: String },
    regularity: { type: Number, default: 0 }, // Number of appointments
    lastVisit: { type: Date },
    status: { type: String, enum: ['active', 'inactive', 'blocked'], default: 'active' },
    photo: { type: String } // URL to profile photo
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
