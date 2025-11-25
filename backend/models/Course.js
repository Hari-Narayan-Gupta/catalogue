const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
    name: { type: String, required: true },
    topicId: { type: mongoose.Schema.Types.ObjectId, ref: 'Topic', required: true },
    price: { type: Number, required: true },
    createdOn: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Course', CourseSchema);