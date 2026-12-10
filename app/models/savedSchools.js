// load the things we need
const mongoose = require('mongoose');
// const bcrypt   = require('bcrypt-nodejs');

// define the schema for our user model
const savedSchoolSchema = mongoose.Schema({

    schoolId: {
        type: String,
        required: true
    },
    schoolName: {
        type: String,
        required: true
    },
    schoolTotEnroll: {
        type: Number,
        min: 0,
        validate: Number.isInteger
    },
    schoolRating: {
        type: Number,
        min: 0,
        max: 10
    },
    address: {
        street: String,
        city: String,
        state: String,
        zip: String
    },

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    status: {
        type: String,
        default: 'Interested'
    },
    notes: {
        type: String,
        default: ''
    }

});


module.exports = mongoose.model('SavedSchool', savedSchoolSchema);
