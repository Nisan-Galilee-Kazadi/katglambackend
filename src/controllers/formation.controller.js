const Formation = require('../models/formation.model');

exports.getAllFormations = async (req, res) => {
    try {
        const formations = await Formation.find().sort({ createdAt: -1 });
        res.json(formations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createFormation = async (req, res) => {
    try {
        const formation = new Formation(req.body);
        const savedFormation = await formation.save();
        res.status(201).json(savedFormation);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.updateFormation = async (req, res) => {
    try {
        const formation = await Formation.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!formation) return res.status(404).json({ message: 'Formation non trouvée' });
        res.json(formation);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteFormation = async (req, res) => {
    try {
        const formation = await Formation.findByIdAndDelete(req.params.id);
        if (!formation) return res.status(404).json({ message: 'Formation non trouvée' });
        res.json({ message: 'Formation supprimée' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
