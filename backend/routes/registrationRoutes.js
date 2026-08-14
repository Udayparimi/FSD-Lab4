const express = require("express");
const router = express.Router();
const Registration = require("../models/Registration");

// GET all registrations
router.get("/", async (req, res, next) => {
    try {
        const registrations = await Registration.find().sort({ createdAt: -1 });
        res.json(registrations);
    } catch (err) {
        next(err);
    }
});

// GET single registration by id
router.get("/:id", async (req, res, next) => {
    try {
        const registration = await Registration.findById(req.params.id);
        if (!registration) {
            return res.status(404).json({ message: "Registration not found" });
        }
        res.json(registration);
    } catch (err) {
        next(err);
    }
});

// POST registration
router.post("/", async (req, res, next) => {
    try {
        const registration = new Registration(req.body);
        const saved = await registration.save();
        res.status(201).json(saved);
    } catch (err) {
        next(err);
    }
});

// PUT registration
router.put("/:id", async (req, res, next) => {
    try {
        const updated = await Registration.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updated) {
            return res.status(404).json({ message: "Registration not found" });
        }

        res.json(updated);
    } catch (err) {
        next(err);
    }
});

// DELETE registration
router.delete("/:id", async (req, res, next) => {
    try {
        const deleted = await Registration.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({ message: "Registration not found" });
        }

        res.json({ message: "Registration deleted successfully" });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
