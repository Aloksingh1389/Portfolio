const dotenv = require('dotenv');
const mongoose = require('mongoose');
dotenv.config();

const User = require('../models/User');
const Skill = require('../models/Skill');
const Project = require('../models/Project');
const Experience = require('../models/Experience');
const Certificate = require('../models/Certificate');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB...');

    // Clear existing
    await Promise.all([User.deleteMany(), Skill.deleteMany(), Project.deleteMany(), Experience.deleteMany(), Certificate.deleteMany()]);
    console.log('Cleared existing data...');

    // Create admin user
    await User.create({ name: 'Alok Kumar', email: 'eralokhack@gmail.com', password: 'Admin@1234' });

    // Seed skills
    await Skill.insertMany([
      { category: 'Frontend', name: 'React.js', level: 85, icon: '⚛', order: 1 },
      { category: 'Frontend', name: 'JavaScript', level: 88, icon: '🟡', order: 2 },
      { category: 'Frontend', name: 'Tailwind CSS', level: 80, icon: '💨', order: 3 },
      { category: 'Backend', name: 'Node.js', level: 82, icon: '🟢', order: 1 },
      { category: 'Backend', name: 'Express.js', level: 80, icon: '⚡', order: 2 },
      { category: 'Backend', name: 'REST APIs', level: 85, icon: '🔗', order: 3 },
      { category: 'Database', name: 'MongoDB', level: 78, icon: '🍃', order: 1 },
      { category: 'Database', name: 'Mongoose', level: 80, icon: '📦', order: 2 },
      { category: 'DevOps', name: 'Git & GitHub', level: 85, icon: '🐙', order: 1 },
      { category: 'DevOps', name: 'Vercel', level: 75, icon: '▲', order: 2 },
    ]);

    // Seed experience
    await Experience.insertMany([
      { title: 'Full-Stack Developer', company: 'Freelance Projects', location: 'Remote', type: 'work', startDate: 'Jan 2024', endDate: 'Present', current: true, description: 'Building production-ready MERN stack applications. Designing REST APIs, implementing JWT authentication, and deploying to cloud platforms.', skills: ['React','Node.js','MongoDB'], order: 1 },
      { title: 'B.Tech Information Technology', company: 'University, Bihar', location: 'Bihar, India', type: 'education', startDate: 'Aug 2022', endDate: 'May 2026', current: true, description: 'Core coursework: Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks, Software Engineering.', skills: ['DSA','DBMS','Networking'], order: 2 },
    ]);

    // Seed certificates
    await Certificate.insertMany([
      { name: 'Frontend Developer Certificate', issuer: 'Meta / Coursera', issueDate: 'June 2024', order: 1 },
      { name: 'Node.js Developer Course', issuer: 'Udemy', issueDate: 'March 2024', order: 2 },
      { name: 'MongoDB for JS Developers', issuer: 'MongoDB University', issueDate: 'Jan 2024', order: 3 },
    ]);

    // Seed projects
    await Project.insertMany([
      { title: 'E-Commerce Platform', description: 'Full-stack e-commerce app with cart, orders, and admin panel.', techStack: ['React','Node.js','MongoDB','Express','JWT'], githubUrl: 'https://github.com/Aloksingh1389', status: 'live', featured: true, order: 1 },
      { title: 'Real-Time Chat App', description: 'WebSocket-powered chat app with rooms and authentication.', techStack: ['React','Socket.io','Node.js','MongoDB'], githubUrl: 'https://github.com/Aloksingh1389', status: 'live', featured: true, order: 2 },
      { title: 'Task Management System', description: 'Productivity app with project boards and team collaboration.', techStack: ['React','Express','MongoDB','REST API'], githubUrl: 'https://github.com/Aloksingh1389', status: 'in-progress', featured: true, order: 3 },
    ]);

    console.log('✅ Data seeded successfully!');
    console.log('Admin credentials: eralokhack@gmail.com / Admin@1234');
    process.exit(0);
  } catch (error) {
    console.error('Seeder error:', error);
    process.exit(1);
  }
};

seedData();
