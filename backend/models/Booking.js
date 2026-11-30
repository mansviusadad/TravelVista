
import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    destination: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Destination",
        required: function () {
            return !this.package;
        }
    },

    package: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Package",
        required: function () {
            return !this.destination;
        }
    },

    customerName: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    travelDate: {
        type: Date,
        required: true
    },

    persons: {
        type: Number,
        required: true,
        min: 1
    },

    totalPrice: {
        type: Number,
        required: true,
        min: 0
    },

    status: {
        type: String,
        default: "Pending"
    }

}, { timestamps: true });

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
