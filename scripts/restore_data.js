const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

// Load env vars
dotenv.config({ path: path.join(__dirname, '../.env') });

const MONGODB_URI = process.env.MONGODB_URI;
const BACKUP_DIR = path.join(__dirname, '../backup_data');

// Generic schema
const getModel = (collectionName) => {
    if (mongoose.models[collectionName]) {
        return mongoose.models[collectionName];
    }
    return mongoose.model(collectionName, new mongoose.Schema({}, { strict: false }), collectionName);
};

const runRestore = async () => {
    if (!MONGODB_URI) {
        console.error('Error: MONGODB_URI is not defined in .env');
        process.exit(1);
    }

    // Safety check: Don't run this easily on an existing Prod DB without warning
    // But since this is the "Init" step for a new cluster, it's okay.
    console.log(`Target Database: ${MONGODB_URI.split('@')[1] || 'Localhost'}`); // Log host only for safety

    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB Cloud');

        if (!fs.existsSync(BACKUP_DIR)) {
            console.error('Backup directory not found!');
            process.exit(1);
        }

        const files = fs.readdirSync(BACKUP_DIR).filter(f => f.endsWith('.json'));

        for (const file of files) {
            const collectionName = file.replace('.json', '');
            const filePath = path.join(BACKUP_DIR, file);
            const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

            if (data.length === 0) {
                console.log(`Skipping ${collectionName} (empty)`);
                continue;
            }

            console.log(`Restoring ${collectionName} (${data.length} docs)...`);
            const Model = getModel(collectionName);

            // Clear existing data in target to avoid duplicates/conflicts during restore
            await Model.deleteMany({});

            // Insert new data
            await Model.insertMany(data);
            console.log(`✅ Restored ${collectionName}`);
        }

        console.log('🎉 Migration Complete!');
        process.exit(0);
    } catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
};

runRestore();
