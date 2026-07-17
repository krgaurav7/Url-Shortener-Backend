const express = require('express');
const router = express.Router();
const Url = require('../models/url');
const { encodeBase62 } = require('../utils/base62');

function generateShortCode() {
  const randomValue = Math.floor(Math.random() * Number.MAX_SAFE_INTEGER);
  return encodeBase62(randomValue).slice(-6);
}

async function createUniqueShortCode() {
  let shortCode;
  let exists;

  do {
    shortCode = generateShortCode();
    exists = await Url.exists({ short_code: shortCode });
  } while (exists);

  return shortCode;
}

// Create short link
router.post('/shorten', async (req, res, next) => {
  try {
    const { url } = req.body;
    if (!url) return res.status(400).json({ error: 'url required' });

    const row = await Url.create({ original_url: url });
    row.short_code = await createUniqueShortCode();
    await row.save();

    res.json({ shortUrl: `${req.protocol}://${req.get('host')}/${row.short_code}` });
  } catch (err) {
    next(err);
  }
});

// Stats endpoint
router.get('/api/:code/stats', async (req, res, next) => {
  try {
    const link = await Url.findOne({ short_code: req.params.code });
    if (!link) return res.status(404).json({ error: 'Not found' });

    res.json({
      original_url: link.original_url,
      short_code: link.short_code,
      clicks: link.clicks,
      created_at: link.created_at,
    });
  } catch (err) {
    next(err);
  }
});

// Delete link (simple demo)
router.delete('/api/:code', async (req, res, next) => {
  try {
    const deleted = await Url.deleteOne({ short_code: req.params.code });
    if (!deleted.deletedCount) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

// Redirect and click-track
router.get('/:code', async (req, res, next) => {
  try {
    const link = await Url.findOne({ short_code: req.params.code });
    if (!link) return res.status(404).send('Not found');

    link.clicks += 1;
    await link.save();
    res.redirect(link.original_url);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
