import express from 'express';
import { getSavedPlans, removeSavedPlan, savePlan } from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';
const router = express.Router();
router.use(protect);
router.get('/saved', getSavedPlans);
router.post('/saved/:planId', savePlan);
router.delete('/saved/:planId', removeSavedPlan);
export default router;
