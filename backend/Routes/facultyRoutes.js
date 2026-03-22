const express = require("express");
const router = express.Router();
const Faculty = require("../models/Faculty");
const Complaint = require("../models/Complaint");
const Feedback = require("../models/Feedback");

const AUTHORITY_LABELS = {
  HOD: "HOD",
  CFA: "CFA",
  FACULTY: "Faculty",
  "HIGHER AUTHORITIES": "Higher Authorities",
};

const normalizeAuthority = (value) => String(value || "").trim().toUpperCase();
const authorityForStorage = (value) =>
  AUTHORITY_LABELS[normalizeAuthority(value)] || String(value || "").trim();
const escapeRegExp = (value) =>
  String(value || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const prefixForAuthority = (value) => {
  const normalized = normalizeAuthority(value);
  if (normalized === "CFA") return "CFA";
  if (normalized === "HOD") return "HOD";
  if (normalized === "FACULTY") return "FACULTY";
  if (normalized === "HIGHER AUTHORITIES") return "HIGHER";
  return String(value || "").trim();
};
const authorityVariants = (value) => {
  const normalized = normalizeAuthority(value);
  const stored = authorityForStorage(value);

  return [...new Set([normalized, stored, String(value || "").trim()])].filter(
    Boolean
  );
};

/* FACULTY LOGIN */
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const faculty = await Faculty.findOne({ username, password });

    if (!faculty) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.json({
      message: "Login successful",
      facultyId: faculty._id,
      username: faculty.username,
      role: faculty.role,
      authority: faculty.authority,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

/* GET COMPLAINTS FOR FACULTY AUTHORITY */
router.get("/complaints/:authority", async (req, res) => {
  try {
    const { authority } = req.params;
    const { username } = req.query;
    const variants = authorityVariants(authority);
    const filters = [];

    if (username) {
      filters.push({
        forwardedTo: { $regex: `^${escapeRegExp(username)}$`, $options: "i" },
      });
    } else {
      filters.push({ forwardedTo: { $in: variants } });
    }

    // Legacy records created before forwarding-to-username support.
    filters.push({
      forwardedTo: { $exists: false },
      selectedAuthority: { $in: variants },
    });

    const complaints = await Complaint.find({ $or: filters }).sort({
      createdAt: -1,
    });

    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

/* GET FEEDBACKS FOR A TEACHER */
router.get("/feedbacks/:teacherName", async (req, res) => {
  try {
    const { teacherName } = req.params;
    const feedbacks = await Feedback.find({
      teacherName: { $regex: `^${escapeRegExp(teacherName)}$`, $options: "i" },
    }).sort({ createdAt: -1 });

    res.json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

/* FORWARD COMPLAINT TO NEXT AUTHORITY */
router.patch("/complaints/:complaintId/forward", async (req, res) => {
  try {
    const { complaintId } = req.params;
    const { targetAuthority } = req.body;

    if (!targetAuthority) {
      return res.status(400).json({ message: "Target authority is required" });
    }

    const prefix = prefixForAuthority(targetAuthority);
    const matchedFaculty = await Faculty.find({
      username: { $regex: `^${escapeRegExp(prefix)}`, $options: "i" },
    })
      .sort({ username: 1 })
      .lean();

    let forwardedTo = authorityForStorage(targetAuthority);
    if (matchedFaculty.length) {
      const randomIndex = Math.floor(Math.random() * matchedFaculty.length);
      forwardedTo = matchedFaculty[randomIndex].username;
    }

    const updatedComplaint = await Complaint.findByIdAndUpdate(
      complaintId,
      { forwardedTo },
      { new: true }
    );

    if (!updatedComplaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.json({ message: "Complaint forwarded successfully", updatedComplaint });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
