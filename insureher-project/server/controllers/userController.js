import User from '../models/User.js';
import Plan from '../models/Plan.js';

export async function getSavedPlans(req, res) {
  const user = await User.findById(req.user._id).populate('savedPlans');
  res.json({ plans: user.savedPlans });
}

export async function savePlan(req, res) {
  const plan = await Plan.findById(req.params.planId);
  if (!plan) return res.status(404).json({ message: 'Plan not found' });

  const user = await User.findById(req.user._id);
  const alreadySaved = user.savedPlans.some((id) => id.toString() === plan._id.toString());
  if (!alreadySaved) {
    user.savedPlans.push(plan._id);
    await user.save();
  }
  res.json({ message: 'Plan saved' });
}

export async function removeSavedPlan(req, res) {
  const user = await User.findById(req.user._id);
  user.savedPlans = user.savedPlans.filter((id) => id.toString() !== req.params.planId);
  await user.save();
  res.json({ message: 'Plan removed' });
}
