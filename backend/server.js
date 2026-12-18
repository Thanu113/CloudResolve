const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const mongoose = require('mongoose');
dotenv.config({
    path: path.join(__dirname, '.env')
});

const connectDB = require('./config/db');
const incidentRoutes = require('./routes/incidentRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173'
}));

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        message: 'CloudResolve API is running'
    });
});
app.use('/api/incidents', incidentRoutes);

app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5001;

const startServer = async () => {
    try {
        await connectDB();

        const server = app.listen(PORT, '127.0.0.1', () => {
            console.log(`Server running on port ${PORT}`);
        });

        server.on('error', async (error) => {
            console.error('Server error:', error.code);
            await mongoose.disconnect();
            process.exit(1);
        });

        const shutdown = () => {
            server.close(async () => {
                await mongoose.disconnect();
                console.log('Server and database disconnected');
                process.exit(0);
            });
        };

        process.once('SIGINT', shutdown);
        process.once('SIGTERM', shutdown);

    } catch (error) {
        console.error('Startup failed:', error.name);
        process.exit(1);
    }
};

startServer();