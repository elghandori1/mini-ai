const express = require('express');
const router = express.Router();

const {ChatController}= require('../controllers/ChatController')

router.post("/chat",ChatController);

module.exports = router;
