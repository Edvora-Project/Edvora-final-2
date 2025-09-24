const mongoose = require('mongoose');


const UserSchema = new mongoose.Schema({
name: { type: String, required: true },
email: { type: String, required: true, unique: true },
password: { type: String, required: true },
role: { type: String, enum: ['student','senior'], default: 'student' },
connectedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // when senior connects to a student or vice versa
}, { timestamps: true });


module.exports = mongoose.model('User', UserSchema);