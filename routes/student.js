const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

router.get('/', (req, res) => {
  res.render('student/home', { result: null, error: null });
});

router.post('/result', async (req, res) => {
  try {
    const student = await Student.findOne({
      rollNumber: req.body.rollNumber
    });
    if (!student) {
      return res.render('student/home', {
        result: null,
        error: 'Roll number not found'
      });
    }
    res.render('student/result', { student });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;