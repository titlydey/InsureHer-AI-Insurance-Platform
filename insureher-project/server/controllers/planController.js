import Plan from '../models/Plan.js';

export async function getPlans(req, res) {
  const { category, search } = req.query;
  const filter = { active: true };
  if (category && category !== 'All') filter.category = category;
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { provider: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { tags: { $regex: search, $options: 'i' } }
    ];
  }
  const plans = await Plan.find(filter).sort({ monthlyPremium: 1 });
  res.json({ plans });
}

export async function getPlan(req, res) {
  const plan = await Plan.findById(req.params.id);
  if (!plan || !plan.active) return res.status(404).json({ message: 'Plan not found' });
  res.json({ plan });
}
