require('dotenv').config();
const mongoose = require('mongoose');
const Problem = require('../models/Problem');

const seedProblems = [
  {
    title: "Hazardous Open Manhole near Girls Hostel",
    description: "There is an open manhole on the main pathway between the Girls Hostel and the Library. It's especially dangerous at night. Multiple students have reported near-misses.",
    category: "safety",
    status: "dormant",
    location: {
      address: "Pathway between Girls Hostel and Library, AWKUM",
      coordinates: { lat: 34.192, lng: 72.015 }
    },
    creator: { userId: "user_seed_1", username: "Student_Safe" },
    activators: [
      { userId: "user_seed_1", username: "Student_Safe", role: "founder" }
    ],
    requiredActivators: 3
  },
  {
    title: "Broken Water Filtration Plant - CS Dept",
    description: "The main water filtration plant in the Computer Science department is leaking and the water smells metallic. Students are forced to buy expensive bottled water.",
    category: "health",
    status: "active",
    location: {
      address: "Ground Floor, CS Department, AWKUM",
      coordinates: { lat: 34.195, lng: 72.011 }
    },
    creator: { userId: "user_seed_2", username: "Hamza_CS" },
    activators: [
      { userId: "user_seed_2", username: "Hamza_CS", role: "founder" },
      { userId: "user_seed_3", username: "Ali_Dev", role: "documenter" },
      { userId: "user_seed_4", username: "Sara_QA", role: "verifier" }
    ],
    requiredActivators: 3,
    milestones: [
      { title: "Evidence Collection", status: "completed", completedAt: new Date() },
      { title: "Community Proposal", status: "pending" },
      { title: "Stakeholder Outreach", status: "pending" }
    ]
  },
  {
    title: "Waste Accumulation at Cafeteria Entrance",
    description: "Trash bins are overflowing at the main cafeteria entrance. This is attracting stray animals and creating an unhygienic environment for dining.",
    category: "environment",
    status: "in_progress",
    location: {
      address: "Main Cafeteria, AWKUM",
      coordinates: { lat: 34.194, lng: 72.012 }
    },
    creator: { userId: "user_seed_5", username: "Eco_Warrior" },
    activators: [
      { userId: "user_seed_5", username: "Eco_Warrior", role: "founder" },
      { userId: "user_seed_6", username: "Zain_Green", role: "executor" },
      { userId: "user_seed_7", username: "Nida_Bio", role: "verifier" }
    ],
    requiredActivators: 3,
    milestones: [
      { title: "Evidence Collection", status: "completed", completedAt: new Date() },
      { title: "Community Proposal", status: "completed", completedAt: new Date() },
      { title: "Stakeholder Outreach", status: "in_progress" }
    ]
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/someone_db');
    console.log('🌱 Connected to MongoDB for seeding...');

    await Problem.deleteMany();
    console.log('🗑️  Existing data cleared.');

    await Problem.insertMany(seedProblems);
    console.log('✅ Database Seeded Successfully!');

    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
