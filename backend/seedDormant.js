const mongoose = require('mongoose');
const Problem = require('./models/Problem');
require('dotenv').config();

const dormantProblems = [
  {
    title: "Broken water pipe in Mardan City",
    description: "A large water pipe has burst near the main bazaar, wasting thousands of gallons of clean water and flooding the nearby shops.",
    category: "environment",
    status: "dormant",
    location: {
      address: "Main Bazaar, Mardan",
      coordinates: { lat: 34.1986, lng: 72.0451 }
    },
    creator: { userId: "69e69a583891c5445a9e87e2", username: "DemoUser" },
    activators: [
      { userId: "69e69a583891c5445a9e87e2", username: "DemoUser", role: "founder" }
    ],
    requiredActivators: 3,
    urgency: "High"
  },
  {
    title: "Street lights out near University Gate",
    description: "The street lights from the main road to the university gate have been out for a week, making it dangerous for students at night.",
    category: "infrastructure",
    status: "dormant",
    location: {
      address: "University Road, Mardan",
      coordinates: { lat: 34.2001, lng: 72.0231 }
    },
    creator: { userId: "69e69a583891c5445a9e87e2", username: "DemoUser" },
    activators: [
      { userId: "69e69a583891c5445a9e87e2", username: "DemoUser", role: "founder" },
      { userId: "user2", username: "StudentA", role: "documenter" }
    ],
    requiredActivators: 3,
    urgency: "Medium"
  },
  {
    title: "Garbage dump near public park",
    description: "People are dumping trash right outside the community park. It's smelling bad and attracting pests.",
    category: "environment",
    status: "dormant",
    location: {
      address: "Sector 4, Mardan",
      coordinates: { lat: 34.2123, lng: 72.0345 }
    },
    creator: { userId: "69e69a583891c5445a9e87e2", username: "DemoUser" },
    activators: [],
    requiredActivators: 3,
    urgency: "Medium"
  }
];

const seedDormant = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/someone_db');
    console.log('MongoDB Connected...');
    
    // We don't want to delete all problems, just add these dormant ones
    await Problem.insertMany(dormantProblems);
    
    console.log('Dormant problems seeded!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDormant();
