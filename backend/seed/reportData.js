// seed/reportData.js
const mongoose = require('mongoose');
const Category = require('../models/Category');

const seedCategories = async () => {
  const categories = [
    { name: 'infrastructure', displayName: '🏗️ Infrastructure', subtitle: 'Roads, lights, buildings', order: 1 },
    { name: 'environment', displayName: '🌳 Environment', subtitle: 'Waste, water, trees', order: 2 },
    { name: 'safety', displayName: '🚨 Safety', subtitle: 'Crime, accidents, hazards', order: 3 },
    { name: 'health', displayName: '🏥 Health', subtitle: 'Hospitals, cleanliness', order: 4 },
    { name: 'education', displayName: '📚 Education', subtitle: 'Schools, libraries', order: 5 },
    { name: 'technology', displayName: '📱 Technology', subtitle: 'Internet, connectivity', order: 6 },
    { name: 'social', displayName: '🤝 Social', subtitle: 'Community issues', order: 7 },
    { name: 'other', displayName: '❓ Other', subtitle: '', order: 8 }
  ];
  
  for (const cat of categories) {
    await Category.findOneAndUpdate(
      { name: cat.name },
      cat,
      { upsert: true, new: true }
    );
  }
  
  console.log('✅ Categories seeded');
};

module.exports = { seedCategories };
