const express = require('express');
const router = express.Router();
const pricingController = require('../controllers/pricing.controller');

router.get('/', pricingController.getAllPricing);
router.post('/', pricingController.createPricing);
router.put('/:id', pricingController.updatePricing);
router.delete('/:id', pricingController.deletePricing);

module.exports = router;
