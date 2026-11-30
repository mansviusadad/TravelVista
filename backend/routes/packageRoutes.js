
import express from "express";
import Package from "../models/Package.js";

const router = express.Router();

// Get All Packages
router.get("/", async (req, res) => {
    try {
        const packages = await Package.find();
        res.status(200).json(packages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add Package
router.post("/", async (req, res) => {
    try {
        const newPackage = await Package.create(req.body);

        res.status(201).json({
            message: "Package Added Successfully",
            package: newPackage
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update Package
router.put("/:id", async (req, res) => {
    try {
        const updatedPackage = await Package.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedPackage) {
            return res.status(404).json({
                message: "Package Not Found"
            });
        }

        res.status(200).json({
            message: "Package Updated Successfully",
            package: updatedPackage
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete Package
router.delete("/:id", async (req, res) => {
    try {
        const deletedPackage = await Package.findByIdAndDelete(
            req.params.id
        );

        if (!deletedPackage) {
            return res.status(404).json({
                message: "Package Not Found"
            });
        }

        res.status(200).json({
            message: "Package Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
