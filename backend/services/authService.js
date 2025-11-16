const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

const SALT_ROUNDS = 10;

class AuthService {
  /**
   * Register a new user
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<Object>} Created user object (without password)
   */
  async register(email, password) {
    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      const error = new Error('Email already registered');
      error.status = 409;
      error.code = 'EMAIL_EXISTS';
      throw error;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // Create user
    const user = await User.create({
      email,
      password: hashedPassword
    });

    // Return user without password
    const { password: _, ...userWithoutPassword } = user.toJSON();
    return userWithoutPassword;
  }

  /**
   * Login user
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<Object>} Object containing token and user data
   */
  async login(email, password) {
    // Find user by email
    const user = await User.findOne({ where: { email } });
    if (!user) {
      const error = new Error('Invalid credentials');
      error.status = 401;
      error.code = 'INVALID_CREDENTIALS';
      throw error;
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      const error = new Error('Invalid credentials');
      error.status = 401;
      error.code = 'INVALID_CREDENTIALS';
      throw error;
    }

    // Generate token
    const token = this.generateToken(user.id);

    // Return token and user data (without password)
    const { password: _, ...userWithoutPassword } = user.toJSON();
    return {
      token,
      user: userWithoutPassword
    };
  }

  /**
   * Generate JWT token
   * @param {number} userId - User ID
   * @returns {string} JWT token
   */
  generateToken(userId) {
    const payload = { userId };
    const secret = process.env.JWT_SECRET;
    
    if (!secret) {
      throw new Error('JWT_SECRET is not defined in environment variables');
    }

    const options = {
      expiresIn: '24h'
    };

    return jwt.sign(payload, secret, options);
  }

  /**
   * Verify JWT token
   * @param {string} token - JWT token
   * @returns {Object} Decoded token payload
   */
  async verifyToken(token) {
    try {
      const secret = process.env.JWT_SECRET;
      
      if (!secret) {
        throw new Error('JWT_SECRET is not defined in environment variables');
      }

      const decoded = jwt.verify(token, secret);
      return decoded;
    } catch (error) {
      const err = new Error('Invalid or expired token');
      err.status = 401;
      err.code = 'INVALID_TOKEN';
      throw err;
    }
  }
}

module.exports = new AuthService();
