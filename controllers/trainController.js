const Train = require('../models/Train');


// Create new train
exports.createTrain = async (req, res) => {
  try {
    const train = new Train(req.body);
    const savedTrain = await train.save();
    res.status(201).json(savedTrain);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all trains
exports.getAllTrains = async (req, res) => {
  try {
    const trains = await Train.find();
    res.json(trains);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get train by ID
exports.getTrainById = async (req, res) => {
  try {
    const train = await Train.findById(req.params.id);
    if (!train) return res.status(404).json({ error: 'Train not found' });
    res.json(train);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update train
exports.updateTrain = async (req, res) => {
  try {
    const updated = await Train.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Train not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete train
exports.deleteTrain = async (req, res) => {
  try {
    const deleted = await Train.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Train not found' });
    res.json({ message: 'Train deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
