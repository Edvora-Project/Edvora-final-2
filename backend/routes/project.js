const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Project = require('../models/project');
const User = require('../models/user');


// create project
router.post('/', auth, async (req,res)=>{
const { title, description } = req.body;
const project = await Project.create({ owner: req.user.id, title, description });
res.json(project);
});


// get projects for dashboard (students: own, seniors: all or assigned)
router.get('/', auth, async (req,res)=>{
if(req.user.role === 'student'){
const projects = await Project.find({ owner: req.user.id }).populate('files');
return res.json(projects);
}
// senior: list all students' submitted projects
const projects = await Project.find().populate('owner').populate('files');
res.json(projects);
});


// senior connects to a student (assign reviewer)
router.post('/:projectId/connect', auth, async (req,res)=>{
if(req.user.role !== 'senior') return res.status(403).json({ message:'Only seniors can connect' });
const project = await Project.findById(req.params.projectId);
if(!project) return res.status(404).json({ message:'Project not found' });
// add the senior as reviewer
project.reviewers.push(req.user.id);
project.status = 'reviewing';
await project.save();
// optionally mark user's connectedTo
await User.findByIdAndUpdate(project.owner, { connectedTo: req.user.id });
res.json({ message:'Connected', project });
});


module.exports = router;