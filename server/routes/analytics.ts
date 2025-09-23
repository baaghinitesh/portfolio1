import express from 'express';
import { trackVisitor, getAnalytics, getRealTimeVisitors } from '../controllers/analyticsController';

const router = express.Router();

// Public routes
router.post('/track', trackVisitor);

// Admin routes (in a real app, these would be protected)
router.get('/', getAnalytics);
router.get('/realtime', getRealTimeVisitors);

export default router;