// models/MediaFile.js
const mongoose = require('mongoose');

const mediaFileSchema = new mongoose.Schema({
  reportId: { type: mongoose.Schema.Types.ObjectId, ref: 'Report' },
  
  filename: { type: String, required: true },
  originalName: { type: String, required: true },
  type: { type: String, enum: ['image', 'video', 'voice'], required: true },
  mimeType: { type: String, required: true },
  size: { type: Number, required: true },
  
  url: { type: String, required: true },
  thumbnailUrl: String,
  hash: { type: String, unique: true },
  
  metadata: {
    width: Number,
    height: Number,
    duration: Number, // for videos/voice
    gpsLocation: {
      lat: Number,
      lng: Number
    },
    deviceInfo: String,
    timestamp: Date
  },
  
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  uploadedAt: { type: Date, default: Date.now },
  
  isProcessed: { type: Boolean, default: false },
  blockchainHash: String,
  
  createdAt: { type: Date, default: Date.now }
});

mediaFileSchema.index({ reportId: 1 });
mediaFileSchema.index({ hash: 1 }, { unique: true });

module.exports = mongoose.model('MediaFile', mediaFileSchema);
