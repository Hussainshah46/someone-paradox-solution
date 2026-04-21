const express = require('express');
const { register, login, getMe, getUserById, getUsers } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { validateRegister } = require('../middleware/validator');

const router = express.Router();

router.post('/register', validateRegister, register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.get('/user/:id', getUserById);
router.get('/users', getUsers);

module.exports = router;
