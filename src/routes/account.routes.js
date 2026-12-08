const express = require("express");
const { authMiddleware } = require("../middleware/auth.middleware");
const {
  createAccountContoller,
  getUserAccountController,
  getAccountBalanceController,
} = require("../controllers/account.controller");

const router = express.Router();

/**
 * - POST /api/accounts
 * - Create a new account
 * - Protected Route
 */
router.post("/", authMiddleware, createAccountContoller);

/**
 * - GET /api/accounts/
 * - GET all accounts of the logged-in user
 * Protected Route
 */

router.get("/", authMiddleware, getUserAccountController);

/**
 * - GET /api/accounts/balance/:accountId
 */

router.get("/balance/:accountId", authMiddleware, getAccountBalanceController);

module.exports = router;
