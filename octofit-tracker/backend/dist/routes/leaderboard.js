import { Router } from 'express';
const router = Router();
// Mock leaderboard data
const leaderboard = [
    { rank: 1, name: 'Alice Chen', score: 2450, activities: 24 },
    { rank: 2, name: 'Bob Smith', score: 1980, activities: 18 },
    { rank: 3, name: 'Carol Johnson', score: 1650, activities: 15 },
    { rank: 4, name: 'Diana Prince', score: 1420, activities: 12 },
    { rank: 5, name: 'Edward Norton', score: 980, activities: 8 },
];
// GET /api/leaderboard - Get leaderboard rankings
router.get('/', (_req, res) => {
    res.json({
        success: true,
        data: leaderboard,
        count: leaderboard.length,
    });
});
// GET /api/leaderboard/:rank - Get leaderboard entry by rank
router.get('/:rank', (req, res) => {
    const entry = leaderboard.find(e => e.rank === Number(req.params.rank));
    if (!entry) {
        return res.status(404).json({
            success: false,
            error: 'Leaderboard entry not found',
        });
    }
    res.json({
        success: true,
        data: entry,
    });
});
export default router;
