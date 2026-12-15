const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const topicsController = require('../controllers/topicsController');

const router = express.Router();

router.use(authenticateToken);
router.get('/', topicsController.listTopics);
router.get('/:slug', topicsController.getTopicBySlug);

module.exports = router;
