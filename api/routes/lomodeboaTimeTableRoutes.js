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

  //agregar un booking posiblemente eliminar
  app
    .route("/lomodeboa/admin/booking/new")
    .post(lomodeboaTimeTableControllers.createBooking);     

  //agregar un booking
  app
    .route("/lomodeboa/admin/seat/booking")
    .post(lomodeboaTimeTableControllers.bookingSeat);   

  app
    .route("/lomodeboa/admin/tour/seats/:idTour/:tramo/:idUser")
    .get(lomodeboaTimeTableControllers.getSeatsOfTour);         

};
