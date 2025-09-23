import express from 'express';
import { createContact, getContacts, markAsRead, getContactStats } from '../controllers/contactController';

const router = express.Router();

// Public routes
router.post('/', createContact);

// Admin routes (in a real app, these would be protected)
router.get('/', getContacts);
router.patch('/:id/read', markAsRead);
router.get('/stats', getContactStats);

export default router;