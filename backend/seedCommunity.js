// seedCommunity.js
const mongoose = require('mongoose');
const User = require('./models/User');
const Report = require('./models/Report');
const Category = require('./models/Category');

const seedCommunity = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/someone_db');
    console.log('Connected to MongoDB for community seeding...');

    // Clear existing data
    await User.deleteMany();
    await Report.deleteMany();
    
    console.log('Cleared existing users and reports.');

    // 1. Create Dummy Users
    const usersData = [
      {
        username: 'Ahmad_Leader',
        email: 'ahmad@example.com',
        password: 'password123',
        reputation: 450,
        avatar: 'https://i.pravatar.cc/150?u=ahmad',
        contributions: { reported: 15, activated: 25, solved: 10, verified: 30 }
      },
      {
        username: 'Sara_Active',
        email: 'sara@example.com',
        password: 'password123',
        reputation: 280,
        avatar: 'https://i.pravatar.cc/150?u=sara',
        contributions: { reported: 8, activated: 12, solved: 5, verified: 15 }
      },
      {
        username: 'Zaid_Worker',
        email: 'zaid@example.com',
        password: 'password123',
        reputation: 150,
        avatar: 'https://i.pravatar.cc/150?u=zaid',
        contributions: { reported: 3, activated: 20, solved: 8, verified: 5 }
      },
      {
        username: 'Fatima_Reporter',
        email: 'fatima@example.com',
        password: 'password123',
        reputation: 320,
        avatar: 'https://i.pravatar.cc/150?u=fatima',
        contributions: { reported: 25, activated: 5, solved: 2, verified: 40 }
      }
    ];

    const users = await User.create(usersData);
    console.log(`Created ${users.length} dummy users.`);

    // 2. Establish Following Relationships
    // Ahmad follows everyone
    users[0].following.push(users[1]._id, users[2]._id, users[3]._id);
    users[1].followers.push(users[0]._id);
    users[2].followers.push(users[0]._id);
    users[3].followers.push(users[0]._id);

    // Sara follows Ahmad
    users[1].following.push(users[0]._id);
    users[0].followers.push(users[1]._id);

    await Promise.all(users.map(u => u.save()));
    console.log('Established social following relationships.');

    // 3. Create Dummy Reports with Connections
    const reportsData = [
      {
        title: 'SEVERE DRAINAGE BLOCKAGE NEAR MAIN MARKET',
        description: 'The main drainage line near the market is completely blocked. Sewage water is entering shops and causing health risks for everyone in the area.',
        category: 'infrastructure',
        urgency: 'Urgent',
        urgencyLevel: 5,
        location: {
          address: 'Main Market, Mardan',
          city: 'Mardan'
        },
        media: [{
          url: 'https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&q=80&w=800',
          type: 'image'
        }],
        createdBy: {
          userId: users[3]._id, // Fatima reported it
          username: users[3].username,
          avatar: users[3].avatar
        },
        requiredActivators: 5,
        activators: [
          { userId: users[3]._id, username: users[3].username, role: 'founder' },
          { userId: users[0]._id, username: users[0].username, role: 'validator' },
          { userId: users[1]._id, username: users[1].username, role: 'follower' }
        ],
        status: 'activating'
      },
      {
        title: 'DANGEROUS POTHOLES ON UNIVERSITY ROAD',
        description: 'Large potholes have developed on the road connecting AWKUM to the city center. Several motorbikes have slipped recently.',
        category: 'safety',
        urgency: 'High',
        urgencyLevel: 4,
        location: {
          address: 'University Road, near AWKUM Gate 1',
          city: 'Mardan'
        },
        media: [{
          url: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=800',
          type: 'image'
        }],
        createdBy: {
          userId: users[1]._id, // Sara reported it
          username: users[1].username,
          avatar: users[1].avatar
        },
        requiredActivators: 3,
        activators: [
          { userId: users[1]._id, username: users[1].username, role: 'founder' },
          { userId: users[2]._id, username: users[2].username, role: 'follower' },
          { userId: users[0]._id, username: users[0].username, role: 'validator' }
        ],
        termsAccepted: {
          problemReal: true,
          communityGuidelines: true,
          trustScoreAcknowledged: true
        },
        status: 'active'
      },
      {
        title: 'ILLEGAL TRASH DUMPING IN PUBLIC PARK',
        description: 'Someone is dumping industrial waste in the local community park during the night. We need to identify and stop this community effort to save our parks.',
        category: 'environment',
        urgency: 'Medium',
        urgencyLevel: 3,
        location: {
          address: 'Community Park, Sector B',
          city: 'Mardan'
        },
        media: [{
          url: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&q=80&w=800',
          type: 'image'
        }],
        createdBy: {
          userId: users[0]._id,
          username: users[0].username,
          avatar: users[0].avatar
        },
        requiredActivators: 4,
        activators: [
          { userId: users[0]._id, username: users[0].username, role: 'founder' }
        ],
        termsAccepted: {
          problemReal: true,
          communityGuidelines: true,
          trustScoreAcknowledged: true
        },
        status: 'dormant'
      }
    ];

    // Add terms to the first report too
    reportsData[0].termsAccepted = {
      problemReal: true,
      communityGuidelines: true,
      trustScoreAcknowledged: true
    };

    for (const report of reportsData) {
      await Report.create(report);
    }
    
    console.log(`Created ${reportsData.length} connected reports.`);

    console.log('Seeding finished successfully!');
    process.exit();
  } catch (err) {
    console.error('Error seeding community data:', err);
    process.exit(1);
  }
};

seedCommunity();
