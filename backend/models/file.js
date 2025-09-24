const mongoose = require('mongoose');


const FileSchema = new mongoose.Schema({
filename: String,
originalName: String,
mimeType: String,
size: Number,
path: String,
uploader: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' }
}, { timestamps: true });


module.exports = mongoose.model('File', FileSchema);