import Plan from '../models/Plan.js';

const lifeStageCategoryMap = {
  'Planning a family': ['Maternity', 'Health', 'Life'],
  'Raising a family': ['Health', 'Life', 'Critical Illness'],
  'Independent professional': ['Health', 'Critical Illness', 'Personal Accident'],
  'Student / early career': ['Health', 'Personal Accident'],
  'Pre-retirement': ['Health', 'Critical Illness', 'Life']
};

const priorityCategoryMap = {
  'Hospital expenses': 'Health',
  'Pregnancy & newborn care': 'Maternity',
  'Family income protection': 'Life',
  'Serious illness protection': 'Critical Illness',
  'Accident protection': 'Personal Accident'
};

function scorePlan(plan, profile) {
  let score = 45;
  const reasons = [];
  const age = Number(profile.age || 30);
  const budget = Number(profile.monthlyBudget || 0);
  const dependents = Number(profile.dependents || 0);
  const preferred = lifeStageCategoryMap[profile.lifeStage] || [];
  const priorities = Array.isArray(profile.priorities) ? profile.priorities : [];

  if (age >= plan.minAge && age <= plan.maxAge) {
    score += 8;
    reasons.push('Fits your age eligibility range');
  } else {
    score -= 35;
  }

  if (preferred.includes(plan.category)) {
    score += 15;
    reasons.push(`Strong match for ${profile.lifeStage?.toLowerCase() || 'your life stage'}`);
  }

  const priorityMatches = priorities.filter((p) => priorityCategoryMap[p] === plan.category).length;
  if (priorityMatches) {
    score += Math.min(24, priorityMatches * 12);
    reasons.push('Matches one of your top coverage priorities');
  }

  if (dependents > 0 && ['Life', 'Health', 'Critical Illness'].includes(plan.category)) {
    score += 8;
    reasons.push('Useful for protecting dependents');
  }

  if (budget > 0) {
    if (plan.monthlyPremium <= budget) {
      score += 12;
      reasons.push('Falls within your monthly budget');
    } else if (plan.monthlyPremium <= budget * 1.2) {
      score += 3;
      reasons.push('Slightly above your stated budget');
    } else {
      score -= 12;
    }
  }

  if (profile.coveragePreference === 'Higher coverage' && plan.coverageAmount >= 1500000) {
    score += 8;
    reasons.push('Provides higher coverage');
  }
  if (profile.coveragePreference === 'Lower premium' && plan.monthlyPremium <= 1200) {
    score += 8;
    reasons.push('Designed for affordability');
  }

  return { score: Math.max(1, Math.min(99, Math.round(score))), reasons: reasons.slice(0, 4) };
}

export async function recommend(req, res) {
  const profile = req.body || {};
  const age = Number(profile.age || 30);
  const plans = await Plan.find({ active: true, minAge: { $lte: age }, maxAge: { $gte: age } });
  const recommendations = plans
    .map((plan) => {
      const result = scorePlan(plan, profile);
      return { plan, ...result };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  res.json({ recommendations });
}
