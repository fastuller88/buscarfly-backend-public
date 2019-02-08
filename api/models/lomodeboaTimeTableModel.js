"use strict";
var mongoose = require("mongoose");
var Schema = mongoose.Schema;

//let RouteSchema = mongoose.model("Routes");

//let Company = require('./lomodeboaCompanyModel');

var TourSchema = new Schema({
  _id: Schema.Types.ObjectId,
  id_company: Schema.Types.ObjectId,
  id_timetable: Schema.Types.ObjectId,
  date: String,
  shortdate: String,
  departure: String,
  lead: Number,
  overbooking: Boolean,
  unity: {},
  prices: {
    _id: Schema.Types.ObjectId,
    name: String
  },
  route: {},
  //amount_seats_booking: Number,
  seats:{},
  date_created: String,
  company: {}
});


var CounterSchema = new Schema({
  _id: {
    type: String
  },
  id_company: Schema.Types.ObjectId,
  sequence_value: {
    type: Number
  }
})


module.exports = mongoose.model('Counters', CounterSchema);
module.exports = mongoose.model("Tours", TourSchema);
