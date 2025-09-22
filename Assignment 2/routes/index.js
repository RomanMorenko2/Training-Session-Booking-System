var express = require('express');
var router = express.Router();
const Query = require('../models/help'); 

router.route('/')
.get((req, res, next)=> {
  res.render('index', { title: 'Training Session Booking' });
});

router.route('/help')
.get((req, res, next)=>{
  res.render('help', { title: 'Help' });
})

router.route('/help/submit_query')
.post((req,res,next)=>{
    console.log(req.body)
    Query.create(req.body)
    res.redirect('/')
});

router.route('/aboutus')
.get((req, res, next)=>{
  res.render('aboutus', { title: 'About us' });
});

module.exports = router;
