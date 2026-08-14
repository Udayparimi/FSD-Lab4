const express = require("express");
const router = express.Router();
const Payment = require("../models/Payments");

// GET all payments
router.get("/", async (req, res, next) => {
    try {
        const payments = await Payment.find().sort({ paymentDate: -1 });
        res.json(payments);
    } catch (err) {
        next(err);
    }
});

// GET single payment by id
router.get("/:id", async (req, res, next) => {
    try {
        const payment = await Payment.findById(req.params.id);
        if (!payment) {
            return res.status(404).json({ message: "Payment not found" });
        }
        res.json(payment);
    } catch (err) {
        next(err);
    }
});

// POST payment
router.post("/", async (req, res, next) => {
    try {
        const payment = new Payment(req.body);
        const savedPayment = await payment.save();
        res.status(201).json(savedPayment);
    } catch (err) {
        next(err);
    }
});

// PUT payment
router.put("/:id", async (req, res, next) => {
    try {
        const updatedPayment = await Payment.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedPayment) {
            return res.status(404).json({ message: "Payment not found" });
        }

        res.json(updatedPayment);
    } catch (err) {
        next(err);
    }
});

// DELETE payment
router.delete("/:id", async (req, res, next) => {
    try {
        const deletedPayment = await Payment.findByIdAndDelete(req.params.id);

        if (!deletedPayment) {
            return res.status(404).json({ message: "Payment not found" });
        }

        res.json({ message: "Payment deleted successfully" });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
