const mongoose = require('mongoose');
require('dotenv').config();
const Project = require('./models/Project');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/deeppreet_portfolio';

async function run() {
  try {
    await mongoose.connect(MONGO_URI);
    await Project.deleteMany({});
    const inserted = await Project.insertMany(seedData);
    console.log(`Inserted ${inserted.length} projects into MongoDB.`);
  } catch (err) {
    console.error('Seed error:', err.message);
  } finally {
    await mongoose.disconnect();
  }
}

run();