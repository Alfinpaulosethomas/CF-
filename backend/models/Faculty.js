const mongoose = require("mongoose");

const facultySchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  authority: {
    type: String,
    enum: ["HOD", "CFA", "Faculty", "Higher Authorities"],
    required: true,
  },
  role: {
    type: String,
    default: "faculty",
  },
});

module.exports = mongoose.model("Faculty", facultySchema);
