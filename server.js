const dns = require('dns');

dns.setServers(['8.8.8.8', '8.8.4.4']);


require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => res.status(200).json({ success: true, message: 'Task Management API is running', endpoints: { health: '/api/health', tasks: '/api/tasks' } }));
app.get('/api/health', (req, res) => res.status(200).json({ success: true, message: 'API is healthy' }));
app.use('/api/tasks', taskRoutes);
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (error) {
    console.error(`Startup failed: ${error.message}`);
    process.exit(1);
  }
}
startServer();
