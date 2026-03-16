const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
    icon: { type: String, default: 'newspaper' },
    date: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    fullMessage: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('News', newsSchema);