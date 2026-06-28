const { myFruits, myFootballers } = require('../controllers/names');
const express = require('express');
const router = express.Router();

router.get('/fruits', myFruits);
router.get('/footballers', myFootballers);

module.exports = router;    