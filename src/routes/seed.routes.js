const express = require('express');
const router = express.Router();
const Pricing = require('../models/pricing.model');
const data = require('../katglamDB.pricings.json');

router.post('/pricing', async (req, res) => {
  try {
    const count = await Pricing.count();
    if (count > 0) return res.json({ message: 'Already seeded', count });
    await Pricing.bulkCreate(data.map(d => ({
      name: d.name, price: d.price, description: d.description,
      category: d.category, isPackage: d.isPackage,
      packageIncludes: d.packageIncludes || [], featured: d.featured, order: d.order
    })));
    res.json({ message: 'Seeded', count: data.length });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;
