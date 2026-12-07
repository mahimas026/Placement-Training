import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import dns from 'node:dns';
import { pathToFileURL } from 'node:url';
import taskRoutes from "./routes/taskRoutes.js";

import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';

dotenv.config();

dns.setServers(['8.8.8.8', '8.8.4.4']);

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());

mongoose.set('sanitizeFilter', true);

// Routes
app.use('/api/users', authRoutes);
app.use('/api/users', userRoutes);
app.use("/api/tasks", taskRoutes);
app.get('/', (req, res) => {
    res.send('Backend API is running!');
});

// Export app for Jest and Supertest
export default app;

// Connect MongoDB and start server
const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log('MongoDB Atlas Connected');

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('MongoDB connection failed:', error);
        process.exit(1);
    }
};

// Start server only when running server.js directly
if (process.argv[1] &&
    import.meta.url === pathToFileURL(process.argv[1]).href) {
    startServer();
}