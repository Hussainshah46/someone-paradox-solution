const Report = require('../models/Report');
const asyncHandler = require('../middleware/asyncHandler');

// @desc    Get all reports
// @route   GET /api/reports
// @access  Public
exports.getReports = asyncHandler(async (req, res, next) => {
  const reports = await Report.find().sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: reports.length, data: reports });
});

// @desc    Get single report
// @route   GET /api/reports/:id
// @access  Public
exports.getReportById = asyncHandler(async (req, res, next) => {
  const report = await Report.findById(req.params.id);

  if (!report) {
    return res.status(404).json({ success: false, error: 'Report not found' });
  }

  res.status(200).json({ success: true, data: report });
});

// @desc    Create new report
// @route   POST /api/reports
// @access  Public
exports.createReport = asyncHandler(async (req, res, next) => {
  // Add user to req.body if not present (using demo user for now)
  if (!req.body.createdBy) {
    req.body.createdBy = {
      userId: "69e69a583891c5445a9e87e2",
      username: "DemoUser"
    };
  }

  const report = await Report.create(req.body);
  
  // Emit socket event
  req.app.get('io').emit('newReport', report);

  res.status(201).json({ success: true, data: report });
});

// @desc    Add activator to report
// @route   POST /api/reports/:id/activate
// @access  Public
exports.addActivator = asyncHandler(async (req, res, next) => {
  const report = await Report.findById(req.params.id);

  if (!report) {
    return res.status(404).json({ success: false, error: 'Report not found' });
  }

  const { userId, username, role } = req.body;
  
  // Check if user already joined
  const isJoined = report.activators.some(a => a.userId.toString() === userId);
  if (isJoined) {
    return res.status(400).json({ success: false, error: 'User already committed' });
  }

  report.activators.push({
    userId,
    username,
    role: role || 'follower'
  });

  await report.save();
  req.app.get('io').emit('reportUpdated', report);

  res.status(200).json({ success: true, data: report });
});
