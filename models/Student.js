const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  rollNumber: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  marks: {
    math: Number,
    science: Number,
    english: Number,
    history: Number,
    computer: Number
  }
});

module.exports = mongoose.model('Student', studentSchema);