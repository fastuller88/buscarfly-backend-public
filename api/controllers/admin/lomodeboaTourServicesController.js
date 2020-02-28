'use strict';
//const service = require ('../services/index');
var uuid = require('uuid');
var mongoose = require('mongoose');
const moment = require('moment')
var services = require('../../services/');
moment.locale('es');

let TourServices = mongoose.model('TourServices');

exports.getAllTourServices = function(req, res) {
    console.log("recupereando tour services registrados en buscarfly")
    TourServices.find({}, function(err, tourServices) {
        if (err)
            res.status(500).send(err)
        else{
        	console.log("tour services encontrados: " + tourServices)
        	res.status(200).send(tourServices)
        }

    });
}

