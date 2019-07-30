'use strict';
//const service = require ('../services/index');
var uuid = require('uuid');
var mongoose = require('mongoose');
const moment = require('moment')
var services = require('../../services/');
moment.locale('es');

let Trips = mongoose.model('Trips');

exports.getTrips = function(req, res) {
    console.log("obteniendo trips")
    Trips.find({}, function(err, trips) {
        if (err)
            res.status(500).send(err)
        res.status(200).send(trips)
    });
}

