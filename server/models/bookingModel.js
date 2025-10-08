import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", required: true },
    packageId: { type: mongoose.Schema.Types.ObjectId, ref: "Package", required: false }, // Single package
    // tests: [
    //     {
    //         testId: { type: mongoose.Schema.Types.ObjectId, ref: "Test", required: false }, // Multiple tests
    //     },
    // ],

    tests: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Test",
            // required: [false, "At least one test is required in the package"],
            required: false,
        },
    ],

    status: { type: String, default: "Pending" },
    totalPrice: { type: Number }, // Calculated total price
    bookingDate: { type: Date, default: Date.now },
},{ strict: false });

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
