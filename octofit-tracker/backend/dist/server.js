import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { getApiBaseUrl, getServerAddress } from './config/api.js';
import usersRouter from './routes/users.js';
import activitiesRouter from './routes/activities.js';
dotenv.config();
const app = express();
const { host, port } = getServerAddress();
const mongoUri = process.env.MONGODB_URI ?? 'mongodb://localhost:27017/octofit_db';
app.use(cors());
app.use(express.json());
// Health check endpoint
app.get('/api/health', (_req, res) => {
    const apiBaseUrl = getApiBaseUrl();
    res.json({
        status: 'ok',
        message: 'Octofit Tracker API is running',
        apiBaseUrl,
    });
});
// Route handlers
app.use('/api/users', usersRouter);
app.use('/api/activities', activitiesRouter);
// Root endpoint
app.get('/', (_req, res) => {
    const apiBaseUrl = getApiBaseUrl();
    res.json({
        message: 'Octofit Tracker API',
        apiBaseUrl,
        endpoints: {
            health: '/api/health',
            users: '/api/users',
            activities: '/api/activities',
        },
    });
});
const startServer = async () => {
    try {
        await mongoose.connect(mongoUri);
        console.log('Connected to MongoDB at', mongoUri);
        app.listen(port, host, () => {
            const apiBaseUrl = getApiBaseUrl();
            console.log(`
✓ Octofit backend is running
  Local URL: http://localhost:${port}
  API Base URL: ${apiBaseUrl}
  Endpoints:
    - GET /api/health
    - GET /api/users
    - GET /api/activities
      `);
        });
    }
    catch (error) {
        console.error('Failed to start backend:', error);
        process.exit(1);
    }
};
startServer();
