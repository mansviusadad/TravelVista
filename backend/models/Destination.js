
import mongoose from "mongoose";

const destinationSchema = new mongoose.Schema({
    name: String,
    description: String,
    location: String,
    image: String,
    price: {
        type: Number,
        default: 0
    }
});

const Destination = mongoose.model("Destination", destinationSchema);

export default Destination;
