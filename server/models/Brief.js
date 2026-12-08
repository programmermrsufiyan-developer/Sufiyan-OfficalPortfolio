const mongoose = require('mongoose');

const briefSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  budget: { type: String, required: true },
  message: { type: String, required: true },
  projectType: { type: String, required: true }, 
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Brief', briefSchema);