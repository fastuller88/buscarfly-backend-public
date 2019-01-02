'use strict';
var mongoose = require('mongoose');
var Schema = mongoose.Schema;

//let RouteSchema = mongoose.model("Routes");

//let Company = require('./lomodeboaCompanyModel');

var TimeTableSchema = new Schema({
  id_company: Schema.Types.ObjectId,
  timetables: []
});


module.exports = mongoose.model('TimeTable', TimeTableSchema);



