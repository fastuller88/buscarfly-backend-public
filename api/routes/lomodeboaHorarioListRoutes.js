'use strict';
module.exports = function(app) {
  var lomodeboaHorarioListControllers = require('../controllers/lomodeboaHorarioListController');

  app.route('/lomodeboa/schedule/find')
    .post(lomodeboaHorarioListControllers.searchSchedules);

  //agregar un booking posiblemente eliminar
  app
    .route("/lomodeboa/admin/booking/new")
    .post(lomodeboaHorarioListControllers.createBooking);

  //agregar un booking
  app
    .route("/lomodeboa/admin/seat/booking")
    .post(lomodeboaHorarioListControllers.bookingSeat);

  app
    .route("/lomodeboa/admin/tour/seats/:idTour/:tramo/:idUser/:code")
    .get(lomodeboaHorarioListControllers.getSeatsOfTour);

// pagar booking
  //agregar un booking
  app
    .route("/lomodeboa/admin/seat/booking/pay")
    .post(lomodeboaHorarioListControllers.payBookingSeat);

};