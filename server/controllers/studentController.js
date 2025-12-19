const Student = require('../models/Student');

exports.getAllStudents = async (req, res) => {
  try {
    const { university, gender, caste, area, limit = 50, skip = 0 } = req.query;
    const filter = {};

    if (university) filter.university = university;
    if (gender) filter.gender = gender;
    if (caste) filter.caste = caste;
    if (area) filter.area = area;

    const students = await Student.find(filter)
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    const total = await Student.countDocuments(filter);

    res.json({ students, total });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createStudent = async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Invalid student data' });
  }
};

exports.updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Invalid student data' });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json({ message: 'Student deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
