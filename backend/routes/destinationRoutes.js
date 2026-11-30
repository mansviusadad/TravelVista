
import express from "express";
import Destination from "../models/Destination.js";

const router = express.Router();
console.log("Destination:", typeof Destination);
console.log("Find:", typeof Destination.find);

router.get("/", async (req, res) => {
    try {
        const destinations = await Destination.find();
        res.status(200).json(destinations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const destination = await Destination.create(req.body);

        res.status(201).json({
            message: "Destination Added Successfully",
            destination
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update Destination
router.put("/:id", async (req, res) => {
    try {
        const destination = await Destination.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!destination) {
            return res.status(404).json({
                message: "Destination Not Found"
            });
        }

        res.status(200).json({
            message: "Destination Updated Successfully",
            destination
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

 // Delete Destination
router.delete("/:id", async (req, res) => {
    try {
        const destination = await Destination.findByIdAndDelete(
            req.params.id
        );

        if (!destination) {
            return res.status(404).json({
                message: "Destination Not Found"
            });
        }

        res.status(200).json({
            message: "Destination Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});



export default router;
