const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
    rollNumber: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    exam: { type: String, required: true },
    marks: { type: String, required: true },
    percentage: { type: String, required: true },
    grade: { type: String, required: true },
    status: { type: String, required: true }
});

module.exports = mongoose.model('Result', resultSchema);