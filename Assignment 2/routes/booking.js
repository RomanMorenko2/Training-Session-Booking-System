
const express = require('express');
const mongoose = require('mongoose');

const Booking = require('../models/booking');  

const bookingRouter = express.Router();

bookingRouter.route('/')
.get((req, res, next) => {
    Booking.find()
    .then((bookings) => {
        res.render('bookingList', { title: 'All Bookings', bookings: bookings });
    })
    .catch((err) => next(err));
});
bookingRouter.route('/delete/:id')
.get((req, res, next) => {
    console.log(req.params.id)
    const bookingId = req.params.id; 
    Booking.findByIdAndDelete(bookingId)  
    .then(() => {
        Booking.find()
        .then((bookings) => {
            res.render('bookingList', { title: 'All Bookings', bookings });
        })
        .catch((err) => next(err));
    }) 
});    
bookingRouter.route('/update/:id')
.get((req, res, next)=>{
    const bookingId= req.params.id;
    Booking.findById(bookingId)
    .then((booking) => {
        res.render('update_booking' ,{title: 'Update selcted student', booking: booking})
})
    .catch((err) => next(err));
});
bookingRouter.route('/update_complete')
.post((req,res,next)=>{
    console.log(req.body);
    Booking.findByIdAndUpdate(req.body.__id , req.body)
    .then(() => {
        res.redirect('/booking');
    })
    .catch((err) => next(err));
});
bookingRouter.route('/create')
.get((req, res, next) => {
    res.render('newBooking', { title: 'Create Booking' });
})
.post((req, res, next) => {
    console.log(req.body);
    Booking.create(req.body)
    .then((booking) => {
        res.redirect('/booking');
    })
    .catch((err) => next(err));
});

bookingRouter.route('/summary')
.get((req,res,next)=>{
    res.render('user_summary' , {title: 'Summary for the user'})
})
bookingRouter.route('/summary_complete')
.post((req, res, next) => {
    Booking.find({
        name: req.body.name, 
        trainingDate: {
            $gte: new Date(req.body.date_from), 
            $lte: new Date(req.body.date_to)}
    })
        .then((bookings) => {
            if (bookings.length === 0) {
                return res.end('Sorry, it seems there are no bookings made for this user between these dates. Ensure that the user and dates are entered correctly.');}
            res.render('bookingList', {title: 'Report for user', bookings: bookings});
        })
        .catch((err) => next(err)); 
});


module.exports = bookingRouter;
