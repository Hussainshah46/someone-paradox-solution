// models/Report.js
const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  uniqueId: { type: String, unique: true },
  
  // Basic Information
  title: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, required: true, minlength: 50, maxlength: 1000 },
  category: { 
    type: String, 
    enum: ['infrastructure', 'environment', 'safety', 'health', 'education', 'technology', 'social', 'other'],
    required: true 
  },
  urgency: { 
    type: String, 
    enum: ['Urgent', 'High', 'Medium', 'Low', 'Very Low'],
    default: 'Medium'
  },
  urgencyLevel: { type: Number, min: 1, max: 5, default: 3 },
  
  // Location Data
  location: {
    address: { type: String, required: true },
    details: { type: String },
    ward: { type: String },
    coordinates: {
      lat: { type: Number },
      lng: { type: Number }
    },
    city: { type: String, default: 'Mardan' }
  },
  
  // Media Files
  media: [{
    type: { type: String, enum: ['image', 'video', 'voice'], required: true },
    url: { type: String, required: true },
    filename: String,
    size: Number,
    mimeType: String,
    hash: String,
    uploadedAt: { type: Date, default: Date.now }
  }],
  
  // Creator Information
  createdBy: {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    username: { type: String },
    name: { type: String },
    isAnonymous: { type: Boolean, default: false }
  },
  
  // Activation System
  status: {
    type: String,
    enum: ['draft', 'pending', 'dormant', 'activating', 'active', 'in_progress', 'completed', 'abandoned'],
    default: 'pending'
  },
  
  requiredActivators: { type: Number, default: 3 },
  currentActivators: { type: Number, default: 1 },
  
  activators: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    username: String,
    role: { type: String, enum: ['founder', 'follower', 'validator'], default: 'follower' },
    commitmentLevel: { type: Number, min: 1, max: 5, default: 1 },
    joinedAt: { type: Date, default: Date.now },
    signature: String
  }],
  
  // Terms Agreement
  termsAccepted: {
    problemReal: { type: Boolean, required: true, default: false },
    communityGuidelines: { type: Boolean, required: true, default: false },
    trustScoreAcknowledged: { type: Boolean, required: true, default: false }
  },
  
  // Timestamps
  draftSavedAt: Date,
  submittedAt: Date,
  activatedAt: Date,
  completedAt: Date,
  expiresAt: { type: Date, default: () => new Date(+new Date() + 7*24*60*60*1000) },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Generate unique ID before saving
reportSchema.pre('save', async function(next) {
  if (!this.uniqueId) {
    const date = new Date();
    const dateStr = date.toISOString().split('T')[0].replace(/-/g, '');
    const count = await mongoose.model('Report').countDocuments();
    this.uniqueId = `PRB-${dateStr}-${String(count + 1).padStart(4, '0')}`;
  }
  
  // Update urgency level based on urgency string
  const urgencyMap = { 'Urgent': 5, 'High': 4, 'Medium': 3, 'Low': 2, 'Very Low': 1 };
  this.urgencyLevel = urgencyMap[this.urgency] || 3;
  
  // Update status based on activators count
  this.currentActivators = this.activators.length;
  if (this.currentActivators === 0) this.status = 'dormant';
  else if (this.currentActivators > 0 && this.currentActivators < this.requiredActivators) this.status = 'activating';
  else if (this.currentActivators >= this.requiredActivators && this.status !== 'completed') this.status = 'active';
  
  // Check if expired
  if (this.status === 'dormant' && new Date() > this.expiresAt) {
    this.status = 'abandoned';
  }
  
  next();
});

// Indexes for faster queries
reportSchema.index({ status: 1, createdAt: -1 });
reportSchema.index({ 'createdBy.userId': 1 });
reportSchema.index({ category: 1 });
reportSchema.index({ urgencyLevel: -1 });
reportSchema.index({ expiresAt: 1 });

module.exports = mongoose.model('Report', reportSchema);
