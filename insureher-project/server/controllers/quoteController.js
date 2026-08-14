import Quote from '../models/Quote.js';
import Plan from '../models/Plan.js';

export async function createQuote(req, res) {
  const { planId, phone, preferredContact, notes } = req.body;
  if (!phone) return res.status(400).json({ message: 'Phone number is required' });
  const plan = await Plan.findById(planId);
  if (!plan) return res.status(404).json({ message: 'Plan not found' });

  const quote = await Quote.create({
    user: req.user._id,
    plan: planId,
    phone,
    preferredContact,
    notes
  });
  const populated = await quote.populate('plan');
  res.status(201).json({ quote: populated });
}

export async function getQuotes(req, res) {
  const quotes = await Quote.find({ user: req.user._id }).populate('plan').sort({ createdAt: -1 });
  res.json({ quotes });
}
