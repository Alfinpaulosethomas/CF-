const express = require("express");
const router = express.Router();
const Complaint = require("../models/Complaint");
const Feedback = require("../models/Feedback");
const Faculty = require("../models/Faculty");

const escapeRegExp = (value) =>
  String(value || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const pickFacultyByUsernamePrefix = async (prefix) => {
  const matchedFaculty = await Faculty.find({
    username: { $regex: `^${escapeRegExp(prefix)}`, $options: "i" },
  })
    .sort({ username: 1 })
    .lean();

  if (!matchedFaculty.length) return null;

  const randomIndex = Math.floor(Math.random() * matchedFaculty.length);
  return matchedFaculty[randomIndex];
};

/* CREATE COMPLAINT */
router.post("/create", async (req, res) => {
  try {
    const { complaintText, selectedAuthority, studentId } = req.body;
    const normalizedAuthority = String(selectedAuthority || "")
      .trim()
      .toUpperCase();

    const targetPrefix = normalizedAuthority === "CFA" ? "HOD" : "CFA";
    const assignedFaculty = await pickFacultyByUsernamePrefix(targetPrefix);
    const forwardedTo = assignedFaculty?.username || targetPrefix;

    const newComplaint = new Complaint({
      complaintText,
      selectedAuthority,
      forwardedTo,
      student: studentId,
    });

    await newComplaint.save();

    res.json({
      message: "Complaint submitted successfully",
      assignedTo: forwardedTo,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

/* GET STUDENT COMPLAINTS */
router.get("/student/:studentId", async (req, res) => {
  const complaints = await Complaint.find({
    student: req.params.studentId,
  });

  res.json(complaints);
});

/* SUBMIT FEEDBACK */
router.post("/feedback", async (req, res) => {
  const { teacherName, feedbackText, studentId } = req.body;

  const newFeedback = new Feedback({
    teacherName,
    feedbackText,
    student: studentId,
  });

  await newFeedback.save();

  res.json({ message: "Feedback submitted successfully" });
});

module.exports = router;
