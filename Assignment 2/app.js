//requiering all modules needed for the app
var express = require('express');
var path = require('path');
var logger = require('morgan');
var mongoose = require('mongoose');

var indexRouter = require('./routes/index');
var bookingRouter = require('./routes/booking');

var app = express();


app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev')); 
app.use(express.json()); 
app.use(express.urlencoded({ extended: false })); // 
app.use(express.static(path.join(__dirname, 'public')));

const url = 'mongodb+srv://User:123123123@cluster0.zwyje.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';
mongoose.connect(url).then(() => {
    console.log("Connected correctly to server");
}).catch((err) => console.error(err));

app.use('/', indexRouter);
app.use('/booking', bookingRouter);


app.use(function(req, res, next) { 
    const err = new Error('Not Found');
    err.status = 404;
    next(err);
});


app.use(function(err, req, res, next) {
    res.status(err.status || 500);
    res.render('error', { error: err });
});

module.exports = app;
