const Topic = require('../models/Topic');

exports.getTopics = async (req, res) => {
    try {
        const topics = await Topic.find().sort({ name: 1 });
        res.status(200).json({
            success: true,
            topics,
        });
    } catch (error) {
        console.error('Error fetching topics:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch topics',
        });
    }
};
