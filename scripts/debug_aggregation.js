const mongoose = require('mongoose');
const User = require('../src/models/user.model');
const Reservation = require('../src/models/reservation.model');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../.env') });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/katglam';

const runDebug = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to DB');

        // 1. Get a user
        const user = await User.findOne({ email: { $exists: true } });
        if (!user) {
            console.log('No users found');
            return;
        }

        console.log(`Checking user: ${user.name} (${user._id})`);

        // 2. Check direct find
        const directReservations = await Reservation.find({ clientId: user._id });
        console.log(`Direct Find Count: ${directReservations.length}`);
        if (directReservations.length > 0) {
            console.log('Sample Reservation clientId:', directReservations[0].clientId);
            console.log('Type of clientId:', directReservations[0].clientId.constructor.name);
        }

        // 3. Check Aggregation
        const aggResult = await User.aggregate([
            { $match: { _id: user._id } },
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
            }
        ]);

        console.log('Aggregation Result Count (Raw Join):', aggResult[0].reservations.length);
        console.log('Reservation Statuses:', aggResult[0].reservations.map(r => r.status));
        console.log('Calculated Regularity:', aggResult[0].regularity);

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

runDebug();
