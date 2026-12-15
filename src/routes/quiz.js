const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const quizController = require('../controllers/quizController');

const router = express.Router();

router.use(authenticateToken);
router.post('/dynamic', quizController.generateDynamicQuiz);
router.post('/submit', quizController.submitQuizAnswer);
router.get('/errors', quizController.getErrorBank);

module.exports = router;
