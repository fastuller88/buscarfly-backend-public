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
    //obtener la lista de asientos ocupados y borrar los quen han caducado
    app
        .route("/lomodeboa/admin/tour/seats/:idTour/:tramo/:idUser/:code")
        .get(lomodeboaHorarioListControllers.getSeatsOfTour);

    //recargar la lista de asientos ocupados sin borrar los propios
    app
        .route("/lomodeboa/admin/tour/reload/seats/:idTour/:tramo/:idUser/:code")
        .get(lomodeboaHorarioListControllers.getReloadSeatsOfTour);

    // pagar booking
    app
        .route("/lomodeboa/admin/seat/booking/pay")
        .post(lomodeboaHorarioListControllers.payBookingSeat);

    //agregar un booking
    app
        .route("/lomodeboa/admin/seat/unbooking")
        .post(lomodeboaHorarioListControllers.unBookingSeat);

    //actualizar unity en un tour
    app
        .route("/lomodeboa/admin/tour/change_in_tour")
        .post(lomodeboaHorarioListControllers.changeInTour);

    // buscar todos los tours de un determinado dia para una empresa
    app.route('/lomodeboa/schedule/find/oneday')
        .post(lomodeboaHorarioListControllers.searchSchedulesOneDay);

    // buscar todos los tours-tickets de una empresa por filtros
    app.route('/lomodeboa/admin/tickets/find')
        .post(lomodeboaHorarioListControllers.findTickets);

    //recuperar un ticket
    app.route('/lomodeboa/admin/tickets/getTicket')
        .post(lomodeboaHorarioListControllers.getTicket);


    //recuperar un ticket
    app.route('/lomodeboa/admin/tickets/cancel')
        .post(lomodeboaHorarioListControllers.cancelTicket);

};