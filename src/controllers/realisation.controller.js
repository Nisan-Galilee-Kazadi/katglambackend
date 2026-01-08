const Realisation = require('../models/realisation.model');

exports.getAllRealisations = async (req, res) => {
    try {
        const realisations = await Realisation.find().sort({ createdAt: -1 });
        res.json(realisations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createRealisation = async (req, res) => {
    try {
        let imageUrls = [];

        // Handle uploaded files
        if (req.files && req.files.length > 0) {
            imageUrls = req.files.map(file => `/uploads/${file.filename}`);
        }

        // Handle manually passed images (e.g. from seed script or pure URL flow if needed)
        // If 'images' is in body but not files (e.g. JSON request), use that.
        // Note: Multer puts files in req.files, fields in req.body.
        if ((!req.files || req.files.length === 0) && req.body.images) {
            // Ensure it's an array
            imageUrls = Array.isArray(req.body.images) ? req.body.images : [req.body.images];
        }

        // Validate that we have at least one image
        if (imageUrls.length === 0) {
            return res.status(400).json({ message: 'Au moins une image est requise' });
        }

        const newRealisation = new Realisation({
            title: req.body.title,
            description: req.body.description,
            section: req.body.section,
            images: imageUrls
        });

        const savedRealisation = await newRealisation.save();
        res.status(201).json(savedRealisation);
    } catch (error) {
        console.error('Error creating realisation:', error);
        res.status(400).json({ message: error.message });
    }
};

exports.updateRealisation = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, section, existingImages } = req.body; // existingImages comes as array or single string

        let finalImages = [];

        // 1. Keep existing images requested by frontend
        if (existingImages) {
            finalImages = Array.isArray(existingImages) ? existingImages : [existingImages];
        }

        // 2. Append new uploaded files
        if (req.files && req.files.length > 0) {
            const newImageUrls = req.files.map(file => `/uploads/${file.filename}`);
            finalImages = [...finalImages, ...newImageUrls];
        }

        // Validate that we have at least one image
        if (finalImages.length === 0) {
            return res.status(400).json({ message: 'Au moins une image est requise' });
        }

        // 3. Update document
        const updatedRealisation = await Realisation.findByIdAndUpdate(
            id,
            {
                title,
                description,
                section,
                images: finalImages
            },
            { new: true } // Return updated doc
        );

        if (!updatedRealisation) {
            return res.status(404).json({ message: 'Realisation not found' });
        }

        res.json(updatedRealisation);

    } catch (error) {
        console.error('Error updating realisation:', error);
        res.status(400).json({ message: error.message });
    }
};

exports.deleteRealisation = async (req, res) => {
    try {
        const { id } = req.params;
        await Realisation.findByIdAndDelete(id);
        res.json({ message: 'Realisation deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
