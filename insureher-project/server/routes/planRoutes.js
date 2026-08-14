import express from 'express';
import { getPlan, getPlans } from '../controllers/planController.js';
const router = express.Router();
router.get('/', getPlans);
router.get('/:id', getPlan);
export default router;
