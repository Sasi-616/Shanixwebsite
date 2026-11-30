import { Router } from 'express';
import {
  handleContactEnquiry,
  handleNewsletterSubscribe,
} from '../controllers/enquiryController.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'shanix-backend',
    timestamp: new Date().toISOString(),
  });
});

router.post('/contact', handleContactEnquiry);
router.post('/newsletter', handleNewsletterSubscribe);

export default router;
