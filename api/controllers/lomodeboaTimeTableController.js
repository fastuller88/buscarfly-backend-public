'use strict';

var mongoose = require('mongoose');

let TimeTable = mongoose.model("TimeTable");

exports.findTimeTable = function(req, res) {
  const companyId = mongoose.Types.ObjectId(req.params.companyId);
  TimeTable.findOne({ id_company: companyId }, (err, timetable) => {
    if (err) res.status(500).send({ message: "Error: ${err}" });
    else {
      res.status(200).send({ message: "OK", data: timetable.timetables });
    }
  });
};
