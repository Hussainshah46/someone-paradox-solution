const Category = require('../models/Category');
const asyncHandler = require('../middleware/asyncHandler');

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
exports.getCategories = asyncHandler(async (req, res, next) => {
  const categories = await Category.find({ isActive: true }).sort({ order: 1 });
  
  res.status(200).json({
    success: true,
    count: categories.length,
    categories: categories.map(cat => ({
      id: cat._id,
      name: cat.name,
      displayName: cat.displayName,
      icon: cat.icon,
      subtitle: cat.subtitle
    }))
  });
});
