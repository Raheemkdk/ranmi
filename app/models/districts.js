// load the things we need
const mongoose = require('mongoose');
// const bcrypt   = require('bcrypt-nodejs');

// define the schema for our user model
const districtSchema = mongoose.Schema({

    address            : {
        street       : String,
        city          : String,
        street       : String,
    },
    facebook         : {
        id           : String,
        token        : String,
        name         : String,
        email        : String
    },
    twitter          : {
        id           : String,
        token        : String,
        displayName  : String,
        username     : String
    },
    google           : {
        id           : String,
        token        : String,
        email        : String,
        name         : String
    }

});


module.exports = mongoose.model('Districts', districtSchema);
