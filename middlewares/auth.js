const jwt = require('jsonwebtoken');
const { errorHttp } = require('./errorHandler');

function cekAuth(req, res, next) {
  const authorization = req.get('Authorization') || '';
  const match = authorization.match(/^Bearer\s+(.+)$/i);

  if (!match) {
    return next(errorHttp(401, 'Token tidak valid atau kedaluwarsa'));
  }

  try {
    const payload = jwt.verify(match[1], process.env.JWT_SECRET);
    if (!payload || !payload.id || !payload.username || !payload.role || !payload.exp) {
      throw new Error('Payload token tidak lengkap');
    }
    req.user = {
      id: payload.id,
      username: payload.username,
      role: payload.role,
      exp: payload.exp,
    };
    return next();
  } catch (err) {
    return next(errorHttp(401, 'Token tidak valid atau kedaluwarsa'));
  }
}

function cekRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(errorHttp(403, 'Akses ditolak'));
    }
    return next();
  };
}

module.exports = { cekAuth, cekRole };