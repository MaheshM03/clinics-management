exports.createDoctor = async (req, res) => {
  try {
    // Mock create for in-memory storage
    const doctor = { ...req.body, _id: Date.now().toString() };
    res.status(201).json(doctor);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getDoctors = async (req, res) => {
  try {
    // Mock data for in-memory storage
    const doctors = [
      {
        _id: "1",
        userId: { _id: "1", name: "Dr. John Doe", email: "john@example.com" },
        specialization: "Cardiology",
        fees: 500
      },
      {
        _id: "2",
        userId: { _id: "2", name: "Dr. Jane Smith", email: "jane@example.com" },
        specialization: "Dermatology",
        fees: 300
      }
    ];
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
