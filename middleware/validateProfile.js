const REQUIRED_FIELDS = ['name', 'email', 'professionalTitle', 'biography'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function badRequest(message, details) {
  const err = new Error(message);
  err.status = 400;
  err.details = details;
  return err;
}

function validateId(req, res, next) {
  if (!/^[1-9]\d*$/.test(req.params.id)) {
    return next(badRequest('Profile id must be a positive integer'));
  }
  next();
}

function validateProfile(req, res, next) {
  const body = req.body || {}; // req.body is undefined when no JSON was sent
  const details = [];

  for (const field of REQUIRED_FIELDS) {
    if (typeof body[field] !== 'string' || body[field].trim() === '') {
      details.push(`${field} is required and must be a non-empty string`);
    }
  }

  if (typeof body.email === 'string' && body.email.trim() && !EMAIL_PATTERN.test(body.email.trim())) {
    details.push('email must be a valid email address');
  }

  const { skills } = body;
  if (skills !== undefined && !(Array.isArray(skills) && skills.every((s) => typeof s === 'string'))) {
    details.push('skills must be an array of strings');
  }

  if (details.length > 0) return next(badRequest('Validation failed', details));
  next();
}

module.exports = { validateId, validateProfile };
