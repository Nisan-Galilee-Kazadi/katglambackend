const mongoose = require('mongoose');

const pricingSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: String, required: true }, // Format: "25$"
    description: { type: String }, // Optional description for general offers
    category: {
        type: String,
        required: true,
        enum: ['wedding', 'general', 'package'] // wedding=mariage, general=tarifs généraux, package=pack premium
    },
    // For packages only
    isPackage: { type: Boolean, default: false },
    packageIncludes: { type: [String] }, // Array of included services for packages
    featured: { type: Boolean, default: false }, // For premium packages
    order: { type: Number, default: 0 } // Display order
}, { timestamps: true });

module.exports = mongoose.model('Pricing', pricingSchema);
