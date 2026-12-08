const express = require('express');
const router = express.Router();
const { submitContact, submitBrief } = require('../controllers/formController');

router.post('/contact', submitContact);
router.post('/letstalk', submitBrief);

module.exports = router;