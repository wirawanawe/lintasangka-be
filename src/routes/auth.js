const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const authController = require('../controllers/authController');

const router = express.Router();

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/me', authenticateToken, authController.me);
router.patch('/profile', authenticateToken, authController.updateProfile);
router.patch('/password', authenticateToken, authController.changePassword);

module.exports = router;
