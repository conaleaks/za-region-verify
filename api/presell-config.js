export default function handler(req, res) {
  const autoRedirect = String(process.env.PRESELL_AUTO_REDIRECT || '').trim().toLowerCase() === 'true';
  const delayMs = Number(process.env.PRESELL_REDIRECT_DELAY_MS) || 700;

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  return res.status(200).json({ autoRedirect, delayMs });
}
