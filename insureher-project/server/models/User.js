import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 8, select: false },
    age: { type: Number, min: 18, max: 100 },
    city: { type: String, trim: true },
    occupation: { type: String, trim: true },
    dependents: { type: Number, default: 0, min: 0, max: 20 },
    savedPlans: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Plan' }]
  },
  { timestamps: true }
);

userSchema.pre('save', async function nextHook(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

export default mongoose.model('User', userSchema);
