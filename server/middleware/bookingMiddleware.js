import Booking from "../models/bookingModel.js";


// export const bookingMiddleware = async (req, res) => {
//   try {
//     const data = req.body;
//     const { bookingId } = req.params;

//     let booking;

//     if (bookingId) {
     
//       booking = await Booking.findByIdAndUpdate(
//         bookingId,
//         { $set: data },
//         { new: true, runValidators: false, strict: false }
//       );

//       if (!booking) {
//         return res.status(404).json({ success: false, message: "Booking not found" });
//       }
//     } else {
      
//       booking = new Booking(data);

  
//       booking.$__.strictMode = false;
//       await booking.save();
//     }

  
//     return res.status(200).json({
//       success: true,
//       message: bookingId ? "Booking updated successfully" : "Booking created successfully",
//       data: { ...data, ...booking.toObject() },
//     });
//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({ success: false, message: "Server error", error: error.message });
//   }
// };




// export const bookingMiddleware = async (req, res) => {
//   try {
//     const { bookingId } = req.params;

//     const allowedFields = [
      
//       "userId",
//       "packageId",
//       "tests",
//       "status",
//       "totalPrice",
//       "bookingDate",

//       // Appointment / new fields
//       "LabID",
//       "PatientID",
//       "Username",
//       "SelectedTest",
//       "SelectedProfile",
//       "SelectedPopularTest",
//       "EnteredTest",
//       "AppointmentDate",
//       "AppointmentAddress",
//       "RefDocID",
//       "RefDocName",
//       "PatientName",
//       "IsRefering",
//       "Age",
//       "Gender",
//       "Pincode",
//       "CollectionCenterID",
//       "AffiliationID",
//       "IsHomeCollection",
//       "DeviceType",
//       "Task",
//       "Prescription",
//       "PrescriptionTwo",
//       "PrescriptionThree",
//       "PrescriptionFour"
//     ];

   
//     let data = {};
//     for (let key of allowedFields) {
//       if (req.body[key] !== undefined) {
//         data[key] = req.body[key];
//       }
//     }

//     if (req.method === "POST") {
//       const booking = new Booking(data);
//       await booking.save();

//       return res.status(201).json({
//         success: true,
//         message: "Booking created successfully",
//         data: booking,
//       });
//     }

//     if (req.method === "PUT" || req.method === "PATCH") {
//       if (!bookingId) {
//         return res.status(400).json({ success: false, message: "Booking ID required" });
//       }

//       const booking = await Booking.findByIdAndUpdate(
//         bookingId,
//         { $set: data },
//         { new: true, runValidators: true }
//       );

//       if (!booking) {
//         return res.status(404).json({ success: false, message: "Booking not found" });
//       }

//       return res.status(200).json({
//         success: true,
//         message: "Booking updated successfully",
//         data: booking,
//       });
//     }

//     if (req.method === "GET") {
//       if (bookingId) {
//         const booking = await Booking.findById(bookingId);
//         if (!booking) {
//           return res.status(404).json({ success: false, message: "Booking not found" });
//         }
//         return res.status(200).json({
//           success: true,
//           message: "Booking fetched successfully",
//           data: booking,
//         });
//       }

//       const allBookings = await Booking.find();
//       return res.status(200).json({
//         success: true,
//         message: "All bookings fetched successfully",
//         data: allBookings,
//       });
//     }

//     if (req.method === "DELETE") {
//       if (!bookingId) {
//         return res.status(400).json({ success: false, message: "Booking ID required" });
//       }

//       const booking = await Booking.findByIdAndDelete(bookingId);
//       if (!booking) {
//         return res.status(404).json({ success: false, message: "Booking not found" });
//       }

//       return res.status(200).json({
//         success: true,
//         message: "Booking deleted successfully",
//         data: booking,
//       });
//     }

//     return res.status(400).json({
//       success: false,
//       message: "Unsupported request method",
//     });
//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({
//       success: false,
//       message: "Server error",
//       error: error.message,
//     });
//   }
// };


export const bookingMiddleware = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { userId, packageId, testId } = req.query; // Query parameters for different IDs

    const allowedFields = [
      "userId",
      "packageId",
      "tests",
      "status",
      "totalPrice",
      "bookingDate",
      // Appointment / new fields
      "LabID",
      "PatientID",
      "Username",
      "SelectedTest",
      "SelectedProfile",
      "SelectedPopularTest",
      "EnteredTest",
      "AppointmentDate",
      "AppointmentAddress",
      "RefDocID",
      "RefDocName",
      "PatientName",
      "IsRefering",
      "Age",
      "Gender",
      "Pincode",
      "CollectionCenterID",
      "AffiliationID",
      "IsHomeCollection",
      "DeviceType",
      "Task",
      "Prescription",
      "PrescriptionTwo",
      "PrescriptionThree",
      "PrescriptionFour"
    ];

    let data = {};
    for (let key of allowedFields) {
      if (req.body[key] !== undefined) {
        data[key] = req.body[key];
      }
    }

    // ==================== POST ====================
    if (req.method === "POST") {
      const booking = new Booking(data);
      await booking.save();

      return res.status(201).json({
        success: true,
        message: "Booking created successfully",
        data: booking,
      });
    }

    // ==================== PUT / PATCH ====================
    if (req.method === "PUT" || req.method === "PATCH") {
      if (!bookingId) {
        return res.status(400).json({ success: false, message: "Booking ID required" });
      }

      const booking = await Booking.findByIdAndUpdate(
        bookingId,
        { $set: data },
        { new: true, runValidators: true }
      );

      if (!booking) {
        return res.status(404).json({ success: false, message: "Booking not found" });
      }

      return res.status(200).json({
        success: true,
        message: "Booking updated successfully",
        data: booking,
      });
    }

    // ==================== GET ====================
    if (req.method === "GET") {
      let bookings;

      if (bookingId) {
        // Get by booking ID
        bookings = await Booking.findById(bookingId);
        if (!bookings) {
          return res.status(404).json({ success: false, message: "Booking not found" });
        }
        return res.status(200).json({
          success: true,
          message: "Booking fetched successfully",
          data: bookings,
        });
      } else if (userId) {
        // Get all bookings by user ID
        bookings = await Booking.find({ userId })
          .populate("userId")
          .populate("packageId")
          .populate("tests");

        if (!bookings || bookings.length === 0) {
          return res.status(404).json({ success: false, message: "No bookings found for this user" });
        }

        return res.status(200).json({
          success: true,
          message: "User bookings fetched successfully",
          count: bookings.length,
          data: bookings,
        });
      } else if (packageId) {
        // Get all bookings by package ID
        bookings = await Booking.find({ packageId })
          .populate("userId")
          .populate("packageId")
          .populate("tests");

        if (!bookings || bookings.length === 0) {
          return res.status(404).json({ success: false, message: "No bookings found for this package" });
        }

        return res.status(200).json({
          success: true,
          message: "Package bookings fetched successfully",
          count: bookings.length,
          data: bookings,
        });
      } else if (testId) {
        // Get all bookings that contain specific test
        bookings = await Booking.find({ tests: { $in: [testId] } })
          .populate("userId")
          .populate("packageId")
          .populate("tests");

        if (!bookings || bookings.length === 0) {
          return res.status(404).json({ success: false, message: "No bookings found for this test" });
        }

        return res.status(200).json({
          success: true,
          message: "Test bookings fetched successfully",
          count: bookings.length,
          data: bookings,
        });
      } else if (req.query.status) {
        // Get bookings by status
        bookings = await Booking.find({ status: req.query.status })
          .populate("userId")
          .populate("packageId")
          .populate("tests");

        if (!bookings || bookings.length === 0) {
          return res.status(404).json({
            success: false,
            message: `No ${req.query.status} bookings found`,
          });
        }

        return res.status(200).json({
          success: true,
          message: `${req.query.status} bookings fetched successfully`,
          count: bookings.length,
          data: bookings,
        });
      } else {
        // Get all bookings with pagination
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        bookings = await Booking.find()
          .populate("userId")
          .populate("packageId")
          .populate("tests")
          .skip(skip)
          .limit(limit)
          .sort({ bookingDate: -1 });

        const total = await Booking.countDocuments();

        return res.status(200).json({
          success: true,
          message: "All bookings fetched successfully",
          count: bookings.length,
          total,
          page,
          pages: Math.ceil(total / limit),
          data: bookings,
        });
      }
    }

    // ==================== DELETE ====================
    if (req.method === "DELETE") {
      if (!bookingId) {
        return res.status(400).json({ success: false, message: "Booking ID required" });
      }

      const booking = await Booking.findByIdAndDelete(bookingId);
      if (!booking) {
        return res.status(404).json({ success: false, message: "Booking not found" });
      }

      return res.status(200).json({
        success: true,
        message: "Booking deleted successfully",
        data: booking,
      });
    }

    // ==================== UNSUPPORTED ====================
    return res.status(400).json({
      success: false,
      message: "Unsupported request method",
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

