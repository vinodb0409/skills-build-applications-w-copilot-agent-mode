import { Router } from 'express';
const router = Router();
// Mock teams data
const teams = [
    { id: 1, name: 'Morning Runners', members: 5, totalActivities: 42 },
    { id: 2, name: 'Cycling Club', members: 8, totalActivities: 67 },
    { id: 3, name: 'Fitness Warriors', members: 3, totalActivities: 28 },
    { id: 4, name: 'Weekend Warriors', members: 6, totalActivities: 45 },
];
// GET /api/teams - List all teams
router.get('/', (_req, res) => {
    res.json({
        success: true,
        data: teams,
        count: teams.length,
    });
});
// GET /api/teams/:id - Get team by ID
router.get('/:id', (req, res) => {
    const team = teams.find(t => t.id === Number(req.params.id));
    if (!team) {
        return res.status(404).json({
            success: false,
            error: 'Team not found',
        });
    }
    res.json({
        success: true,
        data: team,
    });
});
// POST /api/teams - Create new team
router.post('/', (req, res) => {
    const { name, members } = req.body;
    if (!name) {
        return res.status(400).json({
            success: false,
            error: 'name is required',
        });
    }
    const newTeam = {
        id: teams.length + 1,
        name,
        members: members || 1,
        totalActivities: 0,
    };
    teams.push(newTeam);
    res.status(201).json({
        success: true,
        data: newTeam,
    });
});
export default router;
