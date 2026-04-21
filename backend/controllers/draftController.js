const Draft = require('../models/Draft');
const asyncHandler = require('../middleware/asyncHandler');

// @desc    Get user draft
// @route   GET /api/drafts/:userId
// @access  Public
exports.getDraft = asyncHandler(async (req, res, next) => {
  const draft = await Draft.findOne({ userId: req.params.userId }).sort({ lastSavedAt: -1 });

  if (!draft) {
    return res.status(200).json({ success: true, data: null });
  }

  res.status(200).json({ success: true, data: draft });
});

// @desc    Save draft
// @route   POST /api/drafts
// @access  Public
exports.saveDraft = asyncHandler(async (req, res, next) => {
  const { userId } = req.body;

  let draft = await Draft.findOne({ userId });

  if (draft) {
    draft = await Draft.findOneAndUpdate({ userId }, req.body, {
      new: true,
      runValidators: true
    });
  } else {
    draft = await Draft.create(req.body);
  }

  res.status(200).json({ success: true, data: draft });
});

// @desc    Delete draft
// @route   DELETE /api/drafts/:userId
// @access  Public
exports.deleteDraft = asyncHandler(async (req, res, next) => {
  await Draft.findOneAndDelete({ userId: req.params.userId });
  res.status(200).json({ success: true, data: {} });
});
