const Dropout = require('../models/Dropout');
const Student = require('../models/Student');

exports.getDropoutStats = async (req, res) => {
  try {
    const stats = await Dropout.aggregate([
      {
        $group: {
          _id: null,
          totalDropouts: { $sum: 1 },
          averageAge: { $avg: '$studentId.age' },
        },
      },
    ]);

    res.json(stats[0] || { totalDropouts: 0 });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getDropoutByUniversity = async (req, res) => {
  try {
    const data = await Dropout.aggregate([
      {
        $group: {
          _id: '$university',
          count: { $sum: 1 },
        },
      },
      {
        $sort: { count: -1 },
      },
    ]);

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getDropoutByGender = async (req, res) => {
  try {
    const data = await Dropout.aggregate([
      {
        $group: {
          _id: '$gender',
          count: { $sum: 1 },
        },
      },
    ]);

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getDropoutByCaste = async (req, res) => {
  try {
    const data = await Dropout.aggregate([
      {
        $group: {
          _id: '$caste',
          count: { $sum: 1 },
        },
      },
    ]);

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getDropoutByArea = async (req, res) => {
  try {
    const data = await Dropout.aggregate([
      {
        $group: {
          _id: '$area',
          count: { $sum: 1 },
        },
      },
    ]);

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getDropoutByYearAndSemester = async (req, res) => {
  try {
    const data = await Dropout.aggregate([
      {
        $group: {
          _id: {
            year: '$dropoutYear',
            semester: '$dropoutSemester',
          },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { '_id.year': 1, '_id.semester': 1 },
      },
    ]);

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getDropoutTrends = async (req, res) => {
  try {
    const data = await Dropout.aggregate([
      {
        $group: {
          _id: '$dropoutYear',
          count: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getHighRiskGroups = async (req, res) => {
  try {
    const data = await Dropout.aggregate([
      {
        $group: {
          _id: {
            university: '$university',
            gender: '$gender',
            caste: '$caste',
          },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { count: -1 },
      },
      {
        $limit: 20,
      },
    ]);

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
