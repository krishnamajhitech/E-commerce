const express = require('express');
const router = express.Router();

const verifyAdmin = require('../middleware/loginMiddleware');
const authController = require('../controllers/userController');

/* ============ AUTH ROUTES ============ */

// Register user (admin-only OR public — choose one)
router.post('/register', verifyAdmin, authController.createUser);

// Admin login
// router.post('/login', authController.adminLogin);
router.post('/login', (req, res, next) => {
  if (!authController.adminLogin) {
    return res.status(500).json({
      message: "adminLogin controller not found"
    });
  }
  authController.adminLogin(req, res, next);
});


module.exports = router;
