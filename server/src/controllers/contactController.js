import { Message } from '../models/Message.js';
import { sendContactEmail } from '../utils/mailer.js';

export async function submitContact(req, res, next) {
  try {
    const { name, email, message, website } = req.body;

    // Honeypot trap: bots often fill hidden `website` field
    if (website && String(website).trim().length > 0) {
      return res.status(200).json({
        success: true,
        message: 'Thank you for your message!',
      });
    }

    const saved = await Message.create({ name, email, message });

    // Send email notification asynchronously without blocking response if SMTP is slow
    sendContactEmail({ name, email, message }).catch((err) => {
      console.error('[Mailer] Failed to send notification email:', err.message);
    });

    return res.status(201).json({
      success: true,
      message: 'Message received! Julie will get back to you soon.',
      data: { id: saved._id },
    });
  } catch (err) {
    return next(err);
  }
}
