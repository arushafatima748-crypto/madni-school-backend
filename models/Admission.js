const mongoose = require('mongoose');

const admissionSchema = new mongoose.Schema({
    student_name: { type: String, required: true },
    father_name: { type: String, required: true },
    dob: { type: Date, required: true },
    gender: { type: String, enum: ['male', 'female'], required: true },
    course: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    address: { type: String, required: true },
    document_path: { type: String },
    additional_info: { type: String },
    status: { type: String, default: 'pending' },
    submittedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Admission', admissionSchema);