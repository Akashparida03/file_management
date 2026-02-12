const Document = require("../models/Document");

exports.upload = async (req, res) => {
  const { title, description, tags } = req.body;

  const doc = await Document.create({
    title,
    description,
    tags: tags ? tags.split(",") : [],
    owner: req.user.id,
    versions: [{ filePath: req.file.path }]
  });

  res.json(doc);
};

exports.getAll = async (req, res) => {
  const docs = await Document.find().populate("owner", "name");
  res.json(docs);
};

exports.addVersion = async (req, res) => {
  const doc = await Document.findById(req.params.id);
  doc.versions.push({ filePath: req.file.path });
  await doc.save();
  res.json(doc);
};

exports.search = async (req, res) => {
  const { tag, keyword } = req.query;

  const query = {};
  if (tag) query.tags = tag;
  if (keyword) query.title = { $regex: keyword, $options: "i" };

  const docs = await Document.find(query);
  res.json(docs);
};
