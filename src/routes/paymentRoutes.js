import express from "express";
import { createPayment, getPaymentHistory, getPaymentStatus, processPayment, refundPayment } from "../controllers/paymentController.js";
import apiKeyAuth from "../middleware/apiKeyAuth.js";

const router = express.Router();
router.use(apiKeyAuth);

router.post("/create", createPayment);
router.post("/process/:orderId", processPayment);
router.get("/status/:orderId", getPaymentStatus);
router.post("/refund/:orderId", refundPayment);
router.get("/history", getPaymentHistory);

export default router;