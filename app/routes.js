const { ObjectId } = require('mongodb')

// Load the Saved Schools Model
const savedSchool = require('./models/savedSchools.js');
module.exports = function (app, passport, db, testGemini, curriculum) {

  // normal routes ===============================================================

  // creating database without mongoose in MongoDbn
  app.get('/', function (req, res) {
    db.collection('test').insertOne({ 'district': 'Neshaminy', 'schools': [{ 'name': 'Neshaminy Hs' }] })
    res.render('index.ejs');
  });
  //show the home page (will also have our login links)
  // PROFILE SECTION =========================
  app.get('/profile', isLoggedIn, function (req, res) {
    db.collection('messages').find().toArray((err, result) => {
      if (err) return console.log(err)
      res.render('profile.ejs', {

        user: req.user,
        school: result
      })
    })
  });

  // Route for resources ======================
  app.get('/resources', isLoggedIn, (req, res) => {

    res.render('resources.ejs', {
        address: req.query.address || '',
        user: req.user
    });

});

  // School SECTION =========================
  app.get('/school/:id', isLoggedIn, function (req, res) {
    db.collection('messages').find().toArray((err, result) => {
      if (err) return console.log(err)
      res.render('school.ejs', {

        user: req.user,
        // key should match what the client side is
        schoolId: req.params.id
      })
    })
  });

  // route for grade matching and using gemini
  app.post('/gradeMatch', async (req, res) => {

    const { country, preGrade, age } = req.body;

    if (!country || !preGrade || !age) {
      return res.status(400).json({
        error: "All fields are required"
      });
    }


    // Call my function from server where the logic resides
    const result = await testGemini(
      country, preGrade, age
    );
    // sending result over 
    res.json(result);

  });

  //Route to get the curicullum guide
  app.get('/curriculum/:grade', (req, res) => {

    const { grade } = req.params;

    console.log(grade);
    console.log(typeof curriculum);
    console.log(Array.isArray(curriculum))

    const subjects = curriculum.filter(item => item.grade === grade);

    res.json(subjects);
  });
  // render the gradeMatch page
  app.get('/gradeMatch', (req, res) => {
    res.render('gradeMatch.ejs');
  });
  // Saved school ids for bookmark state
  app.get('/api/savedSchoolIds', isLoggedIn, async (req, res) => {
    try {
      const schools = await savedSchool.find({ userId: req.user._id }).select('schoolId');
      res.json({ ids: schools.map(s => s.schoolId) });
    } catch (error) {
      console.error(error);
      res.status(500).json({ ids: [] });
    }
  });

  // Saved School SECTION =========================
  app.post('/saveSchool', isLoggedIn, async (req, res) => {

    const schoolId = req.body.schoolId;
    const userId = req.user._id;

    try {

      const existingSchool = await savedSchool.findOne({
        schoolId: schoolId,
        userId: userId
      });

      console.log(existingSchool);

      if (existingSchool) {
        await savedSchool.deleteOne({
          schoolId: schoolId,
          userId: userId
        })
        res.status(200).json({ isSaved: false });
      } else {
        await savedSchool.create({
          schoolId: schoolId,
          schoolName: req.body.schoolName,
          schoolTotEnroll: req.body.schoolTotEnroll,
          schoolRating: req.body.schoolRating,
          address: {
            street: req.body.street,
            city: req.body.city,
            state: req.body.state,
            zip: req.body.zip
          },
          userId: userId
        })
        res.status(200).json({ isSaved: true });
      }

    } catch (error) {
      console.error(error);
      res.status(500).send('Error saving school');
    }
  });

  app.patch('/updateSavedSchool', isLoggedIn, async (req, res) => {

    const { schoolId, status } = req.body;
    const userId = req.user._id;

});

  // Opening the Saved School EJS =========================
  app.get('/savedSchools', isLoggedIn, async (req, res) => {

    const userId = req.user._id;

    const schools = await savedSchool.find({
      userId: userId
    });

    db.collection('savedschools').find().toArray((err, result) => {
      console.log(result)
      if (err) return console.log(err)
      res.render('savedSchool.ejs', {
        user: req.user,
        schools: result,
      })
    })

    // res.render('savedSchool.ejs', {
    //     user: req.user,
    //     schools: schools,
    //     schoolId : schoolId,
    //     schoolName : schoolName
    // });

  });

  //loading information from saved School Database =========================
  app.get('/savedSchools', isLoggedIn, (req, res) => {
    db.collection('savedschools').find()
  });
  // LOGOUT ==============================
  app.get('/logout', function (req, res) {
    req.logout(() => {
      console.log('User has logged out!')
    });
    res.redirect('/');
  });

  // message board routes ===============================================================

  app.post('/messages', (req, res) => {
    db.collection('messages').save({ name: req.body.name, msg: req.body.msg, int: req.body.int, unpaid: true, thumbDown: 0 }, (err, result) => {
      if (err) return console.log(err)
      console.log('saved to database')
      res.redirect('/profile')
    })
  })

  app.put('/messages', (req, res) => {
    db.collection('messages')
      .findOneAndUpdate({ _id: new ObjectId(req.body.id) }, [{
        $set: {
          unpaid: { $not: ['$unpaid'] }
        }
      }], {
        sort: { _id: -1 },
        upsert: true
      }, (err, result) => {
        if (err) return res.send(err)
        res.send(result)
      })
  })

  //   app.put('/direction', (req, res) => {
  //   db.collection('messages')
  //   .findOneAndUpdate({name: req.body.name, msg: req.body.msg}, {
  //     $set: {
  //       thumbUp:req.body.thumbUp - 1
  //     }
  //   }, {
  //     sort: {_id: -1},
  //     upsert: true
  //   }, (err, result) => {
  //     if (err) return res.send(err)
  //     res.send(result)
  //   })
  // })
  app.delete('/messages', (req, res) => {
    db.collection('messages').findOneAndDelete({ name: req.body.name, msg: req.body.msg }, (err, result) => {
      if (err) return res.send(500, err)
      res.send('Message deleted!')
    })
  })

  // =============================================================================
  // AUTHENTICATE (FIRST LOGIN) ==================================================
  // =============================================================================

  // locally --------------------------------
  // LOGIN ===============================
  // show the login form
  app.get('/login', function (req, res) {
    res.render('login.ejs', { message: req.flash('loginMessage') });
  });

  // process the login form
  app.post('/login', passport.authenticate('local-login', {
    successRedirect: '/profile', // redirect to the secure profile section
    failureRedirect: '/login', // redirect back to the signup page if there is an error
    failureFlash: true // allow flash messages
  }));

  // SIGNUP =================================
  // show the signup form
  app.get('/signup', function (req, res) {
    res.render('signup.ejs', { message: req.flash('signupMessage') });
  });

  // process the signup form
  app.post('/signup', passport.authenticate('local-signup', {
    successRedirect: '/profile', // redirect to the secure profile section
    failureRedirect: '/signup', // redirect back to the signup page if there is an error
    failureFlash: true // allow flash messages
  }));

  // =============================================================================
  // UNLINK ACCOUNTS =============================================================
  // =============================================================================
  // used to unlink accounts. for social accounts, just remove the token
  // for local account, remove email and password
  // user account will stay active in case they want to reconnect in the future

  // local -----------------------------------
  app.get('/unlink/local', isLoggedIn, function (req, res) {
    var user = req.user;
    user.local.email = undefined;
    user.local.password = undefined;
    user.save(function (err) {
      res.redirect('/profile');
    });
  });

};

// route middleware to ensure user is logged in
function isLoggedIn(req, res, next) {
  if (req.isAuthenticated())
    return next();

  res.redirect('/');
}
