// server.js

// set up ======================================================================
// get all the tools we need
require('dotenv').config() //Required so Node can understand that to look for in the env
const express = require('express');
const app = express();
const port = process.env.PORT || 8080;
const MongoClient = require('mongodb').MongoClient
const mongoose = require('mongoose');
const passport = require('passport');
const flash = require('connect-flash');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const session = require('express-session');
// const { GoogleGenAI } = require("@google/genai");
// Importing curriculum data
const curriculum = require('./PaCurriculum/curriculum.json');



// const { data } = require('react-router-dom');

// getResources(
//     '1650 N Woodbourne Rd, Langhorne, PA',
//     'Tutoring centers'
// )
// .then(data => console.log(JSON.stringify(data, null, 2)))
// .catch(console.error);
// console.log(subjects);
// Getting things from env
// const ai = new GoogleGenAI({
//   apiKey: process.env.GEMINI_API_KEY
// });
const aiModel = process.env.GEMINI_MODEL;
const uri = process.env.MONGODB_URI
// console.log(configDB.URI)
let db

// configuration ===============================================================
mongoose.connect(uri, (err, database) => {

  if (err) return console.log(err)
  db = database
  require('./app/routes.js')(app, passport, db, testGemini, curriculum);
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

// Resources Logic
async function getResources(address, category) {

    const url = 'https://places.googleapis.com/v1/places:searchText';

    const response = await fetch(url, {
        method: 'POST',

        headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': process.env.GOOGLE_PLACES_API_KEY,
            'X-Goog-FieldMask': 'places.displayName,places.formattedAddress,places.googleMapsUri'
        },

        body: JSON.stringify({
            textQuery: `${category} near ${address}`,
            pageSize: 5
        })
    });

    const data = await response.json();

    if (!response.ok) {
        console.error(data);
        throw new Error('Failed to retrieve resources');
    }

    return data.places || [];
}
// Resources to search up around area
app.get('/api/resources', async (req, res) => {

    const { address, category } = req.query;

    if (!address || !category) {
        return res.status(400).json({
            error: 'Address and category are required'
        });
    }

    try {

        const resources = await getResources(address, category);

        res.json(resources);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Failed to retrieve resources'
        });
    }
});
// Testing curriculum
// const subjects = curriculum
//   .filter(item => item.grade === "8")
//   .map(item => ({
//     subject: item.subject,
//     subjectId: item.subjectId
//   }));
// Test Me Using Gemini
async function testGemini(country, preGrade, age) {
    console.time("Gemini Response");

    try {
        const response = await fetch(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                method: "POST",

                headers: {
                    Authorization: `Bearer ${process.env.GEMINI_API_KEY}`,
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    model: process.env.GEMINI_MODEL,

                    messages: [
                        {
                            role: "user",
                            content: `Determine the estimated US grade equivalent
                            for a student with the following information:

                            Country: ${country}
                            Previous grade: ${preGrade}
                            Age: ${age}

                            Return a JSON object containing only
                            country, originalGrade, usGrade,
                            and typicalAgeRange.`
                        }
                    ],

                    response_format: {
                        type: "json_object"
                    },

                    temperature: 0,
                    max_tokens: 200,

                    provider: {
                        sort: "latency",
                        require_parameters: true
                    }
                }),

                signal: AbortSignal.timeout(15000)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(JSON.stringify(data));
        }

        const result = data.choices[0].message.content;

        console.log(result);
        console.log(data.usage);

        return JSON.parse(result);

    } catch (error) {
        console.error("OpenRouter Error:", error.message);
        throw error;

    } finally {
        console.timeEnd("Gemini Response");
    }
}

// testGemini();


// launch ======================================================================
app.listen(port);
console.log('The magic happens on port ' + port);




app.use(express.static(__dirname));

// District Api 
app.put('/api/districts', async (req, res) => {
  const userDisInp = req.body.districtName;
   let districtData;

    try {

        const dbDistrictData = await db.collection('district')
            .findOne({ district: userDisInp });

        if (dbDistrictData) {

            districtData = dbDistrictData.districtData;

        } else {

            const response = await fetch(
                `https://api.districtapi.dev/v1/districts/search?name=${encodeURIComponent(userDisInp)}`,
                {
                    headers: {
                        'X-API-Key': process.env.DISTRICT_API_KEY
                    }
                }
            );

            if (!response.ok) {
                throw new Error('District API request failed');
            }

            districtData = await response.json();

            await db.collection('district').insertOne({
                district: userDisInp,
                districtData: districtData
            });
        }

        res.json({ data: districtData });

    } catch (error) {

        console.error(error);
        res.status(500).json({ error: 'API request failed' });

    }
});
// async function getDistrictDemographics(disId) {

//     const response = await fetch(
//         `https://educationdata.urban.org/api/v1/school-districts/ccd/enrollment/2023/grade-99/race/?leaid=${disId}`
//     );

//     if (!response.ok) {
//     console.log('Status:', response.status);
//     console.log('Response:', await response.text());

//     throw new Error('Demographics API request failed');
// }

//     const data = await response.json();

//     return data.results;
// }
// getDistrictDemographics('4218840')
//     .then(data => console.log(data))
//     .catch(error => console.error(error));
// gettin ID from url based off what  the users pick
app.get('/districts/:disId/schools', async (req, res) => {

    const disId = req.params.disId;

    try {

        const dbSchools = await db.collection('districtSchools')
            .findOne({ districtId: disId });

        if (dbSchools) {
            return res.json(dbSchools.schoolData);
        }

        const schoolResponse = await fetch(
            `https://api.districtapi.dev/v1/districts/${disId}/schools`,
            {
                headers: {
                    'X-API-Key': process.env.DISTRICT_API_KEY
                }
            }
        );

        if (!schoolResponse.ok) {
            throw new Error('School API request failed');
        }

        const schoolData = await schoolResponse.json();

        await db.collection('districtSchools').insertOne({
            districtId: disId,
            schoolData: schoolData
        });

        res.json(schoolData);

    } catch (error) {

        console.error(error);
        res.status(500).json({ error: 'API request failed' });

    }

});
// School page 
app.get('/api/schools/:id', async (req, res) => {
  const schoolId = req.params.id
  let schIdData;
  try {
    const dbSchoolData = await db.collection('schools').findOne({ 'nces-Id': schoolId });
    if (dbSchoolData) {
      schIdData = dbSchoolData.schoolInfo;
      console.log('School retrieved from MongoDB');
    }
    else {
      const schIdRes = await fetch(`https://api.districtapi.dev/v1/schools/${schoolId}?`,
        {
          headers: {
            'X-API-Key': process.env.DISTRICT_API_KEY
          }
        }
      )
      schIdData = await schIdRes.json();
      await db.collection('schools').insertOne({ 'nces-Id': schoolId, 'schoolInfo': schIdData })
      console.log('School retrieved from Api')
    }

    res.json(schIdData);

  }
  catch (error) {
    console.error(error);
    res.status(500).json({ error: 'API request failed' });
  }
}
)


