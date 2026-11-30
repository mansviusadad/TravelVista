
import express from "express";
import Contact from "../models/Contact.js";

const router = express.Router();

// Submit Contact Message
router.post("/", async (req, res) => {
    try {
        const contact = await Contact.create(req.body);

        res.status(201).json({
            message: "Message Submitted Successfully",
            contact
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get All Contact Messages
router.get("/", async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.status(200).json(contacts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete Contact Message
router.delete("/:id", async (req, res) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);

        if (!contact) {
            return res.status(404).json({ message: "Message Not Found" });
        }

        res.status(200).json({
            message: "Message Deleted Successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
