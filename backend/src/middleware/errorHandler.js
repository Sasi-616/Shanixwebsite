export function notFoundHandler(req, res) {
  res.status(404).json({ ok: false, error: 'Endpoint not found.' });
}

export function errorHandler(err, req, res, _next) {
  console.error('[API Error]', err);
  res.status(err.status || 500).json({
    ok: false,
    error: 'An unexpected server error occurred. Please try again later.',
  });
}
