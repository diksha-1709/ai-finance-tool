const express = require('express');
const router = express.Router();
const dashboardService = require('../services/dashboardService');
const { authenticateJWT } = require('../middleware/auth');

/**
 * GET /api/dashboard
 * Get dashboard data for a specific month
 * Query params: month (YYYY-MM format)
 */
router.get('/', authenticateJWT, async (req, res, next) => {
  try {
    const { month } = req.query;
    
    // Validate month parameter
    if (!month) {
      return res.status(400).json({
        error: {
          message: 'Month parameter is required',
          code: 'MISSING_MONTH',
          details: {}
        }
      });
    }
    
    // Validate month format (YYYY-MM)
    const monthRegex = /^\d{4}-(0[1-9]|1[0-2])$/;
    if (!monthRegex.test(month)) {
      return res.status(400).json({
        error: {
          message: 'Invalid month format. Use YYYY-MM format',
          code: 'INVALID_MONTH_FORMAT',
          details: {}
        }
      });
    }
    
    // Get dashboard data
    const dashboardData = await dashboardService.getDashboardData(req.user.id, month);
    
    res.json(dashboardData);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
