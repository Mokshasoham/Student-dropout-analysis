const mongoose = require('mongoose');

const dropoutSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true,
  },
  enrollmentId: {
    type: String,
    required: true,
  },
  dropoutDate: {
    type: Date,
    required: true,
  },
  dropoutSemester: {
    type: Number,
    required: true,
  },
  dropoutYear: {
    type: Number,
    required: true,
  },
  reason: {
    type: String,
    enum: [
      'Financial',
      'Academic',
      'Personal',
      'Health',
      'Family',
      'Other'
    ],
  },
  description: {
    type: String,
  },
  university: {
    type: String,
    required: true,
  },
  college: {
    type: String,
    required: true,
  },
  gender: {
    type: String,
    required: true,
  },
  caste: {
    type: String,
    required: true,
  },
  area: {
    type: String,
    required: true,
  },
  region: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Dropout', dropoutSchema);
