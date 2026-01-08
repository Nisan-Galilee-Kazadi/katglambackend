const User = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    try {
        const { name, email, password, phone, role } = req.body;
        const normalizedEmail = email.toLowerCase().trim();

        // Check if user exists
        let user = await User.findOne({ email: normalizedEmail });
        if (user) return res.status(400).json({ message: 'L\'utilisateur existe déjà' });

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        user = new User({
            name,
            email: normalizedEmail,
            password: hashedPassword,
            phone,
            role: role || 'client'
        });

        await user.save();

        res.status(201).json({ message: 'Inscription réussie' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { name, password } = req.body;

        if (!name || !password) {
            return res.status(400).json({ message: 'Nom et numéro de téléphone sont requis' });
        }

        const normalizedName = name.trim();

        // 1. Troubleshooting find user by name (case-insensitive)
        const user = await User.findOne({
            name: { $regex: new RegExp('^' + normalizedName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$', 'i') }
        });

        if (!user) {
            return res.status(400).json({ message: 'Compte non trouvé. Vérifiez le nom saisi.' });
        }

        // 2. Simple comparison of input with stored phone OR hashed password
        const isMatch = (user.phone === password) ||
            (user.phone.replace(/\D/g, '') === password.replace(/\D/g, '')) ||
            (await bcrypt.compare(password, user.password));

        if (!isMatch) {
            return res.status(400).json({ message: 'L\'identifiant ou le téléphone est incorrect.' });
        }

        // 3. Create Token and Session by ID
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                phone: user.phone,
                role: user.role,
                photo: user.photo
            }
        });

    } catch (error) {
        console.error('Erreur login:', error);
        res.status(500).json({ message: 'Erreur lors de la connexion' });
    }
};

exports.getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'Utilisateur non trouvé' });
        }
        res.json({
            id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
            photo: user.photo,
            address: user.address,
            allergies: user.allergies
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Erreur serveur');
    }
};
