const express = require('express');
const router = express.Router();
const formationController = require('../controllers/formation.controller');

router.get('/', formationController.getAllFormations);
router.post('/', formationController.createFormation);
router.put('/:id', formationController.updateFormation);
router.delete('/:id', formationController.deleteFormation);

module.exports = router;
