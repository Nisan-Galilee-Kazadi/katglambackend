const express = require('express');
const router = express.Router();
const realisationController = require('../controllers/realisation.controller');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Configure Multer for file upload
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = 'uploads/';
        // Create directory if it doesn't exist
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'portfolio-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Format de fichier non supporté'), false);
        }
    }
});

router.get('/', realisationController.getAllRealisations);
router.post('/', upload.array('images', 5), realisationController.createRealisation);
router.put('/:id', upload.array('images', 5), realisationController.updateRealisation);
router.delete('/:id', realisationController.deleteRealisation);

module.exports = router;
