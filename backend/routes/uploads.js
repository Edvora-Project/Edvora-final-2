const express = require('express');
const router = express.Router();
const multer = require('multer');
const File = require('../models/file');
const Project = require('../models/project');
const auth = require('../middleware/auth');


const storage = multer.diskStorage({
destination: function (req, file, cb) {
cb(null, process.env.UPLOAD_DIR || 'uploads');
},
filename: function (req, file, cb) {
const name = Date.now() + '-' + file.originalname.replace(/\s+/g,'_');
cb(null, name);
}
});
const upload = multer({ storage });


// upload file and attach to a project
router.post('/:projectId', auth, upload.single('file'), async (req,res)=>{
const f = await File.create({
filename: req.file.filename,
originalName: req.file.originalname,
mimeType: req.file.mimetype,
size: req.file.size,
path: req.file.path,
uploader: req.user.id,
project: req.params.projectId
});
await Project.findByIdAndUpdate(req.params.projectId, { $push: { files: f._id } });
res.json(f);
});


// download / get file metadata
router.get('/file/:id', auth, async (req,res)=>{
const f = await File.findById(req.params.id);
if(!f) return res.status(404).send('Not found');
res.json(f);
});


module.exports = router;