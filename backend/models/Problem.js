const mongoose = require('mongoose');

const MilestoneSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  status: { 
    type: String, 
    enum: ['pending', 'in_progress', 'completed', 'blocked'], 
    default: 'pending' 
  },
  proofUrl: { type: String }, // URL to image/video proof
  proofHash: { type: String }, // Blockchain hash
  completedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  completedAt: { type: Date },
}, { timestamps: true });

const UpdateSchema = new mongoose.Schema({
  user: { type: String, required: true }, // For hackathon speed, keeping name/id
  content: { type: String, required: true },
  type: { type: String, enum: ['text', 'image', 'system'], default: 'text' },
  imageUrl: { type: String }
}, { timestamps: true });

const ProblemSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, 'Please add a title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: { 
    type: String, 
    required: [true, 'Please add a description'],
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  category: {
    type: String,
    required: [true, 'Please select a category'],
    enum: ['infrastructure', 'safety', 'health', 'environment', 'education', 'other']
  },
  status: {
    type: String,
    enum: ['dormant', 'active', 'in_progress', 'completed', 'archived'],
    default: 'dormant'
  },
  location: {
    address: { type: String, required: true },
    coordinates: {
      lat: { type: Number },
      lng: { type: Number }
    }
  },
  creator: {
    userId: { type: String, required: true },
    username: { type: String, required: true }
  },
  activators: [{
    userId: { type: String },
    username: { type: String },
    role: { type: String, enum: ['founder', 'documenter', 'executor', 'verifier'] },
    committedAt: { type: Date, default: Date.now }
  }],
  requiredActivators: { 
    type: Number, 
    default: 3 
  },
  milestones: [MilestoneSchema],
  media: [{
    url: { type: String, required: true },
    type: { type: String, enum: ['image', 'video'], required: true },
    name: { type: String }
  }],
  updates: [UpdateSchema],
  votes: {
    up: { type: Number, default: 0 },
    down: { type: Number, default: 0 }
  },
  isVerifiedOnChain: { type: Boolean, default: false }
}, { 
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for activation percentage
ProblemSchema.virtual('activationProgress').get(function() {
  return Math.min(100, (this.activators.length / this.requiredActivators) * 100);
});

module.exports = mongoose.model('Problem', ProblemSchema);
