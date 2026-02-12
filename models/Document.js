const mongoose = require("mongoose");

const versionSchema = new mongoose.Schema({
  filePath: String,
  uploadedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Document", new mongoose.Schema({
  title: String,
  description: String,
  tags: [String],
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  versions: [versionSchema],
  createdAt: { type: Date, default: Date.now }
}));
