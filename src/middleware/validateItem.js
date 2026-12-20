function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function validateCreateItem(req, res, next) {
  const body = req.body;

  if (!isPlainObject(body)) {
    return res.status(400).json({ error: 'Request body must be a JSON object' });
  }

  const required = ['name', 'description', 'location', 'type'];
  for (const field of required) {
    if (!Object.prototype.hasOwnProperty.call(body, field)) {
      return res.status(400).json({
        error: `Missing required field: ${field}`,
      });
    }
  }

  next();
}

export function validateUpdateItem(req, res, next) {
  const body = req.body;

  if (!isPlainObject(body)) {
    return res.status(400).json({ error: 'Request body must be a JSON object' });
  }

  if (Object.keys(body).length === 0) {
    return res.status(400).json({ error: 'Request body cannot be empty' });
  }

  next();
}