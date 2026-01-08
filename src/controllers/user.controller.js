const User = require('../models/user.model');
const bcrypt = require('bcryptjs');

// Get all clients
exports.getAllClients = async (req, res) => {
    try {
        const clients = await User.aggregate([
            { $match: { role: 'client' } },
            {
                $lookup: {
                    from: 'reservations',
                    localField: '_id',
                    foreignField: 'clientId',
                    as: 'reservations'
                }
            },
            {
                $addFields: {
                    regularity: {
                        $size: {
                            $filter: {
                                input: "$reservations",
                                as: "res",
                                cond: { $in: ["$$res.status", ["confirmed", "pending"]] }
                            }
                        }
                    }
                }
            },
            {
                $project: {
                    reservations: 0,
                    password: 0
                }
            },
            { $sort: { createdAt: -1 } }
        ]);
        res.json(clients);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update client info
exports.updateClient = async (req, res) => {
    console.log('Update Client Request Received:', req.params.id);
    console.log('Body:', req.body);
    console.log('File:', req.file);

    try {
        const { id } = req.params;
        const updateData = { ...req.body };

        // Handle photo upload if present
        if (req.file) {
            // Construct URL - assuming server serves 'uploads' folder statically
            const baseUrl = `${req.protocol}://${req.get('host')}`;
            updateData.photo = `${baseUrl}/uploads/profiles/${req.file.filename}`;
        }

        const updatedClient = await User.findByIdAndUpdate(id, updateData, { new: true });

        if (!updatedClient) {
            console.log('Client not found');
            return res.status(404).json({ message: 'Client non trouvé' });
        }

        console.log('Client updated successfully:', updatedClient._id);
        res.json(updatedClient);
    } catch (error) {
        console.error('Update User Error:', error);
        res.status(400).json({ message: error.message });
    }
};

// Create new client (Admin)
exports.createClient = async (req, res) => {
    console.log('Tentative d\'ajout de client:', req.body);
    try {
        const { email, phone, name } = req.body;

        if (!email || !phone || !name) {
            return res.status(400).json({ message: 'Nom, email et téléphone sont requis' });
        }

        const normalizedEmail = email.toLowerCase().trim();

        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            console.log('Client existant trouvé, mise à jour en cours...');
            // Update existing user with provided info
            existingUser.name = name;
            existingUser.phone = phone;
            if (req.body.address) existingUser.address = req.body.address;
            if (req.body.allergies) existingUser.allergies = req.body.allergies;
            if (req.body.notes) existingUser.notes = req.body.notes;

            // Ensure password exists (safety for old records)
            if (!existingUser.password) {
                const salt = await bcrypt.genSalt(10);
                existingUser.password = await bcrypt.hash(phone || 'katglam123', salt);
                console.log('Mot de passe par défaut (téléphone) généré pour le client existant.');
            }

            await existingUser.save();
            console.log('Client existant mis à jour avec succès:', existingUser._id);
            return res.status(200).json(existingUser);
        }

        // Hash default or provided password
        let passwordToHash = req.body.password || req.body.phone || 'katglam123';
        // Normalize if it's a phone number (likely when no password provided)
        if (!req.body.password && req.body.phone) {
            passwordToHash = req.body.phone.replace(/\D/g, '');
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(passwordToHash, salt);

        const newClient = new User({
            ...req.body,
            email: normalizedEmail,
            role: 'client',
            password: hashedPassword
        });

        await newClient.save();
        console.log('Nouveau client ajouté avec succès:', newClient._id);
        res.status(201).json(newClient);
    } catch (error) {
        console.error('ERREUR CRITIQUE lors de l\'ajout/mise à jour du client:', error);
        res.status(400).json({
            message: 'Erreur lors de l\'enregistrement : ' + (error.code === 11000 ? 'Email déjà utilisé' : error.message)
        });
    }
};
