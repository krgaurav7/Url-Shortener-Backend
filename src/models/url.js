const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
  original_url: { type: String, required: true },
  short_code: { type: String, unique: true, sparse: true },
  clicks: { type: Number, default: 0 },
}, {
  timestamps: { createdAt: 'created_at', updatedAt: false },
});

const Url = mongoose.model('Url', urlSchema);

module.exports = Url;
