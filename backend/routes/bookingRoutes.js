
import express from "express";
import Booking from "../models/Booking.js";
import jwt from "jsonwebtoken";

const router = express.Router();

// Verify Login
const verifyToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Please Login First"
            });
        }

        const token = authHeader.split(" ")[1];

        req.user = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        console.log("Logged In User:", req.user);

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or Expired Token"
        });
    }
};


// Add New Booking
router.post("/", verifyToken, async (req, res) => {
    try {

        console.log("BOOKING BODY:", req.body);
        console.log("DESTINATION:", req.body.destination);
        console.log("PACKAGE:", req.body.package);

        // Only Normal Users Can Book
        if (req.user.role !== "user") {
            return res.status(403).json({
                message: "Only Users Can Book"
            });
        }

        const {
            destination,
            package: packageId,
            customerName,
            email,
            travelDate,
            persons,
            totalPrice
        } = req.body;

        // Check Destination or Package ID
        if ((!destination && !packageId) || (destination && packageId)) {
            return res.status(400).json({
                message: "Please select either Destination or Package"
            });
        }

        // Create Booking
        const booking = await Booking.create({
            user: req.user.id,
            destination: destination || undefined,
            package: packageId || undefined,
            customerName,
            email,
            travelDate,
            persons,
            totalPrice
        });

        res.status(201).json({
            message: "Booking Created Successfully",
            booking
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});


// Get Bookings
router.get("/", verifyToken, async (req, res) => {
    try {

        let bookings;

        if (req.user.role === "admin") {

            // Admin Can See All Bookings
            bookings = await Booking.find()
                .populate("destination")
                .populate("package")
                .populate("user", "name email");

        } else if (req.user.role === "user") {

            // User Can See Only Own Bookings
            bookings = await Booking.find({
                user: req.user.id
            })
                .populate("destination")
                .populate("package");

        } else {

            return res.status(403).json({
                message: "Access Denied"
            });

        }

        res.status(200).json(bookings);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});


// Update Booking Status (Admin Only)
router.put("/:id", verifyToken, async (req, res) => {
    try {

        if (req.user.role !== "admin") {
            return res.status(403).json({
                message: "Admin Access Only"
            });
        }

        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            {
                status: req.body.status
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!booking) {
            return res.status(404).json({
                message: "Booking Not Found"
            });
        }

        res.status(200).json({
            message: "Booking Status Updated Successfully",
            booking
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});

export default router;
