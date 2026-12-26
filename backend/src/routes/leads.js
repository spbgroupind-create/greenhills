import { Router } from 'express';
import { pool } from '../db/pool.js';

const router = Router();

function extractDigits(value) {
  return String(value ?? '').replace(/\D/g, '');
}

router.post('/price-list', async (req, res, next) => {
  try {
    const rawPhone = String(req.body?.phone ?? '').trim();
    if (extractDigits(rawPhone).length < 10) {
      return res.status(400).json({ error: 'Please enter a 10-digit phone number.' });
    }

    const { rows } = await pool.query(
      'INSERT INTO price_list_leads (phone) VALUES ($1) RETURNING id, phone, created_at',
      [rawPhone]
    );

    return res.status(201).json({ lead: rows[0] });
  } catch (err) {
    return next(err);
  }
});

router.post('/site-visit', async (req, res, next) => {
  try {
    const name = String(req.body?.name ?? '').trim();
    const email = String(req.body?.email ?? '').trim();
    const phone = String(req.body?.phone ?? '').trim();
    const location = String(req.body?.location ?? '').trim();
    const message = String(req.body?.message ?? '').trim();
    const source = String(req.body?.source ?? 'website').trim() || 'website';

    if (!name) {
      return res.status(400).json({ error: 'Please enter your name.' });
    }
    if (extractDigits(phone).length < 10) {
      return res.status(400).json({ error: 'Please enter a 10-digit phone number.' });
    }
    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ error: 'Please check your email address.' });
    }

    const { rows } = await pool.query(
      `INSERT INTO site_visit_inquiries (name, email, phone, location, message, source)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, name, email, phone, location, message, source, created_at`,
      [name, email || null, phone, location || null, message || null, source]
    );

    return res.status(201).json({ inquiry: rows[0] });
  } catch (err) {
    return next(err);
  }
});

router.get('/', async (_req, res, next) => {
  try {
    const [priceList, siteVisits] = await Promise.all([
      pool.query('SELECT id, phone, created_at FROM price_list_leads ORDER BY created_at DESC LIMIT 50'),
      pool.query(
        'SELECT id, name, email, phone, location, message, source, created_at FROM site_visit_inquiries ORDER BY created_at DESC LIMIT 50'
      ),
    ]);

    return res.json({
      priceListLeads: priceList.rows,
      siteVisitInquiries: siteVisits.rows,
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
