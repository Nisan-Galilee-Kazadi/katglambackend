const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Pricing = require('../src/models/pricing.model');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/katglam';

const pricingData = [
    // Wedding Prices
    { name: 'Maquillage Predot', price: '25$', category: 'wedding', order: 1 },
    { name: 'Maquillage Photo Save The Date', price: '20$', category: 'wedding', order: 2 },
    { name: 'Maquillage Civil', price: '40$', category: 'wedding', order: 3 },
    { name: 'Maquillage Coutumier', price: '40$', category: 'wedding', order: 4 },
    { name: 'Maquillage Religieux (+ Retouche)', price: '70$', category: 'wedding', order: 5 },
    { name: 'Retouche', price: '25$', category: 'wedding', order: 6 },
    { name: 'Maquillage D\'essais Avant Jour-J', price: '25$', category: 'wedding', order: 7 },

    // Premium Package
    {
        name: 'Pack Mariée Premium',
        price: '135$',
        description: 'L\'expérience complète',
        category: 'package',
        isPackage: true,
        featured: true,
        packageIncludes: [
            'Maquillage Civil',
            'Maquillage Coutumier',
            'Maquillage Religieux',
            'Retouche Incluse'
        ],
        order: 100
    },

    // General Offers
    {
        name: 'Maquillage Simple (Jour)',
        price: '15$',
        description: 'Un maquillage léger et naturel, idéal pour sublimer votre beauté au quotidien.',
        category: 'general',
        order: 1
    },
    {
        name: 'Maquillage Simple (Soirée)',
        price: '20$',
        description: 'Un maquillage élégant et lumineux, parfait pour vos sorties, dîners ou événements.',
        category: 'general',
        order: 2
    },
    {
        name: 'Maquillage Nude (Jour)',
        price: '20$',
        description: 'Un effet "peau nue" sophistiqué, pour un teint frais et éclatant tout en restant discret.',
        category: 'general',
        order: 3
    },
    {
        name: 'Maquillage Nude (Soirée)',
        price: '25$',
        description: 'Un maquillage nude rehaussé, parfait pour briller lors de vos soirées tout en gardant un look naturel.',
        category: 'general',
        order: 4
    },
    {
        name: 'Maquillage Glam',
        price: '30$',
        description: 'Un maquillage sophistiqué et intense, idéal pour les grandes occasions ou pour un look glamour.',
        category: 'general',
        order: 5
    },
    {
        name: 'Maquillage Événementiel',
        price: '25$',
        description: 'Un maquillage sur-mesure pour vos événements spéciaux : anniversaires, galas, cérémonies.',
        category: 'general',
        order: 6
    },
    {
        name: 'Maquillage Séance Photo',
        price: '25$',
        description: 'Un maquillage professionnel conçu pour sublimer votre visage sous l\'objectif.',
        category: 'general',
        order: 7
    },
    {
        name: 'La Retouche',
        price: '10$',
        description: 'Une retouche rapide pour raviver votre maquillage et rester impeccable toute la journée.',
        category: 'general',
        order: 8
    }
];

async function seedPricing() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        // Clear existing pricing
        await Pricing.deleteMany({});
        console.log('Cleared existing pricing');

        // Insert new pricing
        const result = await Pricing.insertMany(pricingData);
        console.log(`Successfully added ${result.length} pricing items`);

        await mongoose.connection.close();
        console.log('Database connection closed');
    } catch (error) {
        console.error('Error seeding pricing:', error);
        process.exit(1);
    }
}

seedPricing();
