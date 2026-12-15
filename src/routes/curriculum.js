const express = require('express');
const curriculumController = require('../controllers/curriculumController');

const router = express.Router();

router.get('/meta', curriculumController.getMeta);
router.get('/quick-bite', curriculumController.getQuickBite);

module.exports = router;
