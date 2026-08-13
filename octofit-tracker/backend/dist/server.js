import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import usersRouter from './routes/users.js';
import activitiesRouter from './routes/activities.js';
import teamsRouter from './routes/teams.js';
import leaderboardRouter from './routes/leaderboard.js';
import workoutsRouter from './routes/workouts.js';
dotenv.config();
const app = express();
const port = Number(process.env.PORT ?? 8000);
const host = '0.0.0.0';
const mongoUri = process.env.MONGODB_URI ?? 'mongodb://localhost:27017/octofit_db';
// Build API base URL with Codespaces support
const CODESPACE_NAME = process.env.CODESPACE_NAME;
const apiBaseUrl = CODESPACE_NAME
    ? `https://${CODESPACE_NAME}-8000.app.github.dev`
    : 'http://localhost:8000';
app.use(cors());
app.use(express.json());
// Health check endpoint
app.get('/api/health', (_req, res) => {
    res.json({
        status: 'ok',
        message: 'Octofit Tracker API is running',
        apiBaseUrl,
    });
});
// Route handlers
app.use('/api/users', usersRouter);
app.use('/api/activities', activitiesRouter);
app.use('/api/teams', teamsRouter);
app.use('/api/leaderboard', leaderboardRouter);
app.use('/api/workouts', workoutsRouter);
// Root endpoint
app.get('/', (_req, res) => {
    res.json({
        message: 'Octofit Tracker API',
        apiBaseUrl,
        endpoints: {
            health: '/api/health',
            users: '/api/users',
            activities: '/api/activities',
            teams: '/api/teams',
            leaderboard: '/api/leaderboard',
            workouts: '/api/workouts',
        },
    });
});
const startServer = async () => {
    try {
        await mongoose.connect(mongoUri);
        console.log('Connected to MongoDB at', mongoUri);
        app.listen(port, host, () => {
            console.log(`
✓ Octofit backend is running
  Local URL: http://localhost:${port}
  API Base URL: ${apiBaseUrl}
  Endpoints:
    - GET /api/health
    - GET /api/users
    - GET /api/activities
    - GET /api/teams
    - GET /api/leaderboard
    - GET /api/workouts
      `);
        });
    }
    catch (error) {
        console.error('Failed to start backend:', error);
        process.exit(1);
    }
};
startServer();
