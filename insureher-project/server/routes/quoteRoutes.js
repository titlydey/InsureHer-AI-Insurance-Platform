import express from 'express';
import { createQuote, getQuotes } from '../controllers/quoteController.js';
import { protect } from '../middleware/auth.js';
const router = express.Router();
router.use(protect);
router.get('/', getQuotes);
router.post('/', createQuote);
export default router;
