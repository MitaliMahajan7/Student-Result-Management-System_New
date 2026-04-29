const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema({
  student: String,
  subject: String,
  marks: Number
});

module.exports = mongoose.model("Result", resultSchema);