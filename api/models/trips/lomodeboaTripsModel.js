'use strict';
var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var TripsSchema = new Schema({
    departure: {city: String, country: String},
    arrival: {city: String, country: String},
    distance: String,
    type: String,
    time : {hours: String, minutes: String}
});

module.exports = mongoose.model('Trips', TripsSchema);