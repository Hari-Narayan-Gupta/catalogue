// Run with: npm run seed
const mongoose = require('mongoose');
const Topic = require('./models/Topic');
const Speaker = require('./models/Speaker');
const Course = require('./models/Course');
const CourseSpeaker = require('./models/CourseSpeaker');
const { MONGO_URI } = require('./config/config');



async function seed() {
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected');


    await Topic.deleteMany({});
    await Speaker.deleteMany({});
    await Course.deleteMany({});
    await CourseSpeaker.deleteMany({});


    const topics = await Topic.insertMany([
        { name: 'Analytics' },
        { name: 'Artificial Intelligence' },
        { name: 'Data Science' },
        { name: 'Cloud' }
    ]);


    const speakers = await Speaker.insertMany([
        { name: 'Alice Johnson' },
        { name: 'Brian Smith' },
        { name: 'Carla Gomez' }
    ]);


    const courses = await Course.insertMany([
        { name: 'Intro to AI', topicId: topics[1]._id, price: 0, createdOn: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7) },
        { name: 'AI for Business', topicId: topics[1]._id, price: 200, createdOn: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2) },
        { name: 'Analytics 101', topicId: topics[0]._id, price: 50, createdOn: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10) },
        { name: 'Cloud Fundamentals', topicId: topics[3]._id, price: 150, createdOn: new Date(Date.now() - 1000 * 60 * 60 * 24 * 20) },
        { name: 'Data Science Bootcamp', topicId: topics[2]._id, price: 300, createdOn: new Date() },
        { name: 'Practical Analytics', topicId: topics[0]._id, price: 120, createdOn: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3) }
    ]);


    // assign speakers (many-to-many)
    const cs = [];
    cs.push({ courseId: courses[0]._id, speakerId: speakers[0]._id });
    cs.push({ courseId: courses[1]._id, speakerId: speakers[1]._id });
    cs.push({ courseId: courses[2]._id, speakerId: speakers[2]._id });
    cs.push({ courseId: courses[3]._id, speakerId: speakers[0]._id });
    cs.push({ courseId: courses[4]._id, speakerId: speakers[1]._id });
    cs.push({ courseId: courses[5]._id, speakerId: speakers[2]._id });
    await CourseSpeaker.insertMany(cs);


    console.log('Seed done');
    process.exit(0);
}


seed().catch(err => { console.error(err); process.exit(1); });