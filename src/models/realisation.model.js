const mongoose = require('mongoose');

const realisationSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    section: { type: String, required: true }, // 'mariage', 'soiree', 'naturel', 'artistique'
    images: { type: [String], required: true }, // Array of image paths/URLs
}, { timestamps: true });

module.exports = mongoose.model('Realisation', realisationSchema);
