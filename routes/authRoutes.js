const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const limiter = require("../middleware/limiter");


// Route for user login
console.log("Auth route for /login");
router.post('/login',limiter, authController.login);

module.exports = router;