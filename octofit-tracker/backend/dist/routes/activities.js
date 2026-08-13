import { Router } from 'express';
const router = Router();
// Mock activities data
const activities = [
    {
        id: 1,
        userId: 1,
        type: 'running',
        distance: 5.2,
        duration: 30,
        date: '2024-08-10',
        calories: 450,
    },
    {
        id: 2,
        userId: 2,
        type: 'cycling',
        distance: 15.8,
        duration: 45,
        date: '2024-08-10',
        calories: 600,
    },
    {
        id: 3,
        userId: 1,
        type: 'swimming',
        distance: 1.5,
        duration: 40,
        date: '2024-08-11',
        calories: 500,
    },
];
// GET /api/activities - List all activities
router.get('/', (_req, res) => {
    res.json({
        success: true,
        data: activities,
        count: activities.length,
    });
});
// GET /api/activities/:id - Get activity by ID
router.get('/:id', (req, res) => {
    const activity = activities.find(a => a.id === Number(req.params.id));
    if (!activity) {
        return res.status(404).json({
            success: false,
            error: 'Activity not found',
        });
    }
    res.json({
        success: true,
        data: activity,
    });
});
// GET /api/activities/user/:userId - Get activities by user ID
router.get('/user/:userId', (req, res) => {
    const userActivities = activities.filter(a => a.userId === Number(req.params.userId));
    res.json({
        success: true,
        data: userActivities,
        count: userActivities.length,
    });
});
// POST /api/activities - Create new activity
router.post('/', (req, res) => {
    const { userId, type, distance, duration, date, calories } = req.body;
    if (!userId || !type || !distance || !duration || !date) {
        return res.status(400).json({
            success: false,
            error: 'userId, type, distance, duration, and date are required',
        });
    }
    const newActivity = {
        id: activities.length + 1,
        userId,
        type,
        distance,
        duration,
        date,
        calories: calories || 0,
    };
    activities.push(newActivity);
    res.status(201).json({
        success: true,
        data: newActivity,
    });
});
export default router;
