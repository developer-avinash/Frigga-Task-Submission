const express = require("express");
const {
  getTransactions,
  getTransactionById,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  getSummary,
} = require("../controllers/transactionController");
const validateObjectId = require("../middleware/validateObjectId");

const router = express.Router();

router.get("/summary", getSummary);
router.get("/", getTransactions);
router.get("/:id", validateObjectId, getTransactionById);
router.post("/", createTransaction);
router.put("/:id", validateObjectId, updateTransaction);
router.delete("/:id", validateObjectId, deleteTransaction);

module.exports = router;
