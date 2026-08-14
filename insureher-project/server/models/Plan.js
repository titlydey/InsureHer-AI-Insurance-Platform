import mongoose from 'mongoose';

const planSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    provider: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Health', 'Life', 'Maternity', 'Critical Illness', 'Personal Accident'],
      required: true
    },
    description: { type: String, required: true },
    monthlyPremium: { type: Number, required: true, min: 0 },
    coverageAmount: { type: Number, required: true, min: 0 },
    minAge: { type: Number, default: 18 },
    maxAge: { type: Number, default: 65 },
    tags: [{ type: String }],
    features: [{ type: String }],
    bestFor: [{ type: String }],
    waitingPeriod: { type: String, default: 'As per policy terms' },
    claimSupport: { type: String, default: '24/7 digital assistance' },
    active: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.model('Plan', planSchema);
