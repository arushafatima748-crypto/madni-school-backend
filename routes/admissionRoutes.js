const express = require('express');
const router = express.Router();
const Admission = require('../models/Admission');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function(req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

router.post('/', upload.single('documents'), async (req, res) => {
    try {
        const { student_name, father_name, dob, gender, course, phone, email, address, additional_info } = req.body;
        const documentPath = req.file ? req.file.path : '';

        const newAdmission = new Admission({
            student_name, father_name, dob, gender, course, phone, email, address,
            document_path: documentPath, additional_info
        });

        await newAdmission.save();
        res.status(201).json({ message: 'Application submitted successfully' });

    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
});

router.get('/', async (req, res) => {
    try {
        const admissions = await Admission.find().sort({ submittedAt: -1 });
        res.json(admissions);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;