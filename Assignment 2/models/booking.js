const mongoose = require('mongoose');
const Schema = mongoose.Schema;

var bookingSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    userId: {
        type: String,
        required: true,
        minlength: 10,
        maxlength: 10,
    },
    trainingDate: {
        type: Date,
        required: true,
        default: Date.now,
    },
    cardNumber: {
        type: String,
        required: true,
        minlength: 16,
        maxlength: 16,
    },
    expiryDate: {
        type: String,
        required: true,
        minlength: 4,
        maxlength: 4,
    },
    securityCode: {
        type: String,
        required: true,
        minlength: 3,
        maxlength: 3,
    },
    },
 {
    timestamps: true,
});

var Booking = mongoose.model('Booking', bookingSchema);

module.exports = Booking;
