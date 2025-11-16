const express = require('express');
const router = express.Router();
const authService = require('../services/authService');
const { validateRegistration, validateLogin } = require('../middleware/validation');
const { authLimiter } = require('../middleware/rateLimiter');

/**
 * POST /api/auth/register
 * Register a new user
 */
router.post('/register', authLimiter, validateRegistration, async (req, res, next) => {
  try {
    const { email, password } = req.body;
    
    const user = await authService.register(email, password);
    
    res.status(201).json({
      message: 'User registered successfully',
      userId: user.id
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/auth/login
 * Login user
 */
router.post('/login', authLimiter, validateLogin, async (req, res, next) => {
  try {
    const { email, password } = req.body;
    
    const result = await authService.login(email, password);
    
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
