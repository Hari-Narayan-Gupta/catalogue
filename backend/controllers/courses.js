// ...existing code...
const mongoose = require('mongoose');
const Course = require('../models/Course');
const Topic = require('../models/Topic');
const Speaker = require('../models/Speaker');
const CourseSpeaker = require('../models/CourseSpeaker');

async function listCourses(req, res) {
    try {
        const {
            topic,           // topic id
            priceMin,        // numeric
            priceMax,        // numeric
            sort = 'newest', // 'newest' or 'ascending' (ascending -> price asc)
            search = '',
            page = 1,
            limit = 10
        } = req.query;

        const pageNum = Math.max(1, parseInt(page, 10) || 1);
        const pageSize = Math.max(1, parseInt(limit, 10) || 10);

        const match = {};
        if (topic) {
            try { match.topicId = mongoose.Types.ObjectId(topic); } catch(e){ /* ignore invalid id */ }
        }
        if (priceMin || priceMax) {
            match.price = {};
            if (priceMin) match.price.$gte = Number(priceMin);
            if (priceMax) match.price.$lte = Number(priceMax);
        }
        if (search) {
            match.name = { $regex: search, $options: 'i' };
        }

        const sortStage = (sort === 'ascending') ? { price: 1 } : { createdOn: -1 };

        const pipeline = [
            { $match: match },
            {
                $lookup: {
                    from: 'topics',
                    localField: 'topicId',
                    foreignField: '_id',
                    as: 'topic'
                }
            },
            { $unwind: { path: '$topic', preserveNullAndEmptyArrays: true } },
            {
                $lookup: {
                    from: 'coursespeakers',
                    localField: '_id',
                    foreignField: 'courseId',
                    as: 'course_speakers'
                }
            },
            {
                $lookup: {
                    from: 'speakers',
                    localField: 'course_speakers.speakerId',
                    foreignField: '_id',
                    as: 'speakers'
                }
            },
            {
                $project: {
                    name: 1,
                    price: 1,
                    createdOn: 1,
                    topic: { _id: '$topic._id', name: '$topic.name' },
                    speakers: { $map: { input: '$speakers', as: 's', in: { _id: '$$s._id', name: '$$s.name' } } }
                }
            },
            { $sort: sortStage },
            {
                $facet: {
                    data: [
                        { $skip: (pageNum - 1) * pageSize },
                        { $limit: pageSize }
                    ],
                    totalCount: [
                        { $count: 'count' }
                    ]
                }
            }
        ];

        const resAgg = await Course.aggregate(pipeline).allowDiskUse(true);
        const docs = (resAgg[0] && resAgg[0].data) || [];
        const total = (resAgg[0] && resAgg[0].totalCount[0] && resAgg[0].totalCount[0].count) || 0;
        const pages = Math.ceil(total / pageSize);

        return res.json({ data: docs, total, page: pageNum, pages });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Server error' });
    }
}

async function getCourse(req, res) {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid id' });

        const course = await Course.findById(id).lean();
        if (!course) return res.status(404).json({ error: 'Not found' });

        const topic = await Topic.findById(course.topicId).lean();
        const cs = await CourseSpeaker.find({ courseId: course._id }).populate('speakerId').lean();

        course.topic = topic ? { _id: topic._id, name: topic.name } : null;
        course.speakers = cs.map(c => ({ _id: c.speakerId._id, name: c.speakerId.name }));

        return res.json(course);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Server error' });
    }
}

module.exports = { listCourses, getCourse };
