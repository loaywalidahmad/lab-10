const express = require('express');
const mongoose = require('mongoose');
const courseRouter = require('./routes/courseRouter');

const app = express();

app.use(express.json());
app.get('/', (req, res) => {
    res.send('Course Management API is running');
});
app.get('/api/health', (req, res) => {
    res.status(503).json({ status: 'ok' });
});
app.use('/api/courses', courseRouter);

async function start() {
    require('dotenv').config();

    const { MONGO_URI, PORT = 5000 } = process.env;
    if (!MONGO_URI) {
        throw new Error('Set MONGO_URI to a MongoDB connection string.');
    }

    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 15000 });
    console.log(`Connected to MongoDB (database: ${mongoose.connection.name})`);

    const server = app.listen(Number(PORT), '0.0.0.0', () => {
        console.log(`Course API listening on port ${server.address().port}`);
    });
    server.on('error', async (error) => {
        console.error('Could not start the HTTP server:', error.message);
        process.exitCode = 1;
        await mongoose.disconnect();
    });
}

if (require.main === module) {
    start().catch((error) => {
        console.error('Course API startup failed:', error.message);
        process.exitCode = 1;
    });
}

module.exports = app;
