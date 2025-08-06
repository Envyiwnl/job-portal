const mongoose = require('mongoose');

const applicantSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true},
    email: {
        type: String,
        required: true,
        unique: true,
        match: /.+\@.+\..+/
    },
    role: {
        type: String,
        enum: ['intern', 'full-time', 'part-time'],
        required: true
    },
    resumeURL: {
        type: String
    },
    appliedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Applicant', applicantSchema);