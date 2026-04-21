const mongoose = require('mongoose');
const Problem = require('./models/Problem');
const User = require('./models/User');
const { seedCategories } = require('./seed/reportData');

const seedData = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/someone_db');
    console.log('Connected to MongoDB for seeding...');

    // Seed Categories
    await seedCategories();

    // Clear existing data
    await Problem.deleteMany();
    await User.deleteMany();

    // Create a demo user
    const user = await User.create({
      username: 'DemoUser',
      email: 'demo@example.com',
      password: 'password123', // Will be hashed by pre-save hook
      reputation: 150,
      contributions: { reported: 5, activated: 3, solved: 2, verified: 10 }
    });

    console.log('--- SEEDED USER ID ---');
    console.log(user._id.toString());
    console.log('-----------------------');

    // Sample Problems
    const problems = [
      {
        title: "BROKEN STREETLIGHT NEAR GIRLS HOSTEL",
        description: "The main streetlight near the entrance of the girls hostel has been broken for 2 weeks, making it unsafe for students at night.",
        category: "infrastructure",
        status: "dormant",
        location: {
          address: "AWKUM Campus, Gate 2",
          coordinates: { lat: 34.2005, lng: 72.0468 }
        },
        creator: { userId: user._id.toString(), username: user.username },
        requiredActivators: 3,
        activators: [
          { userId: user._id.toString(), username: user.username, role: 'founder' }
        ]
      },
      {
        title: "NO CLEAN WATER IN CS DEPARTMENT",
        description: "The water filtration system in the Computer Science department is clogged, and students have no access to clean drinking water.",
        category: "health",
        status: "active",
        location: {
          address: "CS Department, AWKUM",
          coordinates: { lat: 34.2012, lng: 72.0475 }
        },
        creator: { userId: 'user2', username: 'AliKhan' },
        requiredActivators: 2,
        activators: [
          { userId: 'user2', username: 'AliKhan', role: 'founder' },
          { userId: user._id.toString(), username: user.username, role: 'executor' }
        ],
        milestones: [
          { title: 'Evidence Collection', status: 'completed' },
          { title: 'Community Proposal', status: 'in_progress' },
          { title: 'Stakeholder Outreach', status: 'pending' }
        ]
      },
      {
        title: "TRASH PILE ON MAIN STREET",
        description: "A large pile of trash has accumulated on Main Street near the university bus stop, causing foul smell and health concerns.",
        category: "environment",
        status: "completed",
        location: {
          address: "Main Street, Mardan",
          coordinates: { lat: 34.1985, lng: 72.0510 }
        },
        creator: { userId: 'user3', username: 'SaraAhmed' },
        requiredActivators: 3,
        activators: [
          { userId: 'user3', username: 'SaraAhmed', role: 'founder' },
          { userId: 'user4', username: 'Zaid' },
          { userId: 'user5', username: 'Omar' }
        ],
        milestones: [
          { title: 'Evidence Collection', status: 'completed' },
          { title: 'Community Proposal', status: 'completed' },
          { title: 'Stakeholder Outreach', status: 'completed' },
          { title: 'Execution', status: 'completed' },
          { title: 'Verification', status: 'completed' }
        ]
      }
    ];

    await Problem.insertMany(problems);
    console.log('Database seeded successfully!');
    process.exit();
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
};

seedData();
