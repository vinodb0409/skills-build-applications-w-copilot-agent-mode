import { Router } from 'express';
const router = Router();
// Mock users data
const users = [
    { id: 1, name: 'Alice Chen', email: 'alice@example.com', role: 'admin' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'user' },
    { id: 3, name: 'Carol Johnson', email: 'carol@example.com', role: 'user' },
];
// GET /api/users - List all users
router.get('/', (_req, res) => {
    res.json({
        success: true,
        data: users,
        count: users.length,
    });
});
// GET /api/users/:id - Get user by ID
router.get('/:id', (req, res) => {
    const user = users.find(u => u.id === Number(req.params.id));
    if (!user) {
        return res.status(404).json({
            success: false,
            error: 'User not found',
        });
    }
    res.json({
        success: true,
        data: user,
    });
});
// POST /api/users - Create new user
router.post('/', (req, res) => {
    const { name, email, role } = req.body;
    if (!name || !email) {
        return res.status(400).json({
            success: false,
            error: 'name and email are required',
        });
    }
    const newUser = {
        id: users.length + 1,
        name,
        email,
        role: role || 'user',
    };
    users.push(newUser);
    res.status(201).json({
        success: true,
        data: newUser,
    });
});
export default router;
