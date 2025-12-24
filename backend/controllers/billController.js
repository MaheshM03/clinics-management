const Bill = require("../models/Bill");

exports.createBill = async (req, res) => {
  try {
    const bill = await Bill.create(req.body);
    res.status(201).json(bill);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.getBills = async (req, res) => {
  try {
    const bills = await Bill.find();
    res.json(bills);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

exports.markPaid = async (req, res) => {
  try {
    const bill = await Bill.findByIdAndUpdate(
      req.params.id,
      { paid: true },
      { new: true }
    );
    res.json(bill);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
