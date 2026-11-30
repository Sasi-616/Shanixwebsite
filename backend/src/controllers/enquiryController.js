import { z } from 'zod';
import { saveEnquiry, saveSubscriber } from '../services/storageService.js';
import { sendNotificationEmail } from '../services/mailService.js';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.'),
  phone: z.string().trim().min(7, 'Please enter a valid phone number.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  company: z.string().trim().optional().default(''),
  service: z.string().trim().min(1, 'Please select a service.'),
  budget: z.string().trim().optional().default(''),
  message: z.string().trim().min(5, 'Please share a brief note about your project.'),
});

const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
});

export async function handleContactEnquiry(req, res, next) {
  try {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message || 'Invalid enquiry details.',
      });
    }

    const record = await saveEnquiry(parsed.data);
    const mailResult = await sendNotificationEmail({
      subject: `New Shanix Enquiry: ${parsed.data.service} — ${parsed.data.name}`,
      replyTo: parsed.data.email,
      text: [
        `Name: ${parsed.data.name}`,
        `Phone: ${parsed.data.phone}`,
        `Email: ${parsed.data.email}`,
        `Company: ${parsed.data.company || 'N/A'}`,
        `Service: ${parsed.data.service}`,
        `Budget: ${parsed.data.budget || 'Not specified'}`,
        '',
        'Message:',
        parsed.data.message,
      ].join('\n'),
    });

    return res.status(201).json({
      ok: true,
      message:
        'Thank you! Your enquiry has been received by Shanix Digital Technologies. Our team will respond within 24 hours.',
      id: record.id,
      emailNotification: mailResult.sent ? 'sent' : 'queued',
    });
  } catch (err) {
    next(err);
  }
}

export async function handleNewsletterSubscribe(req, res, next) {
  try {
    const parsed = newsletterSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        ok: false,
        error: parsed.error.issues[0]?.message || 'Please enter a valid email address.',
      });
    }

    const record = await saveSubscriber(parsed.data.email);
    await sendNotificationEmail({
      subject: `New Shanix Newsletter Subscriber: ${parsed.data.email}`,
      replyTo: parsed.data.email,
      text: `New newsletter subscriber: ${parsed.data.email}`,
    });

    return res.status(201).json({
      ok: true,
      message: "Thanks! You're subscribed to Shanix Digital Technologies updates.",
      id: record.id,
    });
  } catch (err) {
    next(err);
  }
}
