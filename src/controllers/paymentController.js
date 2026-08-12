import Payment from "../models/Payment.js";
import { processRevolutPayment } from "../services/revolutService.js";

export const createPayment = async (req, res) => {
  try {
    const { amount, currency, customer, paymentMethod } = req.body;

    // Required fields validation
    if (!amount || !currency || !customer || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message:
          "amount, currency, customer and paymentMethod are required",
      });
    }

    // Amount validation
    if (typeof amount !== "number" || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Amount must be a number greater than 0",
      });
    }

    // Customer validation
    if (!customer.name || !customer.email) {
      return res.status(400).json({
        success: false,
        message: "Customer name and email are required",
      });
    }

    // Payment method validation
    const allowedPaymentMethods = [
      "card",
      "bank_transfer",
      "wallet",
    ];

    if (!allowedPaymentMethods.includes(paymentMethod)) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid payment method. Allowed values: card, bank_transfer, wallet",
      });
    }

    const orderId = `ORD-${Date.now()}`;

    const payment = await Payment.create({
      orderId,
      amount,
      currency,
      customer,
      paymentMethod,
    });

    res.status(201).json({
      success: true,
      message: "Payment order created successfully",
      data: payment,
    });
  } catch (error) {
    console.error("Create payment error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create payment order",
      error: error.message,
    });
  }
};

export const processPayment = async (req, res) => {
  try {
    const { orderId } = req.params;

    const payment = await Payment.findOne({ orderId });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment order not found",
      });
    }

    if (payment.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: `Payment cannot be processed because its current status is ${payment.status}`,
      });
    }

    payment.status = "processing";
    await payment.save();

    const revolutResponse = await processRevolutPayment(payment);

    if (!revolutResponse.success) {
      payment.status = "failed";
      await payment.save();

      return res.status(400).json({
        success: false,
        message: "Payment processing failed",
      });
    }

    payment.status = revolutResponse.status;
    payment.transactionId = revolutResponse.transactionId;

    await payment.save();

    res.status(200).json({
      success: true,
      message: "Payment processed successfully",
      data: payment,
    });
  } catch (error) {
    console.error("Process payment error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to process payment",
      error: error.message,
    });
  }
};

export const getPaymentStatus = async (req, res) => {
  try {
    const { orderId } = req.params;

    const payment = await Payment.findOne({ orderId });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment order not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Payment status fetched successfully",
      data: {
        orderId: payment.orderId,
        status: payment.status,
        transactionId: payment.transactionId,
        amount: payment.amount,
        currency: payment.currency,
        refundStatus: payment.refundStatus,
      },
    });
  } catch (error) {
    console.error("Get payment status error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch payment status",
      error: error.message,
    });
  }
};
export const refundPayment = async (req, res) => {
  try {
    const { orderId } = req.params;

    const payment = await Payment.findOne({ orderId });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment order not found",
      });
    }

    if (payment.status !== "completed") {
      return res.status(400).json({
        success: false,
        message: "Only completed payments can be refunded",
      });
    }

    payment.status = "refunded";
    payment.refundStatus = "refunded";

    await payment.save();

    res.status(200).json({
      success: true,
      message: "Payment refunded successfully",
      data: payment,
    });
  } catch (error) {
    console.error("Refund payment error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to process refund",
      error: error.message,
    });
  }
};
export const getPaymentHistory = async (req, res) => {
  try {
    const payments = await Payment.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Payment history fetched successfully",
      count: payments.length,
      data: payments,
    });
  } catch (error) {
    console.error("Get payment history error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch payment history",
      error: error.message,
    });
  }
};