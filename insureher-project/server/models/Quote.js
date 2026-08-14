import mongoose from 'mongoose';

const quoteSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    plan: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan', required: true },
    phone: { type: String, required: true, trim: true },
    preferredContact: { type: String, enum: ['Phone', 'Email'], default: 'Email' },
    notes: { type: String, trim: true, maxlength: 500 },
    status: {
      type: String,
      enum: ['Submitted', 'Reviewing', 'Contacted', 'Closed'],
      default: 'Submitted'
    }
  },
  { timestamps: true }
);

export default mongoose.model('Quote', quoteSchema);
