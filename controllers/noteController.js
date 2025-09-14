const Note = require("../models/Note");

const getNotes = async (req, res) => {
  const tenantId = req.user.tenant._id;
  const notes = await Note.find({ tenant: tenantId });
  res.json(notes);
};

const getNote = async (req, res) => {
  const note = await Note.findOne({ _id: req.params.id, tenant: req.user.tenant._id });
  if (!note) return res.status(404).json({ message: "Note not found" });
  res.json(note);
};

const createNote = async (req, res) => {
  const tenant = req.user.tenant;
  if (tenant.plan === "free") {
    const count = await Note.countDocuments({ tenant: tenant._id });
    if (count >= 3) return res.status(403).json({ message: "Free plan limit reached" });
  }

  const note = new Note({ ...req.body, tenant: tenant._id });
  await note.save();
  res.json(note);
};

const updateNote = async (req, res) => {
  const note = await Note.findOneAndUpdate(
    { _id: req.params.id, tenant: req.user.tenant._id },
    req.body,
    { new: true }
  );
  if (!note) return res.status(404).json({ message: "Note not found" });
  res.json(note);
};

const deleteNote = async (req, res) => {
  const note = await Note.findOneAndDelete({ _id: req.params.id, tenant: req.user.tenant._id });
  if (!note) return res.status(404).json({ message: "Note not found" });
  res.json({ message: "Deleted successfully" });
};

module.exports = { getNotes, getNote, createNote, updateNote, deleteNote };
