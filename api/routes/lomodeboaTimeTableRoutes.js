"use strict";
module.exports = function(app) {
  var lomodeboaTimeTableControllers = require("../controllers/lomodeboaTimeTableController");

  app
    .route("/lomodeboa/admin/timetable/find/:companyId")
    .get(lomodeboaTimeTableControllers.listTimeTable);

  //agregar un nueva unidad de tranporte a la compania
  app
    .route("/lomodeboa/admin/timetable/new")
    .post(lomodeboaTimeTableControllers.newTimeTable);

  //recuperar una timetable
  app
    .route("/lomodeboa/admin/find/tours/:id/:idTimeTable")
    .get(lomodeboaTimeTableControllers.findTours);

  //agregar un nuevo timetable
  app
    .route("/lomodeboa/admin/timetable/update")
    .post(lomodeboaTimeTableControllers.updateTours);

  //recuperar una tours en timetable para un día
  app
    .route("/lomodeboa/admin/find/timetable/:id/:idTimeTable/:date")
    .get(lomodeboaTimeTableControllers.findToursInTimeTable);

  //delete tours in day
  app
    .route("/lomodeboa/admin/timetable/delete")
    .post(lomodeboaTimeTableControllers.deleteTours);
  //delete tours in day

  app
    .route("/lomodeboa/admin/timetable/delete_all")
    .post(lomodeboaTimeTableControllers.deleteTimeTable);

//******************************************************************//
  //agregar un nuevo tours
  app
    .route("/lomodeboa/admin/tours/new")
    .post(lomodeboaTimeTableControllers.newTour);


  //agregar un solo tour
  app
    .route("/lomodeboa/admin/timetable/tour/one/insert")
    .post(lomodeboaTimeTableControllers.addOneTour);

  //agregar un solo tour
  app
    .route("/lomodeboa/admin/timetable/tour/one/update")
    .post(lomodeboaTimeTableControllers.updateOneTour);

  // eliminar un tour
  app
    .route("/lomodeboa/admin/timetable/tour/one/delete")
    .post(lomodeboaTimeTableControllers.deleteOneTour);


  // eliminar un time table de company
  app
    .route("/lomodeboa/admin/timetable/deleteEmpty")
    .post(lomodeboaTimeTableControllers.deleteEmptyTimeTable);

  // eliminar un time table de company
  app
    .route("/lomodeboa/admin/timetable/changeStatus")
    .post(lomodeboaTimeTableControllers.changeSatusTimeTable);



};
