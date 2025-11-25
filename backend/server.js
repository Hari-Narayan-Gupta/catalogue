const cors = require('cors');
const express = require('express');
const { MONGO_URI, PORT } = require('./config/config');
const connectDB = require('./config/connectDB');

const app = express();
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/courses', require('./routes/courses'));
app.use('/api/topics', require('./routes/topic'));

// Connect DB & start
connectDB(MONGO_URI)
    .then(() => {
        app.listen(PORT, () => console.log('Server running on', PORT));
    })
    .catch(err => {
        // connectDB already logs the error; exit to avoid running without DB
        process.exit(1);
    });