const authService = require('../services/authService');
const { User } = require('../models');

/**
 * Middleware to authenticate JWT tokens
 * Validates the token and attaches user to request object
 */
async function authenticateJWT(req, res, next) {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json({
        error: {
          message: 'No authorization token provided',
          code: 'NO_TOKEN',
          details: {}
        }
      });
    }

    // Extract token from "Bearer <token>" format
    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      return res.status(401).json({
        error: {
          message: 'Invalid authorization header format. Use: Bearer <token>',
          code: 'INVALID_AUTH_FORMAT',
          details: {}
        }
      });
    }

    const token = parts[1];

    // Verify token
    const decoded = await authService.verifyToken(token);

    // Fetch user from database
    const user = await User.findByPk(decoded.userId);
    
    if (!user) {
      return res.status(401).json({
        error: {
          message: 'User not found',
          code: 'USER_NOT_FOUND',
          details: {}
        }
      });
    }

    // Attach user to request
    req.user = {
      id: user.id,
      email: user.email
    };

    next();
  } catch (error) {
    return res.status(error.status || 401).json({
      error: {
        message: error.message || 'Authentication failed',
        code: error.code || 'AUTH_FAILED',
        details: {}
      }
    });
  }
}

module.exports = {
  authenticateJWT
};
