const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  enrollmentId: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
  },
  phone: {
    type: String,
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: true,
  },
  age: {
    type: Number,
  },
  caste: {
    type: String,
    enum: ['General', 'OBC', 'SC', 'ST', 'Other'],
    required: true,
  },
  university: {
    type: String,
    required: true,
  },
  college: {
    type: String,
    required: true,
  },
  course: {
    type: String,
    required: true,
  },
  area: {
    type: String,
    enum: ['Urban', 'Rural', 'Semi-Urban'],
    required: true,
  },
  region: {
    type: String,
  },
  enrollmentYear: {
    type: Number,
    required: true,
  },
  semester: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'Dropped', 'Graduated'],
    default: 'Active',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Student', studentSchema);
