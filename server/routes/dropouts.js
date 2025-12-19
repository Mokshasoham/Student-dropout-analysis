const express = require('express');
const authMiddleware = require('../middleware/auth');
const {
  getAllDropouts,
  getDropoutById,
  createDropout,
  updateDropout,
  deleteDropout,
} = require('../controllers/dropoutController');

const router = express.Router();

router.get('/', authMiddleware, getAllDropouts);
router.get('/:id', authMiddleware, getDropoutById);
router.post('/', authMiddleware, createDropout);
router.put('/:id', authMiddleware, updateDropout);
router.delete('/:id', authMiddleware, deleteDropout);

module.exports = router;
