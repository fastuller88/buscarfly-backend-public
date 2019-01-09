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
  route: {
    _id: Schema.Types.ObjectId,
    trayecto: String,
    trayecto_corto: String,
    name: String,
    color: String
  },
  date_created: String
});

module.exports = mongoose.model("Tours", TourSchema);
