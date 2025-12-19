const express = require('express');
const authMiddleware = require('../middleware/auth');
const {
  getDropoutStats,
  getDropoutByUniversity,
  getDropoutByGender,
  getDropoutByCaste,
  getDropoutByArea,
  getDropoutByYearAndSemester,
  getDropoutTrends,
  getHighRiskGroups,
} = require('../controllers/analyticsController');

const router = express.Router();

router.get('/stats', authMiddleware, getDropoutStats);
router.get('/by-university', authMiddleware, getDropoutByUniversity);
router.get('/by-gender', authMiddleware, getDropoutByGender);
router.get('/by-caste', authMiddleware, getDropoutByCaste);
router.get('/by-area', authMiddleware, getDropoutByArea);
router.get('/by-year-semester', authMiddleware, getDropoutByYearAndSemester);
router.get('/trends', authMiddleware, getDropoutTrends);
router.get('/high-risk-groups', authMiddleware, getHighRiskGroups);

module.exports = router;
