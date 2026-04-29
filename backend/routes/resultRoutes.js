const express = require("express");
const router = express.Router();
const Result = require("../models/Result");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// GET
router.get("/", async (req, res) => {
  const results = await Result.find();
  res.json(results);
});

// ADD
router.post("/", async (req, res) => {
  const result = new Result(req.body);
  await result.save();
  res.json(result);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const updated = await Result.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Result.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// Only logged-in users can view
router.get("/", auth, async (req, res) => {
  const results = await Result.find();
  res.json(results);
});

// Only admin + teacher can add
router.post("/", auth, role(["admin", "teacher"]), async (req, res) => {
  const result = new Result(req.body);
  await result.save();
  res.json(result);
});

// Only admin + teacher can edit
router.put("/:id", auth, role(["admin", "teacher"]), async (req, res) => {
  const updated = await Result.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// Only admin can delete
router.delete("/:id", auth, role(["admin"]), async (req, res) => {
  await Result.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;