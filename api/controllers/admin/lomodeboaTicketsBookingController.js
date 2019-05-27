'use strict';
var mongoose = require('mongoose');
const moment = require('moment-timezone');
var _ = require('underscore');
let Booking = mongoose.model('Booking');

exports.getBooking = function(req, res) {
    const idBooking = req.params.idBooking;
    console.log("consultar booking " + idBooking);
    Booking.findOne({ "id_booking": idBooking }).exec(function(err, booking) {
        if (err) {
            res.status(500).send(err);
        } else {
            res.status(200).send(booking)
        }
    });
}