const express = require('express');
const eventsRoutes = require('./routes/events.routes');

require('dotenv').config();
const app = express();

app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.use('/api/v3/app', eventsRoutes);

const { connectDB } = require('./config/db');

const PORT = process.env.PORT || 3000;

async function startServer() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
