const express = require('express');
const router = express.Router();
const {
  createTrain,
  getAllTrains,
  getTrainById,
  updateTrain,
  deleteTrain
} = require('../controllers/trainController');

// POST /trains → Create new train
router.post('/', createTrain);

// GET /trains → Get all trains
router.get('/', getAllTrains);

// GET /trains/:id → Get train by ID
router.get('/:id', getTrainById);

// PUT /trains/:id → Update train
router.put('/:id', updateTrain);

// DELETE /trains/:id → Delete train
router.delete('/:id', deleteTrain);

module.exports = router;
