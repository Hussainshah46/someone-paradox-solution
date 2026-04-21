// Simple custom validation middleware
exports.validateProblem = (req, res, next) => {
  const { title, description, category, location } = req.body;
  const errors = [];

  if (!title) errors.push('Title is required');
  if (!description) errors.push('Description is required');
  if (!category) errors.push('Category is required');
  if (!location || !location.address) errors.push('Location address is required');

  if (errors.length > 0) {
    return res.status(400).json({ success: false, error: errors });
  }

  next();
};

exports.validateRegister = (req, res, next) => {
  const { username, email, password } = req.body;
  const errors = [];

  if (!username) errors.push('Username is required');
  if (!email) errors.push('Email is required');
  if (!password || password.length < 6) errors.push('Password must be at least 6 characters');

  if (errors.length > 0) {
    return res.status(400).json({ success: false, error: errors });
  }

  next();
};
