const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
    phone: { type: String, required: true }, // From your Login/OTP screen
    email: { type: String },
    name: { type: String }
}, { timestamps: true });
module.exports = mongoose.model('User', UserSchema);
