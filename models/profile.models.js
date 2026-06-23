const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
    fullName: { 
        type: String,
        required: true 
    },
    username: {
        type: String,
        required: true,
        unique: true
    },
    bio: {
        type: String,
        maxlength: 200
    },
    profilePicUrl: {
        type: String,
        default: 'https://example.com/default-profile-pic.jpg',
    },
    followingCount: {
        type: Number,
        default: 0,
    },
    followerCount: {
        type: Number,
        default: 0,
    },
    companyName: {
        type: String,
        default: '',
    },
    location: {
        type: String,
        default: '',
    },
    portfolioUrl: {
        type: String,
        default: '',
    },
});

const Profile = mongoose.model('Profile', profileSchema);

module.exports = Profile;