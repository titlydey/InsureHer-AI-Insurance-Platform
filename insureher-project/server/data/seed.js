import 'dotenv/config';
import mongoose from 'mongoose';
import Plan from '../models/Plan.js';
import { plans } from './plans.js';

try {
  await mongoose.connect(process.env.MONGO_URI);
  await Plan.deleteMany({});
  await Plan.insertMany(plans);
  console.log(`Seeded ${plans.length} insurance plans.`);
  await mongoose.disconnect();
} catch (error) {
  console.error(error);
  process.exit(1);
}
