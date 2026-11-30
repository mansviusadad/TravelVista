
import express from "express";
import Review from "../models/Review.js";

const router = express.Router();

// Add Review
router.post("/", async (req, res) => {
  try {
    const review = await Review.create(req.body);

    res.status(201).json({
      message: "Review Submitted Successfully",
      review
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get All Reviews
router.get("/", async (req, res) => {
  try {
    const reviews = await Review.find()
      .populate("destination")
      .sort({ createdAt: -1 });

    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete Review
router.delete("/:id", async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);

    if (!review) {
      return res.status(404).json({ message: "Review Not Found" });
    }

    res.status(200).json({ message: "Review Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
