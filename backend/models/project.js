const mongoose = require('mongoose');


const ProjectSchema = new mongoose.Schema({
owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
title: String,
description: String,
files: [{ type: mongoose.Schema.Types.ObjectId, ref: 'File' }],
reviewers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
status: { type: String, enum: ['draft','submitted','reviewing','completed'], default: 'draft' }
}, { timestamps: true });


module.exports = mongoose.model('Project', ProjectSchema);