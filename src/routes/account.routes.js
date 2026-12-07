const express = require("express");
const { authMiddleware } = require("../middleware/auth.middleware");
const createAccountContoller = require("../controllers/account.controller");

const router = express.Router();

/**
 * - POST /api/accounts
 * - Create a new account
 * - Protected Route
 */
router.post("/", authMiddleware, createAccountContoller);

module.exports = router;
