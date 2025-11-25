const mongoose = require('mongoose');

async function connectDB(uri) {
    try {
        await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('Mongo connected');
    } catch (err) {
        console.error('Mongo connection error', err);
        throw err;
    }
}

module.exports = connectDB;