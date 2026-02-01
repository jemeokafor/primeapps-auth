const express = require('express');
const router = express.Router();
const { login, refresh, logout, logoutAll, me } = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');

// Public routes
router.post('/login', login);
router.post('/refresh', refresh);
router.post('/logout', logout);

// Protected routes
router.get('/me', authenticate, me);
router.post('/logout-all', authenticate, logoutAll);

module.exports = router;
