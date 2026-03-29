const mongoose = require('mongoose');

const buildSchema = new mongoose.Schema({
    title: String,
    description: String,
    category: String,
    imageUrl: String,
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    likes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Build', buildSchema);