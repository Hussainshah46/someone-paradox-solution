// models/Draft.js
const mongoose = require('mongoose');

const draftSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  
  // Draft Data (same structure as Report but not validated)
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  category: { type: String, default: '' },
  urgency: { type: String, default: 'Medium' },
  
  location: {
    address: { type: String, default: '' },
    details: { type: String, default: '' },
    ward: { type: String, default: '' },
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  
  media: [{
    type: String,
    url: String,
    filename: String,
    uploadedAt: Date
  }],
  
  isAnonymous: { type: Boolean, default: false },
  termsAccepted: {
    problemReal: { type: Boolean, default: false },
    communityGuidelines: { type: Boolean, default: false },
    trustScoreAcknowledged: { type: Boolean, default: false }
  },
  
  currentStep: { type: Number, default: 1 },
  
  lastSavedAt: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now }
});

// Auto-update lastSavedAt
draftSchema.pre('save', function(next) {
  this.lastSavedAt = new Date();
  next();
});

// Only keep latest 10 drafts per user
draftSchema.index({ userId: 1, lastSavedAt: -1 });

module.exports = mongoose.model('Draft', draftSchema);
