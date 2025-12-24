const Prescription = require("../models/Prescription");
const PDFDocument = require("pdfkit");

exports.createPrescription = async (req, res) => {
  try {
    const prescription = await Prescription.create(req.body);
    res.status(201).json(prescription);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getPrescriptionsByPatient = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({
      patientId: req.user.id
    });
    res.json(prescriptions);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.downloadPDF = (req, res) => {
  const doc = new PDFDocument();
  res.setHeader("Content-Type", "application/pdf");
  doc.pipe(res);

  doc.fontSize(18).text("Clinic Prescription", { align: "center" });
  doc.moveDown();
  doc.text("Diagnosis: General Checkup");
  doc.text("Medicine: Paracetamol 500mg");
  doc.text("Duration: 3 days");

  doc.end();
};
