import PrescriptionReport from "../models/prescriptionReportSchema.js";

export const verifyPayment = async (req, res, next) => {
  try {
    const { reportId } = req.params;

    if (!reportId) {
      return res.status(400).json({ message: "Report ID is required" });
    }

    // Find the report by ID
    const report = await PrescriptionReport.findById(reportId);

    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    // Check if payment is done
    if (!report.paymentMode || !report.paymentAmount || report.paymentAmount <= 0) {
      return res.status(403).json({
        message: "Payment not completed. Please complete payment to download the report.",
      });
    }

    // Attach report to request for further use
    req.report = report;

    next();
  } catch (error) {
    console.error("Payment Verification Error:", error);
    res.status(500).json({ message: "Server error while verifying payment" });
  }
};
