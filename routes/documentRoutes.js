const router = require("express").Router();
const multer = require("multer");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const ctrl = require("../controllers/documentController");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage });

router.post("/upload", auth, role("admin", "editor"), upload.single("file"), ctrl.upload);
router.get("/", auth, ctrl.getAll);
router.put("/version/:id", auth, role("admin", "editor"), upload.single("file"), ctrl.addVersion);
router.get("/search", auth, ctrl.search);
router.get("/view/:id/:version", auth, async (req,res)=>{
  const doc = await Document.findById(req.params.id);

  const file = doc.versions[req.params.version];
  res.sendFile(require("path").resolve(file.filePath));
});
router.put("/version/:id", auth, role("admin","editor"), upload.single("file"), async (req,res)=>{
  const doc = await Document.findById(req.params.id);
  doc.versions.push({ filePath: req.file.path });
  await doc.save();
  res.json(doc);
});

module.exports = router;
