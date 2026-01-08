const Reservation = require('../models/reservation.model');
const User = require('../models/user.model');

exports.getDashboardStats = async (req, res) => {
    console.log('[Dashboard] Fetching stats...');
    try {
        const now = new Date();
        const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

        // 1. Total Reservations (Total history)
        const totalReservations = await Reservation.countDocuments();

        // 2. Active Clients (Registered users with role 'client')
        const activeClients = await User.countDocuments({ role: 'client' });

        // 3. Monthly Revenue (Confirmed reservations this month)
        // Note: We use 45 as a fallback price since the model doesn't explicitly store it yet
        const confirmedThisMonth = await Reservation.find({
            status: 'confirmed',
            date: { $gte: startOfMonth }
        });
        const monthlyRevenue = confirmedThisMonth.reduce((sum, res) => sum + (Number(res.price) || 45), 0);

        // 4. Conversion Rate
        const confirmedTotal = await Reservation.countDocuments({ status: 'confirmed' });
        const conversionRate = totalReservations > 0 ? Math.round((confirmedTotal / totalReservations) * 100) : 0;

        // 5. Upcoming Reservations (Starting from TODAY)
        // Ensure we filter correctly for >= Today 00:00
        const upcomingReservations = await Reservation.find({
            date: { $gte: startOfDay },
            status: { $ne: 'cancelled' }
        })
            .sort({ date: 1, timeSlot: 1 }) // Closest date first
            .limit(5);

        // 6. Most Loyal Client (Client with most reservations)
        const loyalAggregation = await Reservation.aggregate([
            { $group: { _id: '$clientPhone', count: { $sum: 1 }, name: { $first: '$clientName' } } },
            { $sort: { count: -1 } },
            { $limit: 1 }
        ]);

        const mostFrequent = loyalAggregation.length > 0 ? {
            name: loyalAggregation[0].name || 'Client',
            visits: loyalAggregation[0].count,
            avatarColor: 'bg-pink-100 text-pink-600'
        } : null;

        // 7. Most Recent Appointment (Who just booked?)
        const lastReservation = await Reservation.findOne().sort({ createdAt: -1 });
        const mostRecentRes = lastReservation ? {
            name: lastReservation.clientName,
            date: lastReservation.createdAt,
            avatarColor: 'bg-blue-100 text-blue-600'
        } : null;

        const responseData = {
            stats: {
                totalReservations,
                activeClients,
                monthlyRevenue: monthlyRevenue.toLocaleString(),
                conversionRate
            },
            upcomingReservations: upcomingReservations.map(r => ({
                id: r._id,
                client: r.clientName,
                service: r.service,
                time: `${new Date(r.date).toLocaleDateString('fr-FR')} à ${r.timeSlot}`,
                status: r.status === 'confirmed' ? 'Confirmé' : (r.status === 'pending' ? 'En attente' : r.status)
            })),
            topClients: {
                mostFrequent,
                mostRecent: mostRecentRes
            }
        };

        console.log('[Dashboard] Stats fetched successfully:', responseData.stats);
        res.json(responseData);

    } catch (error) {
        console.error('[Dashboard] Error fetching dashboard stats:', error);
        res.status(500).json({ message: error.message });
    }
};
