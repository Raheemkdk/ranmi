// server.js

// set up ======================================================================
// get all the tools we need
require('dotenv').config()
const express  = require('express');
const app      = express();
const port     = process.env.PORT || 8080;
const MongoClient = require('mongodb').MongoClient
const mongoose = require('mongoose');
const passport = require('passport');
const flash    = require('connect-flash');

const morgan       = require('morgan');
const cookieParser = require('cookie-parser');
const bodyParser   = require('body-parser');
const session      = require('express-session');

// Getting things from env
const uri = process.env.MONGODB_URI
// console.log(configDB.URI)
let db

// configuration ===============================================================
mongoose.connect(uri, (err, database) => {
  
  if (err) return console.log(err)
  db = database
  require('./app/routes.js')(app, passport, db);
}); // connect to our database

require('./config/passport')(passport); // pass passport for configuration

// set up our express application
app.use(morgan('dev')); // log every request to the console
app.use(cookieParser()); // read cookies (needed for auth)
app.use(bodyParser.json()); // get information from html forms
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'))


app.set('view engine', 'ejs'); // set up ejs for templating

// required for passport
app.use(session({
    secret: 'rcbootcamp2021b', // session secret
    resave: true,
    saveUninitialized: true
}));
app.use(passport.initialize());
app.use(passport.session()); // persistent login sessions
app.use(flash()); // use connect-flash for flash messages stored in session


// launch ======================================================================
app.listen(port);
console.log('The magic happens on port ' + port);




app.use(express.static(__dirname));

app.put('/api/districts', async (req, res) => {
  const address = req.body.districtName;
  console.log(address)
  try {
    const response = await fetch(
      //Encoded URI Compoenent is a way to clean input so it works in uri(spaces replaced with '+')
      `https://api.districtapi.dev/v1/districts/search?name=${encodeURIComponent(address)}`,
      // `https://api.districtapi.dev/v1/districts/{${disId}}/schools?type=${encodeURIComponent(disId)}`,
      {
        headers: {
          'X-API-Key': process.env.DISTRICT_API_KEY
        }
      }
    );

    const data = await response.json();
    const disId = data.data[0].ncesId

    const schoolResponse = await fetch(
      //Encoded URI Compoenent is a way to clean input so it works in uri(spaces replaced with '+')
      `https://api.districtapi.dev/v1/districts/${disId}/schools?`,
      // `https://api.districtapi.dev/v1/districts/${disId}/schools?type=${encodeURIComponent(disId)}`,
      {
        headers: {
          'X-API-Key': process.env.DISTRICT_API_KEY
        }
      }
    );

    const schoolData = await schoolResponse.json();
    const schId = schoolData.data[0].ncesId
    console.log(schoolData)

    const schIdRes = await fetch(
      //Encoded URI Compoenent is a way to clean input so it works in uri(spaces replaced with '+')
      `https://api.districtapi.dev/v1/schools/${schId}?`,
      // `https://api.districtapi.dev/v1/districts/${disId}/schools?type=${encodeURIComponent(disId)}`,
      {
        headers: {
          'X-API-Key': process.env.DISTRICT_API_KEY
        }
      }
    );

    const schIdData = await schIdRes.json();
    console.log(schIdData)

    res.status(response.status).json({data, schoolData, schIdData});
    

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'API request failed' });
  }
});
