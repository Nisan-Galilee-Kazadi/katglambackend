const sequelize = require('../src/config/db');
const Pricing = require('../src/models/pricing.model');
const data = require('../katglamDB.pricings.json');

(async () => {
  await sequelize.authenticate();
  await sequelize.sync({ alter: true });
  for (const d of data) {
    await Pricing.create({
      name: d.name,
      price: d.price,
      description: d.description,
      category: d.category,
      isPackage: d.isPackage,
      packageIncludes: d.packageIncludes || [],
      featured: d.featured,
      order: d.order,
      createdAt: d.createdAt,
      updatedAt: d.updatedAt
    });
  }
  console.log('Imported', data.length, 'pricings');
  process.exit(0);
})();
