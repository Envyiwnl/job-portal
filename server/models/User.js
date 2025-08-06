const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        match: /.+\@.+\..+/
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
    },
    role: {
        type: String,
        enum: ['admin', 'user'],
        default: 'user'
    },
}, { timestamps: true });

userSchema.methods.toJSON = function() {
    const obj = this.toObject();
    delete obj.password; // Exclude password from JSON output
    return obj;
};

module.exports = mongoose.model('User', userSchema);