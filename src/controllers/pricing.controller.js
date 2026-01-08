const Pricing = require('../models/pricing.model');

// Get all pricing items
exports.getAllPricing = async (req, res) => {
    try {
        const pricing = await Pricing.find().sort({ order: 1, createdAt: 1 });
        res.json(pricing);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create new pricing item
exports.createPricing = async (req, res) => {
    try {
        const newPricing = new Pricing(req.body);
        const savedPricing = await newPricing.save();
        res.status(201).json(savedPricing);
    } catch (error) {
        console.error('Error creating pricing:', error);
        res.status(400).json({ message: error.message });
    }
};

// Update pricing item
exports.updatePricing = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedPricing = await Pricing.findByIdAndUpdate(
            id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedPricing) {
            return res.status(404).json({ message: 'Pricing not found' });
        }

        res.json(updatedPricing);
    } catch (error) {
        console.error('Error updating pricing:', error);
        res.status(400).json({ message: error.message });
    }
};

// Delete pricing item
exports.deletePricing = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedPricing = await Pricing.findByIdAndDelete(id);

        if (!deletedPricing) {
            return res.status(404).json({ message: 'Pricing not found' });
        }

        res.json({ message: 'Pricing deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
