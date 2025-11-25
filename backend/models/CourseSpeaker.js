const mongoose = require('mongoose');

const CourseSpeakerSchema = new mongoose.Schema({
    courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    speakerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Speaker', required: true }
});

module.exports = mongoose.model('CourseSpeaker', CourseSpeakerSchema);