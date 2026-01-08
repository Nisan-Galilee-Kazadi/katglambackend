const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

// Load env vars
dotenv.config({ path: path.join(__dirname, '../.env') });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/katglam';
const BACKUP_DIR = path.join(__dirname, '../backup_data');

// Define generic schema to read ANY collection
const getModel = (collectionName) => {
    if (mongoose.models[collectionName]) {
        return mongoose.models[collectionName];
    }
    return mongoose.model(collectionName, new mongoose.Schema({}, { strict: false }), collectionName);
};

// Collections to backup
const COLLECTIONS = [
    'users',
    'reservations',
    'realisations', // Portfolio
    'formations',
    'pricings' // Check singular vs plural in DB? Usually plural in Mongoose unless specified.
];

const runBackup = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log(`Connected to ${MONGODB_URI}`);

        if (!fs.existsSync(BACKUP_DIR)) {
            fs.mkdirSync(BACKUP_DIR);
        }

        const collections = await mongoose.connection.db.listCollections().toArray();

        for (const col of collections) {
            const name = col.name;
            console.log(`Exporting ${name}...`);
            const Model = getModel(name);
            const data = await Model.find({});

            fs.writeFileSync(
                path.join(BACKUP_DIR, `${name}.json`),
                JSON.stringify(data, null, 2)
            );
            console.log(`Saved ${data.length} documents to ${name}.json`);
        }

        console.log('Backup complete! Files are in /Back-end/backup_data/');
        process.exit(0);
    } catch (error) {
        console.error('Backup failed:', error);
        process.exit(1);
    }
};

runBackup();
