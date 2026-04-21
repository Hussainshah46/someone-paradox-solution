const Problem = require('../models/Problem');
const asyncHandler = require('../middleware/asyncHandler');

// @desc    Get all problems
// @route   GET /api/problems
// @access  Public
exports.getProblems = asyncHandler(async (req, res, next) => {
  const problems = await Problem.find().sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: problems.length, data: problems });
});

// @desc    Get single problem
// @route   GET /api/problems/:id
// @access  Public
exports.getProblem = asyncHandler(async (req, res, next) => {
  const problem = await Problem.findById(req.params.id);

  if (!problem) {
    return res.status(404).json({ success: false, error: 'Problem not found' });
  }

  res.status(200).json({ success: true, data: problem });
});

// @desc    Create new problem
// @route   POST /api/problems
// @access  Public (should be private in prod)
exports.createProblem = asyncHandler(async (req, res, next) => {
  const problem = await Problem.create(req.body);
  
  // Emit socket event (access io from req)
  req.app.get('io').emit('newProblem', problem);

  res.status(201).json({ success: true, data: problem });
});

// @desc    Join/Activate a problem
// @route   POST /api/problems/:id/activate
// @access  Public
exports.activateProblem = asyncHandler(async (req, res, next) => {
  const problem = await Problem.findById(req.params.id);

  if (!problem) {
    return res.status(404).json({ success: false, error: 'Problem not found' });
  }

  // Check if user already joined
  const { userId, username, role } = req.body;
  const isJoined = problem.activators.some(a => a.userId === userId);

  if (isJoined) {
    return res.status(400).json({ success: false, error: 'User already committed to this problem' });
  }

  // Add activator
  problem.activators.push({
    userId,
    username,
    role: role || 'documenter'
  });

  // Check if activation threshold met
  if (problem.activators.length >= problem.requiredActivators && problem.status === 'dormant') {
    problem.status = 'active';
    
    // Auto-generate roadmap
    problem.milestones = [
      { title: 'Evidence Collection', description: 'Gather photos and videos of the issue' },
      { title: 'Community Proposal', description: 'Draft a solution plan' },
      { title: 'Stakeholder Outreach', description: 'Contact relevant authorities' },
      { title: 'Execution', description: 'Perform the necessary action' },
      { title: 'Verification', description: 'Third-party proof of resolution' }
    ];

    problem.updates.push({
      user: 'System',
      content: 'Problem has been ACTIVATED by the community! Roadmap generated.',
      type: 'system'
    });
  }

  await problem.save();
  req.app.get('io').emit('problemUpdated', problem);

  res.status(200).json({ success: true, data: problem });
});

// @desc    Update milestone status
// @route   PUT /api/problems/:id/milestones/:mid
// @access  Public
exports.updateMilestone = asyncHandler(async (req, res, next) => {
  const problem = await Problem.findById(req.params.id);

  if (!problem) {
    return res.status(404).json({ success: false, error: 'Problem not found' });
  }

  const milestone = problem.milestones.id(req.params.mid);
  if (!milestone) {
    return res.status(404).json({ success: false, error: 'Milestone not found' });
  }

  const { status, proofUrl, proofHash, userId } = req.body;
  
  milestone.status = status;
  if (proofUrl) milestone.proofUrl = proofUrl;
  if (proofHash) milestone.proofHash = proofHash;
  
  if (status === 'completed') {
    milestone.completedAt = Date.now();
    milestone.completedBy = userId; // Assuming direct ID for now
  }

  // Check if all milestones completed
  const allCompleted = problem.milestones.every(m => m.status === 'completed');
  if (allCompleted) {
    problem.status = 'completed';
    problem.updates.push({
      user: 'System',
      content: 'CONGRATULATIONS! This problem has been officially solved.',
      type: 'system'
    });
  } else {
    problem.status = 'in_progress';
  }

  await problem.save();
  req.app.get('io').emit('problemUpdated', problem);

  res.status(200).json({ success: true, data: problem });
});
