// Input validation schemas
const validateStudent = (req, res, next) => {
  const { enrollmentId, name, gender, caste, university, college, area } = req.body;

  if (!enrollmentId || !name || !gender || !caste || !university || !college || !area) {
    return res.status(400).json({ message: 'Please fill in all required fields' });
  }

  if (!['Male', 'Female', 'Other'].includes(gender)) {
    return res.status(400).json({ message: 'Invalid gender value' });
  }

  if (!['General', 'OBC', 'SC', 'ST'].includes(caste)) {
    return res.status(400).json({ message: 'Invalid caste value' });
  }

  if (!['Urban', 'Rural', 'Semi-Urban'].includes(area)) {
    return res.status(400).json({ message: 'Invalid area value' });
  }

  next();
};

const validateDropout = (req, res, next) => {
  const { enrollmentId, dropoutDate, dropoutYear, university, college, gender, caste, area } = req.body;

  if (!enrollmentId || !dropoutDate || !dropoutYear || !university || !college || !gender || !caste || !area) {
    return res.status(400).json({ message: 'Please fill in all required fields' });
  }

  if (!['Male', 'Female', 'Other'].includes(gender)) {
    return res.status(400).json({ message: 'Invalid gender value' });
  }

  if (!['General', 'OBC', 'SC', 'ST'].includes(caste)) {
    return res.status(400).json({ message: 'Invalid caste value' });
  }

  if (!['Urban', 'Rural', 'Semi-Urban'].includes(area)) {
    return res.status(400).json({ message: 'Invalid area value' });
  }

  next();
};

module.exports = { validateStudent, validateDropout };
