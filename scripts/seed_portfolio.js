const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Realisation = require('../src/models/realisation.model');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../.env') });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/katglam';

const sampleRealisations = [
    {
        title: 'Mariage Champêtre',
        description: 'Mise en beauté naturelle pour un mariage en extérieur.',
        section: 'mariage',
        images: ['/Images/image3.jpeg']
    },
    {
        title: 'Shooting Mode',
        description: 'Maquillage artistique pour collection automne.',
        section: 'artistique',
        images: ['/Images/image2.jpeg']
    },
    {
        title: 'Soirée Gala',
        description: 'Smoky eyes et teint glowy pour une soirée d\'exception.',
        section: 'soiree',
        images: ['/Images/image.jpeg']
    },
    {
        title: 'Beauté Naturelle',
        description: 'Un look frais et lumineux pour le quotidien.',
        section: 'naturel',
        images: ['/Images/heroImg.jpg']
    },
    {
        title: 'Maquillage Enfant',
        description: 'Maquillage ludique pour anniversaire.',
        section: 'loisir', // or 'artistique'
        images: ['/Images/babysitter2.jpg']
    }
];

mongoose.connect(MONGODB_URI)
    .then(async () => {
        console.log('Connected to MongoDB');

        try {
            await Realisation.deleteMany({});
            console.log('Cleared existing realisations');

            const created = await Realisation.create(sampleRealisations);
            console.log(`Successfully created ${created.length} realisations`);

            console.log('Done!');
            process.exit(0);
        } catch (error) {
            console.error('Error seeding data:', error);
            process.exit(1);
        }
    })
    .catch(err => {
        console.error('MongoDB connection error:', err);
        process.exit(1);
    });
