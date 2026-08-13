import { Router } from 'express';
const router = Router();
// Mock workouts data
const workouts = [
    {
        id: 1,
        name: 'Morning Run',
        type: 'running',
        duration: 30,
        difficulty: 'easy',
        description: 'Easy paced 5K run',
        caloriesBurned: 350,
    },
    {
        id: 2,
        name: 'HIIT Session',
        type: 'cardio',
        duration: 20,
        difficulty: 'hard',
        description: 'High intensity interval training',
        caloriesBurned: 400,
    },
    {
        id: 3,
        name: 'Cycling Tour',
        type: 'cycling',
        duration: 60,
        difficulty: 'medium',
        description: 'Moderate pace 20km bike ride',
        caloriesBurned: 550,
    },
    {
        id: 4,
        name: 'Swimming Basics',
        type: 'swimming',
        duration: 45,
        difficulty: 'easy',
        description: 'Beginner swimming lessons',
        caloriesBurned: 450,
    },
];
// GET /api/workouts - List all suggested workouts
router.get('/', (_req, res) => {
    res.json({
        success: true,
        data: workouts,
        count: workouts.length,
    });
});
// GET /api/workouts/:id - Get workout by ID
router.get('/:id', (req, res) => {
    const workout = workouts.find(w => w.id === Number(req.params.id));
    if (!workout) {
        return res.status(404).json({
            success: false,
            error: 'Workout not found',
        });
    }
    res.json({
        success: true,
        data: workout,
    });
});
// GET /api/workouts/difficulty/:difficulty - Get workouts by difficulty
router.get('/difficulty/:difficulty', (req, res) => {
    const difficultyWorkouts = workouts.filter(w => w.difficulty === req.params.difficulty);
    res.json({
        success: true,
        data: difficultyWorkouts,
        count: difficultyWorkouts.length,
    });
});
// POST /api/workouts - Create new workout
router.post('/', (req, res) => {
    const { name, type, duration, difficulty, description } = req.body;
    if (!name || !type || !duration || !difficulty) {
        return res.status(400).json({
            success: false,
            error: 'name, type, duration, and difficulty are required',
        });
    }
    const newWorkout = {
        id: workouts.length + 1,
        name,
        type,
        duration,
        difficulty,
        description: description || '',
        caloriesBurned: 0,
    };
    workouts.push(newWorkout);
    res.status(201).json({
        success: true,
        data: newWorkout,
    });
});
export default router;
