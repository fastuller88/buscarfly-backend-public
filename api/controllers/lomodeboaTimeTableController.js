"use strict";

var mongoose = require("mongoose");
var _ = require("underscore");
const moment = require("moment");

let TimeTable = mongoose.model("TimeTable");

//listar todos los timetables por empresa
exports.listTimeTable = function(req, res) {
  console.log("Intentando recuperar timetables de " + req.params.companyId);
  const companyId = mongoose.Types.ObjectId(req.params.companyId);
  TimeTable.findOne({ id_company: companyId }, (err, timetable) => {
    if (err) res.status(500).send({ message: "Error: ${err}" });
    else {
      let result = timetable ? timetable.timetables : [];
      res.status(200).send({ message: "OK", data: result });
    }
  });
};

//agregar nuevo timetable
exports.newTimeTable = function(req, res) {
  console.log("Intentando registrar nuevo timetable");
  const data = req.body;
  const companyId = data.companyId;
  const timetable = data.data;
  timetable._id = new mongoose.Types.ObjectId();

  TimeTable.update(
    { id_company: companyId },
    { $push: { timetables: timetable } },
    { upsert: true },
    (err, msg) => {
      if (err) res.status(500).send({ message: err });
      else res.status(200).send({ message: "OK", data: timetable });
    }
  );
};

//retornar una timetable
exports.findTimeTable = function(req, res) {
  //console.log(req.params)
  let companyId = req.params.id;
  let timeTableId = mongoose.Types.ObjectId(req.params.idTimeTable);
  console.log(
    "Intentando encontrar timetable " +
      timeTableId +
      " de la empresa " +
      companyId
  );
  TimeTable.findOne(
    {
      $and: [{ id_company: companyId }, { "timetables._id": timeTableId }]
    },
    function(err, company) {
      if (err) {
        console.log(err);
        res.status(500).send({ message: err });
      } else {
        //console.log(company)
        if (company.length == 0)
          res.status(500).send({ message: "No se ecnuentra resultados" });
        else {
          let result = _.filter(company.timetables, timetable => {
            return timetable._id == req.params.idTimeTable;
          });
          //console.log(result);
          res.status(200).send({ message: "OK", data: result });
        }
      }
    }
  );
};

//agregar tours in timetable
exports.updateToursInTimeTable = function(req, res) {
  const data = req.body;
  const companyId = mongoose.Types.ObjectId(data.companyId);
  let timetableId = mongoose.Types.ObjectId(data.timetableId);
  console.log(
    "Intentando registrar tours in timetables en company " +
      companyId +
      " timetable " +
      timetableId
  );
  //console.log(data.data[0])
  const tours = data.data;

  TimeTable.findOneAndUpdate(
    {
      $and: [{ id_company: companyId }, { "timetables._id": timetableId }]
    },
    //{$set:{"routes.$.tracks":route.tracks}}
    { $push: { "timetables.$.tours": { $each: tours } } },
    (err, company) => {
      if (err) res.status(500).send({ message: company });
      else {
        //console.log(company)
        let result = _.filter(company.timetables, timetable => {
          return timetable._id == data.timetableId;
        });
        //console.log(result.tours)
        res.status(200).send({ message: "OK", data: result[0].tours });
      }
    }
  );
};

//retornar los tours de un dia especifico en el timetable
exports.findToursInTimeTable = function(req, res) {
  //console.log(req.params)
  let companyId = req.params.id;
  let date = req.params.date;
  let timeTableId = mongoose.Types.ObjectId(req.params.idTimeTable);
  console.log(
    "Intentando encontrar timetable " +
      timeTableId +
      " de la empresa " +
      companyId +
      "para la fecha " +
      date
  );
  TimeTable.findOne(
    {
      $and: [{ id_company: companyId }, { "timetables._id": timeTableId }]
    },
    function(err, company) {
      if (err) {
        console.log(err);
        res.status(500).send({ message: err });
      } else {
        //console.log(company)
        if (company.length == 0)
          res.status(500).send({ message: "No se ecnuentra resultados" });
        else {
          let result = _.filter(company.timetables, timetable => {
            return timetable._id == req.params.idTimeTable;
          });

          let tours = _.filter(result.tours, tour => {
            console.log(tour);
            return moment(tour.date).format("DD-MM-YYYY") == date;
          });

          console.log(tours);
          res.status(200).send({ message: "OK", data: tours });
        }
      }
    }
  );
};
