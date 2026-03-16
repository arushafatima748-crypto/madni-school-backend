const express = require('express');
const router = express.Router();
const Result = require('../models/Result');

router.get('/', async (req, res) => {
    try {
        const { roll, exam } = req.query;
        const result = await Result.findOne({ rollNumber: roll, exam: exam });

        if (!result) {
            return res.json({ found: false });
        }

        res.json({
            found: true,
            name: result.name,
            marks: result.marks,
            percentage: result.percentage,
            grade: result.grade,
            status: result.status
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
});

router.post('/', async (req, res) => {
    try {
        const { rollNumber, name, exam, marks, percentage, grade, status } = req.body;
        const newResult = new Result({ rollNumber, name, exam, marks, percentage, grade, status });
        await newResult.save();
        res.status(201).json({ message: 'Result added successfully' });

    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;