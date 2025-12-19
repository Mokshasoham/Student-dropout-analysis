const Dropout = require('../models/Dropout');

exports.getAllDropouts = async (req, res) => {
  try {
    const { university, gender, caste, area, year, limit = 50, skip = 0 } = req.query;
    const filter = {};

    if (university) filter.university = university;
    if (gender) filter.gender = gender;
    if (caste) filter.caste = caste;
    if (area) filter.area = area;
    if (year) filter.dropoutYear = parseInt(year);

    const dropouts = await Dropout.find(filter)
      .populate('studentId')
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    const total = await Dropout.countDocuments(filter);

    res.json({ dropouts, total });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getDropoutById = async (req, res) => {
  try {
    const dropout = await Dropout.findById(req.params.id).populate('studentId');
    if (!dropout) {
      return res.status(404).json({ message: 'Dropout record not found' });
    }
    res.json(dropout);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.createDropout = async (req, res) => {
  try {
    const dropout = new Dropout(req.body);
    await dropout.save();
    res.status(201).json(dropout);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Invalid dropout data' });
  }
};

exports.updateDropout = async (req, res) => {
  try {
    const dropout = await Dropout.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!dropout) {
      return res.status(404).json({ message: 'Dropout record not found' });
    }
    res.json(dropout);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Invalid dropout data' });
  }
};

exports.deleteDropout = async (req, res) => {
  try {
    const dropout = await Dropout.findByIdAndDelete(req.params.id);
    if (!dropout) {
      return res.status(404).json({ message: 'Dropout record not found' });
    }
    res.json({ message: 'Dropout record deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
